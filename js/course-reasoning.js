/* ===========================================================
   NIMCET Prep 2027 — Course: Analytical Ability & Logical Reasoning
   40 of 120 questions. Technique-driven: there is no syllabus to
   "finish" here, only methods to make automatic.
   =========================================================== */
(function () {
    const App = window.NIMCET;
    const U = App.UI;
    const IX = App.IX;
    const r = IX.svg.r;
    const svg = (inner, w = 620, h = 330) =>
        `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

    const head = (unitId) => {
        const u = App.sectionById('reasoning').units.find(x => x.id === unitId);
        return `<div class="wt-ribbon">
            <span>📊 Expect <b>~${u.q} questions</b> (~${App.unitMarks(u)} marks)</span>
            <span>Priority: <span class="prio ${u.priority}">${u.priority}</span></span>
            <span>Suggested study time: <b>~${u.hours} h</b></span>
        </div>`;
    };

    /* ============================================================
       Interactive builders
       ============================================================ */

    /* ---- Puzzles: a circular arrangement solved clue by clue ---- */
    const SEAT_STEPS = [
        { place: {}, clue: 'Read all the clues first. Eight friends A–H sit around a circular table <b>facing the centre</b>. Because the table is circular there is no fixed "first" seat — so we may anchor anyone anywhere.', tag: 'Set up the frame' },
        { place: { 0: 'A' }, clue: '<b>Anchor A at the top.</b> This is not given by a clue — it is a free choice that costs nothing and gives every later clue something to measure from. Always anchor first in a circular puzzle.', tag: 'Anchor' },
        { place: { 4: 'E' }, clue: '<b>Clue 1: E sits directly opposite A.</b> With 8 seats, "opposite" means four seats away. This is a <i>definite</i> clue, so it goes down before any relative one.', tag: 'Definite clue' },
        { place: { 2: 'B' }, clue: '<b>Clue 2: B sits second to the left of A.</b> Facing the centre, a person\'s left is the clockwise direction. Two seats clockwise from A lands on seat 3.', tag: 'Direction convention' },
        { place: { 1: 'D' }, clue: '<b>Clue 3: D sits immediately to the left of A</b> — one seat clockwise, between A and B.', tag: 'Definite clue' },
        { place: { 7: 'F' }, clue: '<b>Clue 4: F sits immediately to the right of A.</b> Right is anticlockwise, so F takes the seat on A\'s other side.', tag: 'Definite clue' },
        { place: { 6: 'C' }, clue: '<b>Clue 5: C sits second to the left of E.</b> Two seats clockwise from E.', tag: 'Definite clue' },
        { place: { 3: 'G', 5: 'H' }, clue: '<b>Clue 6: G sits between B and E, and H sits between E and C.</b> Only two seats remain and each clue names exactly one of them — the arrangement is now forced.', tag: 'Forced' },
        { place: {}, clue: '<b>Arrangement complete.</b> Now every question in the set is a lookup, not a deduction. <i>Who is third to the right of B?</i> From B, anticlockwise three seats: D, A, F → <b>F</b>. <i>Who sits between D and G?</i> → <b>B</b>. This is why puzzle sets are worth the time investment: one diagram answers five questions.', tag: 'Harvest the marks' }
    ];

    const seatingPlayer = () => IX.player({
        title: 'A circular seating puzzle, solved one clue at a time',
        badge: '▶ Animation', wide: true, steps: SEAT_STEPS.length - 1, fps: 0.7,
        frame(t) {
            const seats = {};
            for (let i = 0; i <= t; i++) Object.assign(seats, SEAT_STEPS[i].place);
            const step = SEAT_STEPS[t];
            const W = 620, H = 330, cx = 310, cy = 162, R = 116;
            let s = `<circle cx="${cx}" cy="${cy}" r="${R - 40}" fill="var(--bg)" stroke="var(--border)" stroke-width="2"/>`;
            s += `<text x="${cx}" y="${cy + 5}" font-size="12.5" fill="var(--text-soft)" text-anchor="middle">table</text>`;
            for (let i = 0; i < 8; i++) {
                const a = -Math.PI / 2 + i * Math.PI / 4;
                const x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
                const who = seats[i];
                s += `<circle cx="${r(x)}" cy="${r(y)}" r="21" fill="${who ? 'var(--brand)' : 'var(--bg-elev)'}"
                              stroke="${who ? 'var(--brand)' : 'var(--border)'}" stroke-width="2"/>`;
                s += `<text x="${r(x)}" y="${r(y + 6)}" font-size="16" font-weight="700" text-anchor="middle"
                            fill="${who ? '#fff' : 'var(--text-soft)'}">${who || (i + 1)}</text>`;
                if (who) s += `<line x1="${r(x)}" y1="${r(y)}" x2="${r(cx + (R - 46) * Math.cos(a))}" y2="${r(cy + (R - 46) * Math.sin(a))}"
                                     stroke="var(--brand)" stroke-width="1.2" stroke-dasharray="3 3"/>`;
            }
            s += `<text x="${cx}" y="26" font-size="12.5" fill="var(--text-soft)" text-anchor="middle">all eight face the centre · left = clockwise ↻</text>`;
            s += `<text x="16" y="${H - 14}" font-size="13" fill="var(--brand)" font-weight="700">Step ${t} of ${SEAT_STEPS.length - 1} — ${step.tag}</text>`;
            return {
                viz: svg(s, W, H),
                timeLabel: 'Step ' + t,
                metrics: [
                    { lbl: 'Seated', num: Object.keys(seats).length + '/8' },
                    { lbl: 'Step', num: t + '/' + (SEAT_STEPS.length - 1) }
                ],
                caption: step.clue
            };
        }
    });

    /* ---- Series: the difference ladder ---- */
    const SERIES = {
        quad: { terms: [2, 6, 12, 20, 30], next: 42, rule: 'n(n + 1) — or equivalently, second differences are constant at 2, so the pattern is quadratic.' },
        geo: { terms: [3, 7, 15, 31, 63], next: 127, rule: 'Each term is (previous × 2) + 1. Differences double, which is the signature of a multiplicative rule.' },
        sq: { terms: [1, 4, 9, 16, 25], next: 36, rule: 'Perfect squares: 1², 2², 3², … The first differences are the odd numbers 3, 5, 7, 9.' },
        prime: { terms: [2, 3, 5, 7, 11], next: 13, rule: 'Consecutive prime numbers. Differences are irregular — that irregularity is itself the clue to test primes.' },
        fact: { terms: [1, 2, 6, 24, 120], next: 720, rule: 'Factorials: each term is the previous one multiplied by an increasing counter (×2, ×3, ×4, ×5).' },
        alt: { terms: [2, 5, 8, 11, 14], next: 17, rule: 'A plain arithmetic progression with common difference 3 — the first differences are already constant.' },
        cum: { terms: [4, 5, 9, 18, 34], next: 59, rule: 'Add successive squares: +1², +2², +3², +4², so the next step is +5² = +25.' }
    };

    const seriesWidget = () => IX.widget({
        title: 'The difference ladder — how to crack any number series',
        badge: 'Try it live', wide: true,
        controls: [{
            id: 's', type: 'select', label: 'Series', value: 'quad',
            options: Object.keys(SERIES).map(k => ({ value: k, label: SERIES[k].terms.join(', ') + ', ?' }))
        }],
        render(v) {
            const S = SERIES[v.s] || SERIES.quad;
            const rows = [S.terms.concat(S.next)];
            for (let d = 0; d < 3; d++) {
                const prev = rows[rows.length - 1];
                if (prev.length < 2) break;
                rows.push(prev.slice(1).map((x, i) => x - prev[i]));
            }
            const W = 620, H = 330, cw = 78;
            let s = '', constAt = -1;
            rows.forEach((row, ri) => {
                const y = 52 + ri * 66;
                const isConst = ri > 0 && row.length > 2 && row.slice(1).every(x => x === row[0]);
                if (isConst && constAt < 0) constAt = ri;
                row.forEach((val, ci) => {
                    const x = 40 + ri * (cw / 2) + ci * cw;
                    const last = ri === 0 && ci === row.length - 1;
                    s += `<rect x="${r(x)}" y="${r(y - 20)}" width="${cw - 12}" height="38" rx="7"
                                fill="${last ? 'var(--ok)' : isConst ? 'var(--brand)' : 'var(--bg)'}"
                                stroke="${last ? 'var(--ok)' : isConst ? 'var(--brand)' : 'var(--border)'}" stroke-width="1.8"/>`;
                    s += `<text x="${r(x + (cw - 12) / 2)}" y="${r(y + 6)}" font-size="15" font-weight="700" text-anchor="middle"
                                fill="${last || isConst ? '#fff' : 'var(--text)'}">${val}</text>`;
                    if (ri > 0 && ci < row.length) {
                        const px1 = x + (cw - 12) / 2 - cw / 2, px2 = x + (cw - 12) / 2 + cw / 2;
                        s += `<line x1="${r(px1)}" y1="${r(y - 46)}" x2="${r(x + (cw - 12) / 2 - 4)}" y2="${r(y - 24)}" stroke="var(--text-soft)" stroke-width="1"/>`;
                        s += `<line x1="${r(px2)}" y1="${r(y - 46)}" x2="${r(x + (cw - 12) / 2 + 4)}" y2="${r(y - 24)}" stroke="var(--text-soft)" stroke-width="1"/>`;
                    }
                });
                s += `<text x="14" y="${r(y + 6)}" font-size="11.5" fill="var(--text-soft)" font-weight="700">${ri === 0 ? 'terms' : ri === 1 ? '1st Δ' : ri === 2 ? '2nd Δ' : '3rd Δ'}</text>`;
            });
            s += `<text x="14" y="${H - 14}" font-size="13" fill="var(--brand)" font-weight="700">Answer: ${S.next}</text>`;
            return {
                viz: svg(s, W, H),
                metrics: [
                    { lbl: 'Missing term', num: S.next },
                    { lbl: 'Constant row', num: constAt > 0 ? constAt + (constAt === 1 ? 'st Δ' : constAt === 2 ? 'nd Δ' : 'rd Δ') : 'none' }
                ],
                caption: `<b>Rule:</b> ${S.rule}
                          <br><br><b>The method:</b> write the first differences underneath. If they are constant you have an AP and you are done.
                          If not, take differences again. A constant <i>k</i>-th difference row means the series follows a degree-<i>k</i> polynomial.
                          If no difference row settles down, stop laddering and test <b>ratios</b>, then <b>squares/cubes</b>, then <b>primes/factorials</b> —
                          in that order. Notice the "primes" series never produces a constant row: that failure is the signal to switch tactics.`
            };
        }
    });

    /* ---- Syllogisms: the Venn test made visual ---- */
    const SYL = {
        aa: {
            p1: 'All A are B', p2: 'All B are C', verdict: 'All A are C', valid: true,
            panels: [[{ x: 150, y: 175, r: 92, l: 'C', c: 'var(--ok)' }, { x: 150, y: 190, r: 62, l: 'B', c: 'var(--brand)' }, { x: 150, y: 205, r: 32, l: 'A', c: 'var(--bad)' }]],
            note: 'A sits inside B, and B sits inside C. There is no way to draw it otherwise, so the conclusion is <b>necessarily</b> true.'
        },
        an: {
            p1: 'All A are B', p2: 'No B are C', verdict: 'No A are C', valid: true,
            panels: [[{ x: 120, y: 185, r: 76, l: 'B', c: 'var(--brand)' }, { x: 120, y: 200, r: 40, l: 'A', c: 'var(--bad)' }, { x: 300, y: 185, r: 68, l: 'C', c: 'var(--ok)' }]],
            note: 'A is trapped inside B, and B is entirely separate from C. So A can never touch C.'
        },
        sa: {
            p1: 'Some A are B', p2: 'All B are C', verdict: 'Some A are C', valid: true,
            panels: [[{ x: 250, y: 180, r: 92, l: 'C', c: 'var(--ok)' }, { x: 250, y: 190, r: 56, l: 'B', c: 'var(--brand)' }, { x: 150, y: 190, r: 62, l: 'A', c: 'var(--bad)' }]],
            note: 'The part of A that overlaps B must also lie in C, because all of B is inside C. That shared part is exactly "some A are C".'
        },
        sn: {
            p1: 'Some A are B', p2: 'No B are C', verdict: 'Some A are not C', valid: true,
            panels: [[{ x: 140, y: 185, r: 66, l: 'A', c: 'var(--bad)' }, { x: 216, y: 185, r: 60, l: 'B', c: 'var(--brand)' }, { x: 380, y: 185, r: 62, l: 'C', c: 'var(--ok)' }]],
            note: 'The A-part that sits in B is definitely outside C, since B and C never meet. So at least some A are not C.'
        },
        as: {
            p1: 'All A are B', p2: 'Some B are C', verdict: 'No definite conclusion', valid: false,
            panels: [
                [{ x: 120, y: 185, r: 74, l: 'B', c: 'var(--brand)' }, { x: 100, y: 190, r: 38, l: 'A', c: 'var(--bad)' }, { x: 230, y: 185, r: 60, l: 'C', c: 'var(--ok)' }],
                [{ x: 400, y: 185, r: 74, l: 'B', c: 'var(--brand)' }, { x: 430, y: 190, r: 38, l: 'A', c: 'var(--bad)' }, { x: 470, y: 185, r: 60, l: 'C', c: 'var(--ok)' }]
            ],
            note: 'Both pictures obey the premises. In the left one A misses C completely; in the right one A overlaps C. Since the A–C relationship changes, <b>nothing definite follows</b>.'
        },
        ss: {
            p1: 'Some A are B', p2: 'Some B are C', verdict: 'No definite conclusion', valid: false,
            panels: [
                [{ x: 80, y: 185, r: 56, l: 'A', c: 'var(--bad)' }, { x: 150, y: 185, r: 56, l: 'B', c: 'var(--brand)' }, { x: 220, y: 185, r: 56, l: 'C', c: 'var(--ok)' }],
                [{ x: 400, y: 185, r: 56, l: 'A', c: 'var(--bad)' }, { x: 440, y: 185, r: 56, l: 'B', c: 'var(--brand)' }, { x: 420, y: 185, r: 84, l: 'C', c: 'var(--ok)' }]
            ],
            note: 'Two "some" premises can never combine. The A-part of B and the C-part of B may be completely different slices of B — this is the classic <b>undistributed middle</b> fallacy.'
        },
        na: {
            p1: 'No A are B', p2: 'All B are C', verdict: 'No definite conclusion', valid: false,
            panels: [
                [{ x: 80, y: 185, r: 52, l: 'A', c: 'var(--bad)' }, { x: 210, y: 185, r: 80, l: 'C', c: 'var(--ok)' }, { x: 210, y: 195, r: 44, l: 'B', c: 'var(--brand)' }],
                [{ x: 430, y: 185, r: 84, l: 'C', c: 'var(--ok)' }, { x: 400, y: 195, r: 40, l: 'B', c: 'var(--brand)' }, { x: 470, y: 175, r: 36, l: 'A', c: 'var(--bad)' }]
            ],
            note: 'A must avoid B, but C is bigger than B — so A can sit outside C entirely (left) or inside the part of C beyond B (right). The A–C link is not fixed.'
        }
    };

    const syllogismWidget = () => IX.widget({
        title: 'Syllogisms — draw it, do not argue it',
        badge: 'Try it live', wide: true,
        controls: [{
            id: 'k', type: 'select', label: 'Premises', value: 'aa',
            options: Object.keys(SYL).map(k => ({ value: k, label: SYL[k].p1 + ' · ' + SYL[k].p2 }))
        }],
        render(v) {
            const S = SYL[v.k] || SYL.aa;
            const W = 620, H = 330;
            let s = '';
            S.panels.forEach((panel, pi) => {
                if (S.panels.length > 1) {
                    s += `<text x="${pi === 0 ? 150 : 440}" y="86" font-size="12.5" fill="var(--text-soft)" text-anchor="middle" font-weight="700">Possibility ${pi + 1}</text>`;
                }
                panel.forEach(c => {
                    s += `<circle cx="${c.x}" cy="${c.y}" r="${c.r}" fill="none" stroke="${c.c}" stroke-width="2.6" opacity=".9"/>`;
                    s += `<text x="${c.x}" y="${c.y - c.r + 18}" font-size="15" fill="${c.c}" text-anchor="middle" font-weight="700">${c.l}</text>`;
                });
            });
            if (S.panels.length > 1) s += `<line x1="310" y1="70" x2="310" y2="${H - 46}" stroke="var(--border)" stroke-width="2" stroke-dasharray="6 5"/>`;
            s += `<text x="16" y="30" font-size="13.5" fill="var(--text)" font-weight="700">1. ${S.p1}</text>`;
            s += `<text x="16" y="52" font-size="13.5" fill="var(--text)" font-weight="700">2. ${S.p2}</text>`;
            s += `<text x="${W - 16}" y="30" font-size="15" fill="${S.valid ? 'var(--ok)' : 'var(--bad)'}" text-anchor="end" font-weight="700">
                    ${S.valid ? '✓ ' : '✗ '}${S.verdict}</text>`;
            return {
                viz: svg(s, W, H),
                metrics: [
                    { lbl: 'Verdict', num: S.valid ? 'Follows' : 'Does not' },
                    { lbl: 'Diagrams needed', num: S.panels.length }
                ],
                caption: `<b>${S.note}</b>
                          <br><br><b>The rule this illustrates:</b> a conclusion follows only if it holds in <i>every</i> diagram consistent
                          with the premises. So your job is never to reason in words — it is to try to draw a counter-example.
                          If you can draw even one picture where the conclusion fails, the answer is "does not follow".
                          Two "some" premises, or two negative premises, <b>never</b> yield a definite conclusion.`
            };
        }
    });

    /* ---- Clocks: the angle between the hands ---- */
    const clockWidget = () => IX.widget({
        title: 'Clock angles — why the hour hand keeps moving',
        badge: 'Try it live', wide: true,
        controls: [
            { id: 'h', label: 'Hour', min: 1, max: 12, step: 1, value: 3 },
            { id: 'm', label: 'Minutes past', min: 0, max: 59, step: 1, value: 20 }
        ],
        render(v) {
            const W = 620, H = 330, cx = 310, cy = 168, R = 128;
            const hAng = (v.h % 12) * 30 + v.m * 0.5, mAng = v.m * 6;
            let diff = Math.abs(hAng - mAng); if (diff > 180) diff = 360 - diff;
            const pt = (ang, len) => [cx + len * Math.sin(ang * Math.PI / 180), cy - len * Math.cos(ang * Math.PI / 180)];

            let s = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="var(--bg)" stroke="var(--text-soft)" stroke-width="2.6"/>`;
            for (let i = 0; i < 60; i++) {
                const a = i * 6, big = i % 5 === 0;
                const [x1, y1] = pt(a, R - (big ? 12 : 6)), [x2, y2] = pt(a, R - 1);
                s += `<line x1="${r(x1)}" y1="${r(y1)}" x2="${r(x2)}" y2="${r(y2)}" stroke="var(--text-soft)" stroke-width="${big ? 2 : 1}"/>`;
            }
            for (let i = 1; i <= 12; i++) {
                const [x, y] = pt(i * 30, R - 28);
                s += `<text x="${r(x)}" y="${r(y + 5)}" font-size="13" fill="var(--text-soft)" text-anchor="middle">${i}</text>`;
            }
            /* Swept angle wedge */
            const start = Math.min(hAng, mAng), end = Math.max(hAng, mAng);
            const sweep = end - start, useLarge = sweep > 180 ? 1 : 0;
            const [ax, ay] = pt(start, 58), [bx, by] = pt(end, 58);
            s += `<path d="M${cx} ${cy} L${r(ax)} ${r(ay)} A58 58 0 ${useLarge} 1 ${r(bx)} ${r(by)} Z" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="1"/>`;
            const [hx, hy] = pt(hAng, R - 52), [mx, my] = pt(mAng, R - 22);
            s += `<line x1="${cx}" y1="${cy}" x2="${r(hx)}" y2="${r(hy)}" stroke="var(--bad)" stroke-width="6" stroke-linecap="round"/>`;
            s += `<line x1="${cx}" y1="${cy}" x2="${r(mx)}" y2="${r(my)}" stroke="var(--brand)" stroke-width="4" stroke-linecap="round"/>`;
            s += `<circle cx="${cx}" cy="${cy}" r="6" fill="var(--text)"/>`;
            s += `<text x="16" y="28" font-size="16" fill="var(--text)" font-weight="700">${v.h}:${String(v.m).padStart(2, '0')}</text>`;
            s += `<text x="16" y="52" font-size="13" fill="var(--bad)">red = hour hand (0.5°/min)</text>`;
            s += `<text x="16" y="72" font-size="13" fill="var(--brand)">blue = minute hand (6°/min)</text>`;
            s += `<text x="${W - 16}" y="28" font-size="21" fill="var(--brand)" text-anchor="end" font-weight="700">${r(diff, 1)}°</text>`;

            return {
                viz: svg(s, W, H),
                metrics: [
                    { lbl: 'Hour hand at', num: r(hAng, 1) + '°' },
                    { lbl: 'Min hand at', num: mAng + '°' },
                    { lbl: 'Angle', num: r(diff, 1) + '°' },
                    { lbl: '|30H − 5.5M|', num: r(Math.abs(30 * (v.h % 12) - 5.5 * v.m), 1) }
                ],
                caption: `<b>The whole chapter in one idea:</b> the hour hand does <i>not</i> jump from number to number.
                          It creeps 30° per hour, which is <b>0.5° per minute</b>. The minute hand covers 360° per hour, which is <b>6° per minute</b>.
                          <br><br>So at H hours and M minutes the hour hand is at 30H + 0.5M degrees and the minute hand at 6M degrees.
                          Subtracting gives the formula <b>angle = |30H − 5.5M|</b>, and if that exceeds 180° you subtract it from 360°.
                          Set the time to 3:00 and you get 90°; the classic trap is assuming 3:30 gives 90° too — drag the slider there and
                          you will see it is <b>75°</b>, because the hour hand has already drifted halfway toward 4.`
            };
        }
    });

    /* ---- Coding–decoding: the shift wheel ---- */
    const codingWidget = () => IX.widget({
        title: 'Coding–decoding — the letter-shift machine',
        badge: 'Try it live', wide: true,
        controls: [
            { id: 'shift', label: 'Shift each letter by', min: -6, max: 6, step: 1, value: 1 },
            { id: 'w', type: 'select', label: 'Word', value: 'NIMCET', options: ['NIMCET', 'LOGIC', 'PUZZLE', 'REASON'].map(x => ({ value: x, label: x })) }
        ],
        render(v) {
            const W = 620, H = 330, word = v.w, k = v.shift;
            const enc = [...word].map(ch => String.fromCharCode(((ch.charCodeAt(0) - 65 + k) % 26 + 26) % 26 + 65));
            const cw = Math.min(74, 520 / word.length);
            let s = `<text x="${W / 2}" y="34" font-size="13" fill="var(--text-soft)" text-anchor="middle">Shift = ${k > 0 ? '+' : ''}${k} &nbsp;(${k > 0 ? 'forward' : k < 0 ? 'backward' : 'no change'} in the alphabet)</text>`;
            [...word].forEach((ch, i) => {
                const x = (W - word.length * cw) / 2 + i * cw;
                const pos = ch.charCodeAt(0) - 64, npos = enc[i].charCodeAt(0) - 64;
                s += `<rect x="${r(x)}" y="70" width="${r(cw - 10)}" height="44" rx="8" fill="var(--bg)" stroke="var(--border)" stroke-width="1.8"/>`;
                s += `<text x="${r(x + (cw - 10) / 2)}" y="100" font-size="21" font-weight="700" text-anchor="middle" fill="var(--text)">${ch}</text>`;
                s += `<text x="${r(x + (cw - 10) / 2)}" y="130" font-size="11.5" fill="var(--text-soft)" text-anchor="middle">${pos}</text>`;
                s += `<line x1="${r(x + (cw - 10) / 2)}" y1="140" x2="${r(x + (cw - 10) / 2)}" y2="186" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#cda)"/>`;
                s += `<text x="${r(x + (cw - 10) / 2 + 6)}" y="168" font-size="11.5" fill="var(--brand)">${k > 0 ? '+' : ''}${k}</text>`;
                s += `<text x="${r(x + (cw - 10) / 2)}" y="212" font-size="11.5" fill="var(--text-soft)" text-anchor="middle">${npos}</text>`;
                s += `<rect x="${r(x)}" y="222" width="${r(cw - 10)}" height="44" rx="8" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.8"/>`;
                s += `<text x="${r(x + (cw - 10) / 2)}" y="252" font-size="21" font-weight="700" text-anchor="middle" fill="#fff">${enc[i]}</text>`;
            });
            s = `<defs><marker id="cda" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                   <path d="M0,0 L8,4 L0,8 z" fill="var(--brand)"/></marker></defs>` + s;
            s += `<text x="${W / 2}" y="${H - 16}" font-size="14.5" fill="var(--text)" text-anchor="middle" font-weight="700">${word} → ${enc.join('')}</text>`;
            return {
                viz: svg(s, W, H),
                metrics: [
                    { lbl: 'Plain', num: word },
                    { lbl: 'Coded', num: enc.join('') },
                    { lbl: 'Shift', num: (k > 0 ? '+' : '') + k }
                ],
                caption: `<b>Every coding question is arithmetic on letter positions.</b> Write A=1 … Z=26 on your rough sheet in the
                          first minute of the exam and this whole chapter becomes subtraction.
                          <br><br>To <b>decode</b>, reverse the sign of the shift. Watch what happens at the ends of the alphabet:
                          shifting Z forward wraps around to A. That wrap is where most errors happen — and it is why the
                          reverse positions (A=26, B=25 …) are worth memorising too, since many questions use "opposite letter" coding
                          rather than a shift.`
            };
        }
    });

    /* ---- Data interpretation: reading a pie chart ---- */
    const PIE = [
        { l: 'Food', p: 30, c: '#4f46e5' }, { l: 'Rent', p: 25, c: '#e2231a' },
        { l: 'Travel', p: 15, c: '#12b76a' }, { l: 'Education', p: 20, c: '#f79009' },
        { l: 'Savings', p: 10, c: '#0a66c2' }
    ];

    const pieWidget = () => IX.widget({
        title: 'Data interpretation — turning a pie chart into rupees',
        badge: 'Try it live', wide: true,
        controls: [
            { id: 'total', label: 'Monthly income ₹', min: 20000, max: 200000, step: 5000, value: 60000 },
            { id: 'sel', type: 'select', label: 'Highlight sector', value: '0', options: PIE.map((p, i) => ({ value: String(i), label: p.l })) }
        ],
        render(v) {
            const W = 620, H = 330, cx = 190, cy = 168, R = 122;
            const sel = parseInt(v.sel, 10);
            let ang = -90, s = '';
            PIE.forEach((seg, i) => {
                const sweep = seg.p * 3.6, on = i === sel;
                const a1 = ang * Math.PI / 180, a2 = (ang + sweep) * Math.PI / 180;
                const off = on ? 12 : 0, mid = (a1 + a2) / 2;
                const ox = cx + off * Math.cos(mid), oy = cy + off * Math.sin(mid);
                s += `<path d="M${r(ox)} ${r(oy)} L${r(ox + R * Math.cos(a1))} ${r(oy + R * Math.sin(a1))}
                              A${R} ${R} 0 ${sweep > 180 ? 1 : 0} 1 ${r(ox + R * Math.cos(a2))} ${r(oy + R * Math.sin(a2))} Z"
                              fill="${seg.c}" opacity="${on ? 1 : .55}" stroke="var(--bg-elev)" stroke-width="2"/>`;
                const lx = ox + R * 0.62 * Math.cos(mid), ly = oy + R * 0.62 * Math.sin(mid);
                s += `<text x="${r(lx)}" y="${r(ly + 4)}" font-size="12.5" fill="#fff" text-anchor="middle" font-weight="700">${seg.p}%</text>`;
                ang += sweep;
            });
            PIE.forEach((seg, i) => {
                const y = 62 + i * 40, on = i === sel;
                s += `<rect x="365" y="${y - 13}" width="16" height="16" rx="3" fill="${seg.c}" opacity="${on ? 1 : .55}"/>`;
                s += `<text x="391" y="${y}" font-size="13.5" fill="var(--text)" font-weight="${on ? 700 : 400}">${seg.l}</text>`;
                s += `<text x="${W - 16}" y="${y}" font-size="13.5" fill="var(--text-soft)" text-anchor="end">₹${(v.total * seg.p / 100).toLocaleString('en-IN')}</text>`;
            });
            return {
                viz: svg(s, W, H),
                metrics: [
                    { lbl: 'Sector', num: PIE[sel].l },
                    { lbl: 'Share', num: PIE[sel].p + '%' },
                    { lbl: 'Central angle', num: r(PIE[sel].p * 3.6, 1) + '°' },
                    { lbl: 'Amount', num: '₹' + (v.total * PIE[sel].p / 100).toLocaleString('en-IN') }
                ],
                caption: `<b>Three conversions run every pie-chart question.</b>
                          <br>• Percentage → amount: multiply by the total and divide by 100.
                          <br>• Percentage → angle: multiply by 3.6, because 100% is 360°.
                          <br>• Angle → percentage: divide by 3.6.
                          <br><br><b>The trap:</b> "Food exceeds Savings by what percent?" is <i>not</i> 30 − 10 = 20%. Percentage <i>difference</i>
                          is measured against the base: (30 − 10)/10 × 100 = <b>200%</b>. Whenever a DI question says "more than",
                          "increase over" or "exceeds by", find the base first — that single habit protects several marks each year.`
            };
        }
    });


    U.register({
        id: 'reasoning',
        sectionId: 'reasoning',
        title: 'Analytical Ability & Logical Reasoning',
        kicker: 'Section 2 · 40 questions · 480 marks',
        intro: `One third of the paper. The official syllabus is deliberately open — "logical situations and questions
                based on facts given in a passage" — so there is nothing to memorise and everything to practise.
                What separates a 30/40 from a 15/40 is not intelligence but having a fixed, rehearsed method for
                each question type so you never improvise under time pressure.`,
        sections: [
            {
                id: 'puzzles',
                title: '1. Seating Arrangement & Puzzles',
                keywords: 'linear circular seating arrangement floor puzzle scheduling matrix ranking',
                body: () => head('puzzles') + `
                    <p>Usually the highest-value block in the section because puzzles come in <b>sets</b> — one
                       arrangement generates four or five questions. Crack the arrangement and you bank
                       60 marks in three minutes; fail to crack it and you lose the same amount plus the time.</p>

                    ${U.callout('The universal method', `
                        <b>1.</b> Read every clue once without writing anything, to learn the shape of the puzzle
                        (how many people, what attributes, linear or circular).<br>
                        <b>2.</b> Draw the frame — boxes for seats, a circle for a round table, a column for floors.<br>
                        <b>3.</b> Place <b>definite</b> clues first ("C sits at the extreme left"). Never start with a
                        clue containing "either", "or" or "not".<br>
                        <b>4.</b> Only then apply relative clues, keeping alternatives as pencil options.<br>
                        <b>5.</b> Use negative clues to eliminate, not to place.`, 'info')}

                    ${seatingPlayer()}

                    ${U.table(['Puzzle type', 'What to draw', 'The clue that usually unlocks it'], [
                        ['Linear (one row)', 'A row of numbered boxes', 'Anything mentioning an extreme end or exact position'],
                        ['Linear (two rows facing)', 'Two parallel rows, mark who faces whom', '"Facing" clues — they link the two rows'],
                        ['Circular facing centre', 'A circle; left = clockwise', 'Two people described as immediate neighbours'],
                        ['Floor / flat puzzles', 'A vertical column, floor 1 at the bottom', '"Lives above/below" combined with an exact floor'],
                        ['Scheduling (days/months)', 'An ordered list of the time slots', 'Any person tied to a specific day']
                    ])}

                    ${U.trap(`In a <b>circular arrangement facing the centre</b>, a person's left is <i>your</i> clockwise direction.
                              If the arrangement faces outward, left and right swap. Getting this backwards inverts the entire
                              solution — write the direction convention on your rough sheet before placing anyone.`)}

                    ${U.tip(`If two valid arrangements survive all the clues, do not panic — check whether the questions
                             actually distinguish them. Very often both cases give the same answer to the questions asked.`)}

                    <h3>Ordering and ranking</h3>
                    <p>A lighter cousin of the seating puzzle, and it appears most years. Everything reduces to placing
                       people on a single line from one end.</p>
                    ${U.callout('The one formula that solves ranking questions',
                        `If a person is <b>m<sup>th</sup> from the top</b> and <b>n<sup>th</sup> from the bottom</b> in a group of N, then
                         <span class="m">N = m + n − 1</span>.<br>
                         The −1 exists because the person is counted twice — once in each direction. Nearly every wrong
                         option in these questions is simply <span class="m">m + n</span>.`, 'info')}
                    ${U.worked('In a class, Ravi is 12th from the top and 18th from the bottom. How many students are there?', [
                        'Apply <span class="m">N = m + n − 1</span>.',
                        '<span class="m">N = 12 + 18 − 1 = 29</span>.'
                    ], '29 students')}
                    ${U.tip(`For comparison puzzles (“A is taller than B but shorter than C…”) draw a single vertical line
                             with the tallest at the top and slot each person in. Never try to hold more than three comparisons in your head.`)}

                    ${IX.drill({
                        title: 'A full puzzle set — exactly as it appears in the paper',
                        note: 'Read the arrangement once, solve it on paper, then answer all four. This is the real format: one setup, four to five questions.<br><br><b>Seven people P, Q, R, S, T, U and V sit in a straight row facing north.</b> S sits third to the left of V. P sits at one of the extreme ends. Q sits second to the right of S. Only two people sit between P and T. R is an immediate neighbour of V. U does not sit at any extreme end.',
                        questions: [
                            { tag: 'Position', q: 'Who sits at the extreme right end?', a: ['V', 'R', 'Q', 'T'], c: 1, why: 'Working left to right the arrangement is P, T, S, U, Q, V, R. P is fixed at the left end; "two people between P and T" places T fourth; S is third to the left of V and Q second to the right of S; R must neighbour V, and the only free seat adjacent to V is the right end. So R is at the extreme right.' },
                            { tag: 'Neighbours', q: 'Who sits exactly between S and Q?', a: ['U', 'T', 'V', 'P'], c: 0, why: 'From the arrangement P, T, S, U, Q, V, R — Q is second to the right of S, so exactly one person sits between them, and that is U. The clue "U does not sit at an extreme end" is what forces U into this slot.' },
                            { tag: 'Counting', q: 'How many people sit between T and V?', a: ['Two', 'Three', 'Four', 'One'], c: 1, why: 'T is in position 2 and V is in position 6, so positions 3, 4 and 5 (S, U, Q) lie between them — three people. Count the gaps, not the seats: subtract the positions and then subtract one.' },
                            { tag: 'Odd one out', q: 'Four of the following five form a group based on their seating. Which one does not belong? (P, T) (S, U) (U, Q) (Q, R)', a: ['(P, T)', '(S, U)', '(U, Q)', '(Q, R)'], c: 3, why: 'The first three pairs are immediate neighbours in the row P, T, S, U, Q, V, R. Q and R are not neighbours — V sits between them. "Odd one out" questions in a puzzle set almost always test the neighbour relation, so scan for it first.' }
                        ]
                    })}

                    ${U.exam(`Budget 4 minutes for a 5-question set. If you are 90 seconds in with nothing placed, abandon it —
                              that decision alone is worth more marks than any technique in this chapter.`)}
            `},
            {
                id: 'series',
                title: '2. Number & Letter Series',
                keywords: 'number series letter series missing term wrong term pattern difference',
                body: () => head('series') + `
                    <p>The fastest questions in the entire paper. A trained eye solves most of these in 10–15 seconds,
                       which buys time for the puzzle sets later.</p>

                    ${U.callout('The diagnostic ladder — run it in this order', `
                        <b>1. First differences.</b> Constant → arithmetic. Growing steadily → check second differences.<br>
                        <b>2. Ratios.</b> Constant → geometric.<br>
                        <b>3. Squares and cubes.</b> Compare each term against n², n³, n²±1, n³±n.<br>
                        <b>4. Alternating series.</b> Two interleaved patterns — check odd and even positions separately.<br>
                        <b>5. Cumulative.</b> Each term = previous term operated on by an increasing value (+2, +4, +6…).<br>
                        <b>6. Prime / factorial.</b> 2, 3, 5, 7, 11… or 1, 2, 6, 24, 120…`, 'info')}

                    ${seriesWidget()}

                    ${U.worked('Find the next term: 2, 6, 12, 20, 30, ?', [
                        'First differences: <span class="m">4, 6, 8, 10</span> — not constant.',
                        'Second differences: <span class="m">2, 2, 2</span> — constant, so the pattern is quadratic.',
                        'Next first difference is <span class="m">12</span>.',
                        'Alternatively, notice each term is <span class="m">n(n+1)</span>: 1×2, 2×3, 3×4, 4×5, 5×6, then 6×7.'
                    ], 'The next term is 42.')}

                    ${U.worked('Find the missing letter: A, C, F, J, ?', [
                        'Convert to positions: <span class="m">A=1, C=3, F=6, J=10</span>.',
                        'Differences: <span class="m">+2, +3, +4</span> — increasing by one each time.',
                        'Next difference is <span class="m">+5</span>, giving position <span class="m">15</span>.'
                    ], 'Position 15 is O.')}

                    ${U.tip(`Write the alphabet with positions 1–26 on your rough sheet in the first thirty seconds of the exam.
                             Every letter-series, coding and analogy question then becomes arithmetic instead of counting on fingers.
                             Also memorise the reverse positions: A=26, B=25 … Z=1.`)}

                    <h3>Alphanumeric and mixed series</h3>
                    <p>These interleave letters, digits and sometimes symbols. They look intimidating and are usually easier
                       than a pure number series, because the two strands can be read independently.</p>
                    ${U.callout('Split the strand before you look for a rule',
                        `In <span class="m">A1, C4, E9, G16, ?</span> read the letters and the numbers separately:<br>
                         <b>Letters:</b> A, C, E, G — positions 1, 3, 5, 7, so the next is I (position 9).<br>
                         <b>Numbers:</b> 1, 4, 9, 16 — perfect squares, so the next is 25.<br>
                         The answer is <b>I25</b>. Two easy patterns, never one hard one.`, 'info')}
                    ${U.table(['Question type', 'What to do'], [
                        ['Count symbols/digits meeting a condition', 'Rewrite the string on your rough sheet with positions numbered, then scan once'],
                        ['“How many letters are immediately preceded by a digit?”', 'Read strictly left to right; “preceded” means the item BEFORE it'],
                        ['“Which is 5th to the left of the 12th from the right?”', 'Convert to a single position first: 12th from the right in a string of n is position n−11 from the left']
                    ])}
                    ${U.trap(`“Immediately preceded by” and “immediately followed by” are asked in alternate years and are trivially
                              easy to confuse under time pressure. Circle the direction word in the question before you start counting.`)}

                    ${IX.drill({
                        title: 'Series — the five patterns that cover almost every question',
                        note: 'Target 15 seconds each. Run the difference ladder first; switch to ratios or squares only if it fails.',
                        questions: [
                            { tag: 'Second difference', q: 'Find the next term: 7, 10, 16, 25, 37, ?', a: ['50', '52', '48', '54'], c: 1, why: 'First differences: 3, 6, 9, 12 — themselves an AP with common difference 3. The next first difference is 15, so the answer is 37 + 15 = 52. A constant <i>second</i> difference always means the series is quadratic.' },
                            { tag: 'Multiplicative', q: 'Find the next term: 5, 11, 23, 47, ?', a: ['94', '95', '96', '93'], c: 1, why: 'Each term is (previous × 2) + 1: 5⇒11, 11⇒23, 23⇒47, so 47⇒95. When differences roughly double (6, 12, 24) the rule is multiplicative, not additive — stop laddering and test ×2.' },
                            { tag: 'Wrong term', q: 'Which term is wrong in: 2, 5, 10, 17, 27, 37?', a: ['10', '17', '27', '37'], c: 2, why: 'The pattern is n² + 1: 2, 5, 10, 17, 26, 37. The fifth term should be 26, not 27. "Find the wrong term" questions are solved the same way — establish the rule from the terms that agree, then find the outlier.' },
                            { tag: 'Letter series', q: 'Find the next term: B, D, G, K, ?', a: ['N', 'O', 'P', 'M'], c: 2, why: 'Convert to positions: B=2, D=4, G=7, K=11. The differences are +2, +3, +4, so the next difference is +5, giving position 16 — which is P. This is exactly why the alphabet-position table is worth writing out before the exam starts.' },
                            { tag: 'Alternating', q: 'Find the next term: 3, 12, 5, 14, 7, ?', a: ['16', '9', '18', '10'], c: 0, why: 'Two interleaved series. Odd positions: 3, 5, 7 (+2 each). Even positions: 12, 14, ? (+2 each), so the next even-position term is 16. Whenever a series zig-zags up and down, split it by position before doing anything else.' }
                        ]
                    })}
            `},
            {
                id: 'syllogism',
                title: '3. Syllogisms & Logical Deduction',
                keywords: 'syllogism all some no venn statement conclusion assumption course of action',
                body: () => head('syllogism') + `
                    <p>Entirely rule-based. Once the Venn method is automatic, accuracy on this topic approaches 100% —
                       which makes it one of the safest investments in the section.</p>

                    ${U.explain(
                        `A syllogism gives you two facts and asks which conclusions <i>must</i> follow. The trap is that
                         your brain wants to use what you know about the real world. Ignore reality completely —
                         "All cats are stones" is a perfectly valid premise here.`,
                        `Each statement maps to a relationship between two sets. A conclusion is valid only if it holds
                         in <b>every</b> Venn diagram consistent with the premises. A single counter-diagram invalidates it.`)}

                    ${U.table(['Statement', 'Venn representation', 'What definitely follows'], [
                        ['All A are B', 'Circle A entirely inside circle B', 'Some B are A (conversion is always valid here)'],
                        ['No A is B', 'Two completely separate circles', 'No B is A'],
                        ['Some A are B', 'Two overlapping circles', 'Some B are A'],
                        ['Some A are not B', 'Part of A lies outside B', 'Nothing about B and A reversed']
                    ])}

                    ${U.callout('Three rules that settle most questions', `
                        <b>1.</b> Two "some" statements never produce a definite conclusion.<br>
                        <b>2.</b> Two negative statements never produce a definite conclusion.<br>
                        <b>3.</b> "All A are B" + "All B are C" ⟹ "All A are C". This is the only chain that transmits cleanly.`, 'info')}

                    ${syllogismWidget()}

                    ${U.worked('Statements: All pens are books. Some books are red. Conclusions: (I) Some pens are red. (II) Some books are pens.', [
                        'Draw pens entirely inside books. Overlap books with red somewhere.',
                        'Conclusion I: the red region may overlap only the part of books outside pens — so it <b>may</b> be true but need not be. <b>Not valid.</b>',
                        'Conclusion II: since all pens are inside books and pens is a non-empty set, some books are definitely pens. <b>Valid.</b>'
                    ], 'Only Conclusion II follows.')}

                    ${U.trap(`"Possibility" conclusions reverse the logic. For a normal conclusion you ask <i>must</i> it be true;
                              for a statement phrased "Some A being B is a possibility" you only ask <i>can</i> it be drawn without
                              contradiction. Read the phrasing before you start drawing.`)}

                    <h3>Statement – assumption, course of action, cause and effect</h3>
                    <p>The same family as syllogisms, but with words instead of circles. Each has one governing test, and
                       applying the wrong test is what costs marks — not weak reasoning.</p>
                    ${U.table(['Format', 'The single test to apply', 'Reject when'], [
                        ['Statement – Assumption', 'Is this taken for granted, so that the statement collapses without it?', 'It is merely likely, or it restates the statement'],
                        ['Statement – Conclusion', 'Does it follow logically from the statement alone?', 'It needs outside knowledge'],
                        ['Course of Action', 'Is it <b>practical</b>, does it directly address the problem, and is it within the actor’s power?', 'It is extreme, punitive without cause, or addresses a different problem'],
                        ['Cause and Effect', 'Which event happened first and could independently produce the other?', 'Both are effects of a third common cause']
                    ])}
                    ${U.callout('Assumptions — the negation test',
                        `Negate the candidate assumption. If the original statement now falls apart, the assumption was
                         necessary and the answer is “implicit”. If the statement still stands, it was not an assumption at all.<br>
                         <b>Statement:</b> “Use our courier — your parcel will reach Delhi tomorrow.”<br>
                         <b>Candidate:</b> “People want fast delivery.” Negate it: if nobody wanted fast delivery, the advertisement
                         would be pointless. The statement collapses — so the assumption is implicit.`, 'info')}
                    ${U.trap(`In Course of Action questions, options containing “all”, “ban”, “immediately dismiss” or “never” are
                              almost always wrong. The examiner is testing whether you prefer a proportionate, practical response
                              over a dramatic one.`)}

                    ${IX.drill({
                        title: 'Syllogisms — four in the standard two-conclusion format',
                        note: 'For each, decide which conclusions <b>must</b> follow. Try to draw a counter-example before accepting any conclusion.',
                        questions: [
                            { tag: 'Chain', q: 'Statements: All roses are flowers. All flowers are plants. Conclusions: (I) All roses are plants. (II) Some plants are roses.', a: ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'], c: 2, why: 'Roses ⊆ flowers ⊆ plants, so all roses are plants — I follows. And since roses is a non-empty set inside plants, some plants are roses — II follows as the valid conversion of I. "All X are Y" always permits "Some Y are X".' },
                            { tag: 'Undistributed middle', q: 'Statements: All cats are animals. Some animals are wild. Conclusions: (I) Some cats are wild. (II) Some wild are cats.', a: ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], c: 3, why: 'The wild part of "animals" may lie entirely outside the cats circle. Draw cats inside animals, then draw wild overlapping only the non-cat region — both conclusions fail in that picture, so neither follows. This is the undistributed-middle trap.' },
                            { tag: 'Negative', q: 'Statements: No book is a pen. All pens are red. Conclusions: (I) No book is red. (II) Some red are not books.', a: ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], c: 1, why: 'Books avoid pens, and pens are inside red — but red may extend beyond pens and overlap books, so I fails. However the pens portion of red definitely contains no books, so some red are not books — II follows.' },
                            { tag: 'Either-or', q: 'Statements: Some pens are books. No book is a pencil. Conclusions: (I) Some pens are not pencils. (II) All pens are pencils.', a: ['Only I follows', 'Only II follows', 'Either I or II follows', 'Neither follows'], c: 0, why: 'The pens that are books cannot be pencils, so some pens are definitely not pencils — I follows. II is contradicted by that same region. An "either-or" answer applies only when the two conclusions are complementary and neither holds alone; here I holds outright.' }
                        ]
                    })}
            `},
            {
                id: 'datainterp',
                title: '4. Data Interpretation',
                keywords: 'table bar graph line chart pie chart caselet percentage ratio approximation',
                body: () => head('datainterp') + `
                    <p>Set-based like puzzles, but the skill being tested is arithmetic fluency under time pressure,
                       not logic. Most marks here are lost to slow calculation, not to misreading the data.</p>

                    ${U.callout('Read the chart before the questions', `
                        Spend 20 seconds on the <b>units</b> (thousands? lakhs? percentages?), the <b>axis scale</b>, and any
                        footnote. A single misread unit invalidates every answer in the set — five questions,
                        60 marks, gone from one careless glance.`, 'trap')}

                    ${pieWidget()}

                    <h3>Percentage ↔ fraction conversions worth knowing cold</h3>
                    ${U.table(['Fraction', '%', 'Fraction', '%'], [
                        ['1/2', '50%', '1/8', '12.5%'],
                        ['1/3', '33.33%', '1/9', '11.11%'],
                        ['1/4', '25%', '1/11', '9.09%'],
                        ['1/5', '20%', '1/12', '8.33%'],
                        ['1/6', '16.67%', '1/15', '6.67%'],
                        ['1/7', '14.28%', '1/16', '6.25%']
                    ])}

                    ${U.formula('The three DI formulas you will use constantly',
                        `Percentage change = (New − Old) / Old × 100<br>
                         Percentage of total = Part / Whole × 100<br>
                         Pie chart: degrees = (Value / Total) × 360`,
                        ['Percentage change is always measured against the OLD value — using the new one is the classic error.'])}

                    ${U.tip(`Approximate first, then refine only if two options are close. If the question asks for "approximately"
                             and the options are 18%, 24%, 31%, 42%, there is no reason to compute beyond one significant figure.`)}

                    ${IX.drill({
                        title: 'Data interpretation — a caselet in the exam format',
                        note: '<b>A company’s annual expenditure of ₹72 lakh is divided as:</b> Salaries 35%, Raw material 25%, Marketing 15%, R&D 15%, Miscellaneous 10%.',
                        questions: [
                            { tag: 'Direct read', q: 'How much is spent on Raw material?', a: ['₹18 lakh', '₹25 lakh', '₹20 lakh', '₹15 lakh'], c: 0, why: '25% of 72 = 72/4 = ₹18 lakh. Convert the percentage to a fraction whenever you can — 25% is a quarter, 12.5% is an eighth. That is far faster than multiplying by 0.25.' },
                            { tag: 'Central angle', q: 'In a pie chart of this data, the central angle of the Marketing sector is:', a: ['15°', '54°', '45°', '60°'], c: 1, why: 'Degrees = percentage × 3.6, so 15 × 3.6 = 54°. Option A is the percentage itself — the trap for anyone who does not convert. Remember 100% ↔ 360°, hence the factor 3.6.' },
                            { tag: 'Percentage more', q: 'Salaries exceed Marketing by what percent?', a: ['20%', '57.1%', '133.3%', '175%'], c: 2, why: 'Percentage difference is measured against the base being compared to — here Marketing. (35 − 15)/15 × 100 = 133.3%. Option A subtracts the percentages directly, which answers a different question ("by how many percentage points").' },
                            { tag: 'Ratio', q: 'The ratio of R&D expenditure to Miscellaneous expenditure is:', a: ['3 : 2', '2 : 3', '15 : 1', '5 : 3'], c: 0, why: '15 : 10 simplifies to 3 : 2. Ratios can be taken straight from the percentages without converting to rupees — the common total cancels. Spotting that saves two calculations.' }
                        ]
                    })}
            `},
            {
                id: 'relations',
                title: '5. Blood Relations & Direction Sense',
                keywords: 'blood relation family tree coded relation direction distance displacement',
                body: () => head('relations') + `
                    <p>Short, mechanical, and close to guaranteed marks — provided you <b>draw</b> rather than reason
                       verbally. Almost every error in this topic comes from trying to hold the relationships in your head.</p>

                    <h3>Blood relations — a fixed notation</h3>
                    ${U.table(['Symbol', 'Meaning'], [
                        ['+ / −', 'Male / Female'],
                        ['Horizontal line (=)', 'Married couple'],
                        ['Vertical line (|)', 'Parent to child'],
                        ['Horizontal bracket', 'Siblings']
                    ])}
                    <p>Use the same notation every single time. Speed comes from never having to think about the notation itself.</p>

                    ${U.worked('Pointing to a photograph, a man said, "She is the daughter of my grandfather\'s only son." How is she related to him?', [
                        'Grandfather\'s only son = the man\'s own father.',
                        'So she is the daughter of his father.',
                        'A daughter of his own father is his sister.'
                    ], 'She is his sister.')}

                    ${U.trap(`"Only son of my grandfather" is the speaker's <b>father</b>, not the speaker himself
                              — unless the puzzle explicitly rules out other children. Read whether the speaker could be
                              that son before assuming.`)}

                    <h3>Direction sense</h3>
                    ${U.callout('Always orient the page the same way',
                        `North at the top, East to the right. Draw every leg of the journey to rough scale.
                         For "shortest distance" questions the answer is a Pythagorean hypotenuse — net East–West
                         displacement and net North–South displacement are the two legs.`, 'info')}

                    ${U.formula('Net displacement', `Distance = √( (net E–W)² + (net N–S)² )`,
                        ['A right turn is 90° clockwise; a left turn is 90° anticlockwise.',
                         'If the person turns to face the starting point, they have turned 180°.'])}

                    ${IX.drill({
                        title: 'Blood relations & directions — draw, do not reason',
                        note: 'For every question below, sketch the family tree or the route before reading the options. These are 20-second questions once drawn.',
                        questions: [
                            { tag: 'Photograph', q: 'Pointing to a woman, Rahul said, “She is the only daughter of my mother’s only child.” How is the woman related to Rahul?', a: ['Sister', 'Daughter', 'Niece', 'Cousin'], c: 1, why: '“My mother’s only child” is Rahul himself — that is the whole trick. So the woman is Rahul’s only daughter. Contrast this with “my father’s only son” in a female speaker’s mouth, where it would be her brother.' },
                            { tag: 'Coded relation', q: 'If A + B means A is the father of B, A − B means A is the wife of B, and A × B means A is the brother of B, then what does P − Q + R × S mean?', a: ['P is the mother of S', 'P is the aunt of S', 'P is the sister of S', 'P is the grandmother of S'], c: 0, why: 'Read left to right: P is the wife of Q; Q is the father of R; R is the brother of S. Since Q fathers both R and S, and P is Q’s wife, P is the mother of S. Coded-relation questions are always solved strictly left to right — never jump ahead.' },
                            { tag: 'Generations', q: 'X is the son of Y. Y is the sister of Z. Z is the mother of W. How is W related to X?', a: ['Brother', 'Cousin', 'Nephew', 'Uncle'], c: 1, why: 'Y and Z are siblings, X is Y’s child and W is Z’s child — children of siblings are cousins. Note the question gives no gender for W, which is exactly why “brother” and “nephew” are wrong: they assume information you were not given.' },
                            { tag: 'Direction', q: 'A man walks 10 km north, then 8 km east, then 4 km south. How far is he from the starting point?', a: ['22 km', '14 km', '10 km', '6 km'], c: 2, why: 'Cancel the opposing legs first: net north–south = 10 − 4 = 6 km north; net east–west = 8 km east. Distance = √(6² + 8²) = √100 = 10 km. Option A adds all three legs (the path length, not the displacement) and option B adds only the two net legs — both are the classic errors.' }
                        ]
                    })}
            `},
            {
                id: 'analogy',
                title: '6. Analogy & Classification',
                keywords: 'analogy odd one out classification relationship word number letter',
                body: () => head('analogy') + `
                    <p>Fast marks that reward a systematic habit: name the relationship in words <i>before</i> looking at
                       the options. If you scan the options first, they will bias you toward a plausible but wrong pattern.</p>

                    ${U.table(['Relationship type', 'Example'], [
                        ['Tool : Worker', 'Scalpel : Surgeon'],
                        ['Part : Whole', 'Petal : Flower'],
                        ['Cause : Effect', 'Virus : Illness'],
                        ['Product : Raw material', 'Paper : Pulp'],
                        ['Worker : Workplace', 'Chef : Kitchen'],
                        ['Synonym / Antonym', 'Candid : Frank / Ascend : Descend'],
                        ['Degree of intensity', 'Warm : Scorching'],
                        ['Individual : Group', 'Sheep : Flock']
                    ])}

                    ${U.worked('Odd one out: 8, 27, 64, 100, 125', [
                        'Test for perfect cubes: <span class="m">8 = 2³, 27 = 3³, 64 = 4³, 125 = 5³</span>.',
                        '<span class="m">100</span> is a perfect square but not a perfect cube.'
                    ], '100 is the odd one out.')}

                    ${U.tip(`When two options both seem to fit, the intended relationship is the <b>more specific</b> one.
                             For "Doctor : Hospital", the answer that matches "professional : workplace" beats one that
                             only matches "person : building".`)}

                    ${IX.drill({
                        title: 'Analogy & classification — typical items',
                        note: 'State the relationship in words <i>before</i> looking at the options. That one habit prevents almost every error here.',
                        questions: [
                            { tag: 'Word analogy', q: 'Ornithologist : Birds :: Entomologist : ?', a: ['Plants', 'Insects', 'Fossils', 'Reptiles'], c: 1, why: 'The relationship is "specialist : subject studied". An entomologist studies insects. (Botanist → plants, palaeontologist → fossils, herpetologist → reptiles — the other options are all real specialisms attached to the wrong word.)' },
                            { tag: 'Number analogy', q: '7 : 56 :: 9 : ?', a: ['81', '90', '72', '99'], c: 1, why: '56 = 7 × 8 = 7 × (7 + 1), so the rule is n(n + 1). For 9: 9 × 10 = 90. Option A applies n² and option C applies n × 8 — both fit the first pair loosely, which is why you must state the rule precisely.' },
                            { tag: 'Classification', q: 'Which is the odd one out: 121, 144, 169, 180, 196?', a: ['121', '169', '180', '196'], c: 2, why: 'All are perfect squares (11², 12², 13², 14²) except 180. Whenever a list contains three-digit numbers close together, test perfect squares and cubes first.' },
                            { tag: 'Letter pair', q: 'AZ : BY :: CX : ?', a: ['DW', 'DV', 'EW', 'WD'], c: 0, why: 'The first letter advances (A→B→C→D) while the second retreats (Z→Y→X→W). So CX is followed by DW. Note the order matters — option D reverses it.' }
                        ]
                    })}
            `},
            {
                id: 'coding',
                title: '7. Coding–Decoding',
                keywords: 'coding decoding letter shift substitution conditional matrix coded inequality',
                body: () => head('coding') + `
                    <p>Pattern recognition on the alphabet. Having the letter-position table already written on your
                       rough sheet turns every one of these into simple arithmetic.</p>

                    ${codingWidget()}

                    ${U.table(['Coding type', 'How to detect it', 'Example'], [
                        ['Letter shift', 'Each letter moves a fixed number of places', 'CAT → DBU (+1 each)'],
                        ['Reverse shift', 'Letters move backwards', 'DOG → CNF (−1 each)'],
                        ['Opposite letter', 'A↔Z, B↔Y, C↔X …', 'CAT → XZG'],
                        ['Positional arithmetic', 'Letters replaced by their position numbers', 'CAT → 3-1-20'],
                        ['Substitution', 'Whole words swapped for other words', '"sky is blue" style questions'],
                        ['Conditional', 'Rules applied only when a condition holds', 'Tabular rules given in the question']
                    ])}

                    ${U.worked('If MOUSE is coded as NPVTF, how is TIGER coded?', [
                        'Compare letter by letter: <span class="m">M→N, O→P, U→V, S→T, E→F</span> — each letter advances by 1.',
                        'Apply the same shift: <span class="m">T→U, I→J, G→H, E→F, R→S</span>.'
                    ], 'TIGER is coded as UJHFS.')}

                    ${U.trap(`Always verify the pattern on <b>every</b> letter, not just the first one. Setters commonly use
                              <i>alternating</i> shifts (+1, −1, +1, −1) that look like a simple +1 if you only check the first pair.`)}

                    <h3>Coded inequalities</h3>
                    <p>Symbols are redefined in the question and you must decide which conclusions follow. Purely mechanical
                       once you translate — and worth doing first, because it is the fastest topic in the section.</p>
                    ${U.callout('The three-step method',
                        `<b>1. Translate</b> every coded symbol into a real one (>, ≥, =, ≤, <) on your rough sheet.<br>
                         <b>2. Chain</b> the statements so the common term links them: from A > B and B ≥ C you get A > C.<br>
                         <b>3. Check the direction is unbroken.</b> A conclusion follows only if every sign in the chain points
                         the same way. A chain containing both > and < proves nothing.`, 'info')}
                    ${U.formula('The priority rule for combining signs',
                        `> combined with ≥ gives &nbsp;><br>
                         ≥ combined with = gives &nbsp;≥<br>
                         > combined with < gives &nbsp;<b>no conclusion</b>`,
                        ['The strict inequality always wins over the non-strict one.',
                         'A ≥ B and B ≥ A together force A = B — this is how “either–or” answers arise.'])}
                    ${U.worked('Statements: P ≥ Q > R, R = S. Conclusions: (I) P > S  (II) Q > S', [
                        'Chain the first: <span class="m">P ≥ Q > R</span>, so <span class="m">P > R</span> (the strict > wins).',
                        'Since <span class="m">R = S</span>, substitute: <span class="m">P > S</span>. Conclusion I follows.',
                        'Also <span class="m">Q > R = S</span>, so <span class="m">Q > S</span>. Conclusion II follows.'
                    ], 'Both conclusions follow.')}
                    ${U.tip(`When neither A > B nor A < B can be established but A ≥ B and A ≤ B both appear, the answer is
                             “either I or II follows”. Look for this whenever two conclusions are exact opposites and both fail alone.`)}

                    ${IX.drill({
                        title: 'Coding–decoding — the four mechanisms',
                        note: 'Check the shift on at least three letters before committing. Setters rely on you checking only one.',
                        questions: [
                            { tag: 'Simple shift', q: 'If FRIEND is coded as HTKGPF, then CANDLE is coded as:', a: ['ECPFNG', 'EDPFNG', 'ECPING', 'DCPFNG'], c: 0, why: 'F→H, R→T, I→K — every letter advances by 2. Applying +2 to CANDLE: C→E, A→C, N→P, D→F, L→N, E→G, giving ECPFNG.' },
                            { tag: 'Opposite letter', q: 'If BOOK is coded as YLLP, then WORD is coded as:', a: ['DLIW', 'DLIX', 'CLIW', 'DKIW'], c: 0, why: 'This is the opposite-letter code: A↔Z, B↔Y, O↔L, K↔P. For WORD: W→D, O→L, R→I, D→W, giving DLIW. The give-away is that the shift is not constant — each letter maps to 27 minus its position.' },
                            { tag: 'Substitution', q: 'In a code, ‘green is blue’, ‘blue is red’ and ‘red is white’. What is the colour of clear sky in this code?', a: ['Blue', 'Red', 'Green', 'White'], c: 1, why: 'A clear sky is really blue. In this code, whatever is really blue is called red. So the answer is red. Substitution questions always ask about the <i>real</i> property first, then translate once — translating twice is the standard error.' },
                            { tag: 'Number code', q: 'If MOUSE is coded as 13-15-21-19-5, then RAT is coded as:', a: ['18-1-20', '17-1-20', '18-1-19', '18-2-20'], c: 0, why: 'Each letter is replaced by its alphabet position. R = 18, A = 1, T = 20. Having A=1…Z=26 already on your sheet makes this instant — counting from A each time is what costs the marks.' }
                        ]
                    })}
            `},
            {
                id: 'datasuff',
                title: '8. Data Sufficiency',
                keywords: 'data sufficiency statement I statement II alone together',
                body: () => head('datasuff') + `
                    <p>The one topic where the instruction is the opposite of every other: <b>do not solve the problem</b>.
                       Decide only whether it <i>could</i> be solved. Candidates lose time here by computing answers
                       nobody asked for.</p>

                    ${U.callout('The standard option set', `
                        <b>(a)</b> Statement I alone is sufficient, II alone is not.<br>
                        <b>(b)</b> Statement II alone is sufficient, I alone is not.<br>
                        <b>(c)</b> Both together are sufficient, neither alone is.<br>
                        <b>(d)</b> Each alone is sufficient.<br>
                        <b>(e)</b> Even together they are not sufficient.`, 'info')}

                    ${U.callout('The method — never deviate from this order', `
                        <b>1.</b> Read the question and note exactly what is being asked.<br>
                        <b>2.</b> Consider Statement I <b>alone</b>, deliberately forgetting II exists.<br>
                        <b>3.</b> Consider Statement II <b>alone</b>, deliberately forgetting I.<br>
                        <b>4.</b> Only if both fail individually, consider them together.<br>
                        Contaminating step 2 with information from step 3 is the single biggest cause of errors here.`, 'trap')}

                    ${U.worked('What is the value of x?  I. x² = 16.  II. x is a positive integer.', [
                        'Statement I alone: <span class="m">x = 4 or x = −4</span> — two values, so not sufficient.',
                        'Statement II alone: x could be any positive integer — not sufficient.',
                        'Together: <span class="m">x = 4</span> only, since −4 is not positive. Sufficient.'
                    ], 'Answer: (c) — both statements together are needed.')}

                    ${U.tip(`A statement that yields <b>two</b> possible answers is <b>not</b> sufficient. Sufficiency means a
                             single unique answer. This one rule resolves the majority of data-sufficiency questions.`)}

                    <h3>The three-statement format</h3>
                    <p>Some years the question supplies three statements instead of two. The method is unchanged — only the
                       bookkeeping grows.</p>
                    ${U.callout('How to work three statements without losing track',
                        `Test them in this fixed order and stop at the first success:<br>
                         <b>1.</b> Each one alone — I, II, III.<br>
                         <b>2.</b> Each pair — I+II, II+III, I+III.<br>
                         <b>3.</b> All three together.<br>
                         The options are usually phrased as “any two of them are sufficient”, “only I and II”, “all three are
                         required” or “even all three are insufficient”. Write the seven combinations down the margin and tick them off —
                         doing this in your head is where the marks are lost.`, 'info')}
                    ${U.trap(`“Any two of the three are sufficient” is a genuine and commonly correct option, and it is easy to miss
                              because candidates stop as soon as they find <i>one</i> working pair. If a pair works, test the other pairs
                              before answering.`)}

                    ${IX.drill({
                        title: 'Data sufficiency — resist the urge to solve',
                        note: 'Options throughout: (a) I alone · (b) II alone · (c) Both together · (d) Either alone · (e) Neither, even together.',
                        questions: [
                            { tag: 'Both needed', q: 'How old is Ravi?  I. Ravi is 6 years older than his sister.  II. His sister is 14 years old.', a: ['I alone', 'II alone', 'Both together', 'Neither'], c: 2, why: 'I gives only a relationship and II gives only the sister’s age — neither pins Ravi down alone. Together: 14 + 6 = 20. Answer (c). Notice you never actually needed to compute 20 to decide sufficiency.' },
                            { tag: 'Either alone', q: 'What is the area of the square?  I. Its perimeter is 40 cm.  II. Its diagonal is 10√2 cm.', a: ['I alone', 'II alone', 'Both together', 'Either alone'], c: 3, why: 'From I: side = 10, area = 100. From II: diagonal = side√2, so side = 10, area = 100. Each statement independently fixes the square, so the answer is (d). For a square, <i>any</i> single measurement is enough — spot that and you answer in five seconds.' },
                            { tag: 'Two values', q: 'What is the value of x?  I. x² − 5x + 6 = 0.  II. x is greater than 2.5.', a: ['I alone', 'II alone', 'Both together', 'Neither'], c: 2, why: 'I factorises to (x − 2)(x − 3) = 0, giving x = 2 or 3 — two values, so not sufficient. II alone gives no equation at all. Together, only x = 3 survives, so the answer is (c). Remember: two candidate values means <b>not</b> sufficient, however small the ambiguity.' },
                            { tag: 'Insufficient', q: 'What is the two-digit number?  I. The sum of its digits is 9.  II. The number is divisible by 9.', a: ['I alone', 'II alone', 'Both together', 'Neither, even together'], c: 3, why: 'Both statements say the same thing, and many numbers satisfy it: 18, 27, 36, 45… Even together they cannot single one out, so the answer is (e). When two statements are logically equivalent, they can never combine to add information — a useful shortcut.' }
                        ]
                    })}
            `},
            {
                id: 'clocks',
                title: '9. Clocks, Calendars & Cubes',
                keywords: 'clock angle calendar odd days leap year cube painted dice',
                body: () => head('clocks') + `
                    <p>Purely formula-driven. One focused afternoon on this chapter locks in about three questions
                       per paper, permanently.</p>

                    <h3>Clocks</h3>

                    ${clockWidget()}

                    ${U.formula('Clock angle formula',
                        `Angle between hands = | 30H − 5.5M |`,
                        ['H is the hour and M the minutes past that hour.',
                         'The hour hand moves 0.5° per minute; the minute hand moves 6° per minute.',
                         'If the result exceeds 180°, subtract it from 360°.',
                         'The hands coincide 22 times in 24 hours and are opposite 22 times in 24 hours.'])}

                    ${U.worked('Find the angle between the hands at 3:40', [
                        'H = 3, M = 40.',
                        '<span class="m">|30(3) − 5.5(40)| = |90 − 220| = 130</span>.'
                    ], 'The angle is 130°.')}

                    ${U.formula('Faulty and mirror clocks',
                        `Mirror image of a time = 11:60 − (given time)<br>
                         Water image of a time = 18:30 − (given time)<br>
                         Gain/loss: a clock gaining g minutes per day shows the wrong time by g × (days elapsed)`,
                        ['Use 12:60 − time instead of 11:60 − time when the given time is exactly on the hour.',
                         'The mirror image of 4:20 is 11:60 − 4:20 = 7:40 — verify by checking that both times are equally far from 12 o’clock.',
                         'A clock “too fast by 5 minutes” shows a later time than the true one; “losing 5 minutes” shows an earlier one.'])}

                    <h3>Dice and spatial visualisation</h3>
                    ${U.callout('The two rules that answer almost every dice question',
                        `<b>1. Opposite faces.</b> On a standard die, opposite faces sum to <b>7</b> — so 1↔6, 2↔5, 3↔4.<br>
                         <b>2. Two views of one die.</b> If a face appears in the <i>same position</i> in two views, the remaining
                         faces have simply rotated; if one number is common to both views, the other four faces can be ordered around it.<br>
                         Faces that are ever seen adjacent to each other can never be opposite — that single deduction usually cracks the question.`, 'info')}
                    ${U.worked('Two views of a die show (top 1, front 2, right 3) and (top 1, front 3, right 5). Which face is opposite 2?', [
                        'The top is 1 in both views, so the die has been rotated about the vertical axis.',
                        'Faces 2, 3 and 5 are all seen adjacent to 1, so none of them is opposite 1.',
                        'Rotating, the side order around the top is <span class="m">2 → 3 → 5 → ?</span>; the fourth side face must be the one not yet seen and not opposite 1.',
                        'The unseen faces are 4 and 6. Since 1 is on top, 6 is at the bottom, so the fourth side is 4 — and in the ring 2, 3, 5, 4 the face opposite 2 is 5.'
                    ], '5 is opposite 2.')}
                    ${U.trap(`Not every dice question uses a standard die. If the question shows you the faces, derive the
                              oppositions from the views — only fall back on “opposite faces sum to 7” when the question says “ordinary”
                              or “standard” die.`)}

                    <h3>Calendars</h3>
                    ${U.formula('Odd days',
                        `Ordinary year = 1 odd day &nbsp;·&nbsp; Leap year = 2 odd days<br>
                         100 years = 5 odd days &nbsp;·&nbsp; 200 = 3 &nbsp;·&nbsp; 300 = 1 &nbsp;·&nbsp; 400 = 0`,
                        ['A leap year is divisible by 4, except century years, which must be divisible by 400.',
                         '1900 was NOT a leap year; 2000 was. This distinction is tested directly.'])}

                    <h3>Painted cubes</h3>
                    ${U.formula('A cube of side n cut into n³ smaller cubes',
                        `3 faces painted (corners) = 8 &nbsp;·&nbsp; 2 faces (edges) = 12(n − 2)<br>
                         1 face (centres) = 6(n − 2)² &nbsp;·&nbsp; 0 faces (interior) = (n − 2)³`,
                        ['The count of corner cubes is always 8, regardless of n.',
                         'Verify with 8 + 12(n−2) + 6(n−2)² + (n−2)³ = n³.'])}

                    ${IX.drill({
                        title: 'Clocks, calendars & cubes — three formulas, three marks',
                        note: 'Each of these is a one-line substitution. Any of them taking over 45 seconds means the formula is not yet automatic.',
                        questions: [
                            { tag: 'Clock', q: 'The angle between the hands of a clock at 4:20 is:', a: ['0°', '10°', '20°', '30°'], c: 1, why: '|30H − 5.5M| = |30(4) − 5.5(20)| = |120 − 110| = 10°. The intuitive but wrong answer is 0° — at 4:20 the minute hand is exactly on 4, but the hour hand has already moved 10° past it.' },
                            { tag: 'Coincidence', q: 'In a 24-hour day, how many times do the hands of a clock coincide?', a: ['24', '22', '12', '11'], c: 1, why: 'In 12 hours the hands coincide 11 times, not 12 — between 11 and 12 o’clock there is no separate coincidence because it occurs exactly at 12. So 22 times in 24 hours. The same logic gives 22 opposite positions.' },
                            { tag: 'Calendar', q: 'If 1 January 2024 was a Monday, what day was 1 January 2025?', a: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], c: 2, why: '2024 is divisible by 4 and is not a century year, so it is a leap year with 366 days = 2 odd days. Monday + 2 = Wednesday. Ordinary years advance the day by 1; leap years by 2.' },
                            { tag: 'Painted cube', q: 'A cube of side 5 cm painted on all faces is cut into 1 cm cubes. How many have exactly two faces painted?', a: ['27', '36', '54', '8'], c: 1, why: 'Two-face cubes lie along the edges but exclude the corners: 12(n − 2) = 12(3) = 36. For reference, one-face = 6(n−2)² = 54, no-face = (n−2)³ = 27, and corners = 8 — all four options are genuine counts from this same cube, so you must match the right formula to the right question.' }
                        ]
                    })}
            `},
            {
                id: 'venn',
                title: '10. Logical Venn & Set Reasoning',
                keywords: 'logical venn diagram set maximum minimum overlap',
                body: () => head('venn') + `
                    <p>The smallest topic in the section, and it shares its entire toolkit with
                       <a href="#/course/math#settheory">Set Theory in Mathematics</a> — study them in the same sitting.</p>

                    ${U.callout('Two question formats', `
                        <b>Representation:</b> "Which diagram best represents Doctors, Fathers, Men?" — decide the containment
                        relationships first (all doctors are not men; all fathers are men), then match to the picture.<br>
                        <b>Numerical:</b> a filled Venn diagram with region counts. Always fill from the <b>innermost region
                        outwards</b> — the centre value must be subtracted from every overlapping region.`, 'info')}

                    ${U.worked('In a survey of 100 people: 60 read A, 50 read B, 30 read both. How many read only A?', [
                        'Both = 30 sits in the central region.',
                        'Only A = <span class="m">60 − 30 = 30</span>.',
                        '(Only B = <span class="m">50 − 30 = 20</span>; neither = <span class="m">100 − (30 + 30 + 20) = 20</span>.)'
                    ], '30 people read only A.')}

                    ${U.trap(`"Read A" means the <b>total</b> for A including those who also read B. "Read only A" excludes them.
                              Setters rely on candidates conflating the two — underline the word "only" whenever it appears.`)}

                    <h3>Maximum and minimum overlap</h3>
                    <p>The hardest variant, and the one that separates ranks. You are given set sizes but <b>not</b> the overlap,
                       and asked for the largest or smallest it could possibly be.</p>
                    ${U.formula('Bounds on the intersection of two sets',
                        `Maximum n(A∩B) = min( n(A), n(B) )<br>
                         Minimum n(A∩B) = n(A) + n(B) − n(U), or 0 if that is negative`,
                        ['The maximum occurs when the smaller set sits entirely inside the larger one.',
                         'The minimum occurs when the sets are pushed as far apart as the universe allows — they overlap only because there is no room not to.'])}
                    ${U.worked('In a group of 100 people, 70 like tea and 60 like coffee. Find the maximum and minimum who like both.', [
                        'Maximum: the coffee drinkers could all be tea drinkers too, so <span class="m">min(70, 60) = 60</span>.',
                        'Minimum: <span class="m">70 + 60 − 100 = 30</span>. Any less and the two groups would need more than 100 people between them.'
                    ], 'Between 30 and 60 people like both.')}
                    ${U.tip(`Read the question wording precisely: “at least how many” asks for the minimum, “at most how many” asks
                             for the maximum. Both numbers come from the same two-line calculation, so compute both and then pick.`)}

                    ${IX.drill({
                        title: 'Logical Venn — the two formats side by side',
                        note: 'Only about two questions per paper, but they are among the fastest marks available if the inclusion–exclusion formula is automatic.',
                        questions: [
                            { tag: 'Representation', q: 'Which relationship best represents Doctors, Human beings, Rich people?', a: ['Three separate circles', 'Doctors inside Human beings, Rich partly overlapping both', 'Doctors inside Rich inside Human beings', 'Rich inside Doctors inside Human beings'], c: 1, why: 'All doctors are human beings, so that circle sits inside. Rich people may or may not be doctors and may or may not be human (companies can be rich), so it overlaps partially. Ask "is every X necessarily a Y?" for each pair before choosing a picture.' },
                            { tag: 'Two sets', q: 'In a class of 60, 35 play cricket, 30 play football and 10 play neither. How many play both?', a: ['5', '10', '15', '20'], c: 2, why: 'Students playing at least one = 60 − 10 = 50. By inclusion–exclusion, n(A∪B) = n(A) + n(B) − n(A∩B), so 50 = 35 + 30 − both, giving both = 15. The "neither" figure must be removed from the total <i>before</i> applying the formula.' },
                            { tag: 'Only-region', q: 'From the same data, how many play cricket only?', a: ['35', '20', '15', '25'], c: 1, why: 'Cricket only = 35 − 15 = 20. Option A is the total cricket figure, which is the trap for anyone who skips the word "only". Always subtract the intersection from each set total before answering an "only" question.' },
                            { tag: 'Three sets', q: 'In a group of 100: 40 like tea, 50 like coffee, 30 like juice, 15 like tea and coffee, 10 like coffee and juice, 8 like tea and juice, and 5 like all three. How many like at least one?', a: ['92', '95', '100', '88'], c: 0, why: 'n(A∪B∪C) = 40 + 50 + 30 − 15 − 10 − 8 + 5 = 92. The signs alternate: add the singles, subtract the pairs, add back the triple. Forgetting to add the triple back is the standard slip and gives 87.' }
                        ]
                    })}
            `}
        ],

        quiz: [
            { q: 'Find the next term: 3, 8, 15, 24, 35, ?', a: ['46', '48', '50', '44'], c: 1, why: 'Differences are 5, 7, 9, 11, so the next difference is 13: 35 + 13 = 48. (Each term is n² − 1.)' },
            { q: 'If TEACHER is coded as UFBDIFS, then STUDENT is coded as:', a: ['TUVEFOU', 'TUVEFPU', 'TVUEFOU', 'TUWEFOU'], c: 0, why: 'Each letter advances by one place. S→T, T→U, U→V, D→E, E→F, N→O, T→U gives TUVEFOU.' },
            { q: 'Statements: All roses are flowers. Some flowers fade quickly. Which follows?', a: ['Some roses fade quickly', 'All flowers are roses', 'Some flowers are roses', 'No rose fades quickly'], c: 2, why: 'Since all roses are inside flowers, some flowers are definitely roses. The "fade quickly" region need not touch roses at all.' },
            { q: 'Pointing to a woman, a man said, "Her mother is the only daughter of my mother." How is the woman related to him?', a: ['Sister', 'Daughter', 'Niece', 'Cousin'], c: 2, why: 'The only daughter of his mother is his sister. The woman is that sister\'s daughter, so she is his niece.' },
            { q: 'The angle between the hands of a clock at 4:20 is:', a: ['0°', '10°', '20°', '30°'], c: 1, why: '|30(4) − 5.5(20)| = |120 − 110| = 10°.' },
            { q: 'A man walks 5 km north, turns right and walks 3 km, then turns right and walks 5 km. How far is he from the start?', a: ['3 km', '5 km', '8 km', '13 km'], c: 0, why: 'The two 5 km legs are in opposite directions and cancel. Only the 3 km eastward leg remains.' },
            { q: 'Odd one out: 3, 5, 7, 9, 11', a: ['3', '5', '9', '11'], c: 2, why: 'All the others are prime numbers; 9 = 3 × 3 is composite.' },
            { q: 'A cube of side 4 cm is painted on all faces and cut into 1 cm cubes. How many have exactly two faces painted?', a: ['8', '24', '32', '16'], c: 1, why: 'Edge cubes = 12(n − 2) = 12 × 2 = 24.' },
            { q: 'Question: Is x > 5? I. x > 3. II. x > 7. Which statement is sufficient?', a: ['I alone', 'II alone', 'Both together only', 'Neither'], c: 1, why: 'x > 3 permits x = 4, so I is insufficient. x > 7 guarantees x > 5, so II alone is sufficient.' },
            { q: 'In a class of 50, 30 play cricket, 25 play hockey and 12 play both. How many play only hockey?', a: ['13', '18', '25', '7'], c: 0, why: 'Only hockey = 25 − 12 = 13.' },
            { q: 'Complete the analogy — Book : Author :: Symphony : ?', a: ['Conductor', 'Composer', 'Musician', 'Orchestra'], c: 1, why: 'An author creates a book; a composer creates a symphony. A conductor only performs it.' },
            { q: 'If the day before yesterday was Thursday, what day will it be the day after tomorrow?', a: ['Sunday', 'Monday', 'Tuesday', 'Saturday'], c: 1, why: 'Day before yesterday = Thursday, so today is Saturday. The day after tomorrow is Monday.' },
            { q: 'Find the missing letter: B, D, G, K, ?', a: ['N', 'O', 'P', 'M'], c: 2, why: 'Positions 2, 4, 7, 11 with differences +2, +3, +4. The next difference is +5, giving position 16 = P.' },
            { q: 'Five people sit in a row. A is to the immediate left of B, and C is at the extreme right. Which clue should you place first?', a: ['A is left of B', 'C is at the extreme right', 'Either works equally', 'Neither is placeable'], c: 1, why: 'Definite positional clues go first. "C is at the extreme right" fixes a seat absolutely, while "A left of B" is only relative.' },
            { q: 'A sum increased from 200 to 250. The percentage increase is:', a: ['20%', '25%', '50%', '12.5%'], c: 1, why: 'Change/Old × 100 = 50/200 × 100 = 25%. Dividing by the new value instead gives the trap answer 20%.' },
            { q: 'Which pair of statements can NEVER yield a definite conclusion?', a: ['All + All', 'All + Some', 'Some + Some', 'No + All'], c: 2, why: 'Two particular ("some") premises never establish a definite relationship between the end terms.' }
        ]
    });
})();
