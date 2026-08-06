/* ===========================================================
   NIMCET Prep 2027 — Mock test engine
   Timed full-length and sectional papers under real exam rules:
   +12 / -3, 120 minutes, question palette, flag-for-review,
   auto-submit on timeout, then section-wise analysis.
   =========================================================== */
(function () {
    const App = window.NIMCET;
    const U = App.UI;
    const LETTERS = ['A', 'B', 'C', 'D'];

    App.papers = App.papers || {};
    App.registerPaper = (p) => { App.papers[p.id] = p; };

    /* Chapter tests derive their id, title and duration from the syllabus unit
       they belong to, so a unit can never drift out of sync with its paper. */
    App.registerChapterTest = function (cfg) {
        const sec = App.sectionById(cfg.section);
        const unit = sec && sec.units.find(u => u.id === cfg.unit);
        App.registerPaper({
            id: `ch-${cfg.section}-${cfg.unit}`,
            kind: 'chapter',
            section: cfg.section,
            unit: cfg.unit,
            unitName: unit ? unit.name : cfg.unit,
            title: `${unit ? unit.name : cfg.unit} — Chapter Test`,
            durationMin: cfg.durationMin || Math.max(8, Math.ceil(cfg.questions.length * 1.2)),
            blurb: cfg.blurb,
            questions: cfg.questions
        });
        App.searchIndex.push({
            title: `${unit ? unit.name : cfg.unit} — Chapter Test`,
            course: sec ? sec.name : '',
            keywords: `chapter test practice questions timed ${cfg.unit} ${sec ? sec.name : ''}`,
            hash: `#/mock/ch-${cfg.section}-${cfg.unit}`
        });
    };

    App.chapterTestFor = (sectionId, unitId) => App.papers[`ch-${sectionId}-${unitId}`];

    /* Options are shuffled per attempt, so a paper can never be gamed by
       noticing that the correct choice tends to sit in one position. The
       shuffle is a display permutation only — answers, grading and review
       all stay keyed to the original option indices. */
    function shuffledOrder(n) {
        const o = Array.from({ length: n }, (_, i) => i);
        for (let i = n - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [o[i], o[j]] = [o[j], o[i]];
        }
        return o;
    }

    /* ---------- Paper list ---------- */
    App.registerRoute('mocks', function () {
        const papers = Object.values(App.papers);
        const attempts = App.state.attempts || [];
        const full = papers.filter(p => p.kind === 'full');
        const sectional = papers.filter(p => p.kind === 'sectional');
        const chapter = papers.filter(p => p.kind === 'chapter');
        const chapterQs = chapter.reduce((n, p) => n + p.questions.length, 0);

        const card = (p) => {
            const mine = attempts.filter(a => a.paperId === p.id);
            const best = mine.reduce((b, a) => (!b || a.score > b.score ? a : b), null);
            const max = p.questions.length * App.exam.markCorrect;
            return `<div class="card">
                <div class="tag">${p.kind === 'full' ? 'Full length' : 'Sectional'} · ${p.questions.length} Q · ${p.durationMin} min</div>
                <h3>${App.esc(p.title)}</h3>
                <p>${p.blurb}</p>
                <div style="font-size:12.5px;color:var(--text-soft);margin-bottom:12px">
                    Max ${max} marks · ${App.exam.markCorrect} for correct, ${App.exam.markWrong} for wrong
                    ${best ? ` · <b style="color:var(--brand)">Best: ${best.score}</b> (${mine.length} attempt${mine.length > 1 ? 's' : ''})` : ''}
                </div>
                <a class="btn primary" href="#/mock/${p.id}">${mine.length ? 'Retake' : 'Start test'} →</a>
            </div>`;
        };

        App.view().innerHTML = `
            <div class="page-head">
                <h1>Mock Tests</h1>
                <p>Full-length papers under exam conditions: ${App.exam.totalQuestions} questions,
                   ${App.exam.durationMin} minutes, negative marking on, question palette and
                   flag-for-review exactly like the real computer-based test.</p>
            </div>

            <div class="disclaimer">
                <b>About these papers.</b> NIMCET does not release its question papers publicly — only answer keys and
                challenge reports are published. So these are <b>pattern-based papers, not verbatim past papers</b>:
                every question is written to match the topic mix, difficulty spread and question style of the year it
                is modelled on. Anyone selling you "original NIMCET 2024 paper" is selling a reconstruction too.
            </div>

            <h2 style="font-size:20px;margin:26px 0 14px">Full-length papers</h2>
            <div class="grid-cards">${full.map(card).join('') || '<p class="muted">No full papers loaded.</p>'}</div>

            ${sectional.length ? `<h2 style="font-size:20px;margin:32px 0 14px">Sectional drills</h2>
            <div class="grid-cards">${sectional.map(card).join('')}</div>` : ''}

            ${chapter.length ? `<h2 style="font-size:20px;margin:32px 0 10px">Chapter-wise tests</h2>
            <p style="color:var(--text-soft);margin-bottom:14px">${chapter.length} short papers — one for every unit in the
               syllabus, ${chapterQs} questions in total. Use these to isolate a single weak chapter instead of
               re-taking a full paper to find it.</p>
            <div class="btn-row"><a class="btn primary" href="#/chapters">Browse all chapter tests →</a></div>` : ''}

            ${attempts.length ? `<div class="btn-row"><a class="btn" href="#/results">📊 My results &amp; analysis (${attempts.length})</a></div>` : ''}`;
    });

    /* ---------- Chapter-wise test index ---------- */
    App.registerRoute('chapters', function () {
        const papers = Object.values(App.papers).filter(p => p.kind === 'chapter');
        const attempts = App.state.attempts || [];

        if (!papers.length) { App.loading('Loading chapter tests…'); setTimeout(App.router, 120); return; }

        const totalQs = papers.reduce((n, p) => n + p.questions.length, 0);
        const taken = papers.filter(p => attempts.some(a => a.paperId === p.id)).length;

        const row = (p) => {
            const mine = attempts.filter(a => a.paperId === p.id);
            const best = mine.reduce((b, a) => (!b || a.score > b.score ? a : b), null);
            const max = p.questions.length * App.exam.markCorrect;
            const pct = best ? Math.round(best.score / max * 100) : 0;
            return `<div class="card">
                <div class="tag">${p.questions.length} Q · ${p.durationMin} min · max ${max} marks</div>
                <h3>${App.esc(p.unitName)}</h3>
                <p>${p.blurb}</p>
                ${best ? `<div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
                        <div class="pbar"><span style="width:${Math.max(0, pct)}%"></span></div>
                        <span class="pct">${best.score}/${max}</span>
                    </div>
                    <div style="font-size:12.5px;color:var(--text-soft);margin-bottom:12px">
                        ${mine.length} attempt${mine.length > 1 ? 's' : ''} · best ${best.correct} correct, ${best.wrong} wrong
                    </div>`
                    : `<div style="font-size:12.5px;color:var(--text-soft);margin-bottom:12px">Not attempted yet</div>`}
                <a class="btn primary" href="#/mock/${p.id}">${mine.length ? 'Retake' : 'Start'} →</a>
            </div>`;
        };

        App.view().innerHTML = `
            <div class="page-head">
                <h1>Chapter-wise Tests</h1>
                <p>One short timed paper for every unit in the NIMCET syllabus — ${papers.length} chapters and
                   ${totalQs} questions in all. Same rules as the real exam
                   (+${App.exam.markCorrect} / ${App.exam.markWrong}), so a chapter test is a rehearsal rather than
                   a casual quiz.</p>
            </div>

            <div class="stat-grid">
                <div class="stat"><div class="stat-num">${papers.length}</div><div class="stat-lbl">Chapter tests</div></div>
                <div class="stat"><div class="stat-num">${totalQs}</div><div class="stat-lbl">Questions</div></div>
                <div class="stat"><div class="stat-num">${taken}</div><div class="stat-lbl">Chapters attempted</div></div>
                <div class="stat"><div class="stat-num">${papers.length - taken}</div><div class="stat-lbl">Still untouched</div></div>
            </div>

            <div class="disclaimer">
                <b>How to use these.</b> A full-length paper tells you <i>that</i> you are weak; a chapter test tells you
                <i>where</i>. Take the chapter test straight after studying a unit, then again a week later — the gap
                between the two scores is the only honest measure of retention. Questions are original and
                pattern-based, matching the style and difficulty NIMCET sets for each unit.
            </div>

            ${App.syllabus.map(sec => {
                const mine = papers.filter(p => p.section === sec.id);
                if (!mine.length) return '';
                const qs = mine.reduce((n, p) => n + p.questions.length, 0);
                return `<h2 style="font-size:20px;margin:30px 0 6px;color:${sec.color}">${sec.icon} ${sec.name}</h2>
                    <p style="color:var(--text-soft);margin-bottom:14px">${mine.length} chapters · ${qs} questions ·
                       ${sec.q} of the ${App.exam.totalQuestions} questions in the real paper come from this section.</p>
                    <div class="grid-cards">${mine.map(row).join('')}</div>`;
            }).join('')}

            <div class="btn-row" style="margin-top:30px">
                <a class="btn" href="#/mocks">← Mock tests</a>
                ${attempts.length ? `<a class="btn" href="#/results">📊 My results</a>` : ''}
            </div>`;
    });

    /* ---------- Test runner ---------- */
    App.registerRoute('mock', function (paperId) {
        const paper = App.papers[paperId];
        if (!paper) {
            if (!Object.keys(App.papers).length) { App.loading('Loading paper…'); setTimeout(App.router, 120); return; }
            App.view().innerHTML = `<div class="empty"><div class="big">📄</div><h2>Paper not found</h2>
                <p><a class="btn" href="#/mocks">Back to mock tests →</a></p></div>`;
            return;
        }
        if (!App._test || App._test.paperId !== paperId || App._test.finished) startScreen(paper);
        else renderQuestion();
    });

    function startScreen(paper) {
        const max = paper.questions.length * App.exam.markCorrect;
        App.view().innerHTML = `
            <div class="page-head"><h1>${App.esc(paper.title)}</h1><p>${paper.blurb}</p></div>
            <div class="card">
                <h3>Before you start</h3>
                ${U.table(['Rule', 'Value'], [
                    ['Questions', paper.questions.length],
                    ['Time limit', `${paper.durationMin} minutes`],
                    ['Correct answer', `+${App.exam.markCorrect} marks`],
                    ['Wrong answer', `${App.exam.markWrong} marks`],
                    ['Unattempted', '0 marks'],
                    ['Maximum score', `${max} marks`],
                    ['Minimum possible', `${paper.questions.length * App.exam.markWrong} marks`]
                ])}
                <p>The timer starts the moment you begin and does not pause. When it reaches zero the paper is
                   submitted automatically with whatever you have marked.</p>
                <div class="btn-row">
                    <button class="btn primary" id="startBtn">▶ Start the test</button>
                    <a class="btn" href="#/mocks">← Back</a>
                </div>
            </div>`;
        App.el('startBtn').addEventListener('click', () => {
            App._test = {
                paperId: paper.id,
                answers: new Array(paper.questions.length).fill(null),
                flags: new Array(paper.questions.length).fill(false),
                order: paper.questions.map(q => shuffledOrder(q.a.length)),
                cur: 0,
                endsAt: Date.now() + paper.durationMin * 60000,
                finished: false
            };
            renderQuestion();
        });
    }

    function renderQuestion() {
        const t = App._test;
        const paper = App.papers[t.paperId];
        const i = t.cur;
        const q = paper.questions[i];
        const sec = App.sectionById(q.section);

        App.view().innerHTML = `
            <div class="mock-shell">
                <div class="mock-main">
                    <div class="mock-q">
                        <div class="qmeta">
                            <span class="qnum">Question ${i + 1} of ${paper.questions.length}</span>
                            <span class="qsec" style="color:${sec ? sec.color : 'inherit'}">${sec ? sec.name : ''}</span>
                            ${q.topic ? `<span>${App.esc(q.topic)}</span>` : ''}
                            <span>+${App.exam.markCorrect} / ${App.exam.markWrong}</span>
                        </div>
                        <p class="qtext">${q.q}</p>
                        <div class="opts">
                            ${t.order[i].map((orig, slot) => `
                                <button class="mock-opt${t.answers[i] === orig ? ' sel' : ''}" data-i="${orig}">
                                    <span class="ol">${LETTERS[slot]}</span><span>${q.a[orig]}</span>
                                </button>`).join('')}
                        </div>
                        <div class="mock-nav">
                            <button class="btn" id="prevBtn" ${i === 0 ? 'disabled' : ''}>← Previous</button>
                            <button class="btn" id="clearBtn" ${t.answers[i] === null ? 'disabled' : ''}>Clear</button>
                            <button class="btn" id="flagBtn">${t.flags[i] ? '⚑ Unflag' : '⚐ Flag for review'}</button>
                            <span class="spacer"></span>
                            <button class="btn primary" id="nextBtn">${i === paper.questions.length - 1 ? 'Go to summary' : 'Next →'}</button>
                        </div>
                    </div>
                </div>
                <div class="mock-side">
                    <div class="mock-timer" id="timerBox">
                        <div class="t" id="timerVal">--:--</div>
                        <div class="lbl">time remaining</div>
                    </div>
                    <div class="palette">
                        <h4>Question palette</h4>
                        <div class="pal-grid" id="palette">
                            ${paper.questions.map((_, n) => {
                                const cls = [t.answers[n] !== null ? 'ans' : '', t.flags[n] ? 'flag' : '', n === i ? 'cur' : ''].filter(Boolean).join(' ');
                                return `<button class="pal-btn ${cls}" data-n="${n}">${n + 1}</button>`;
                            }).join('')}
                        </div>
                        <div class="pal-legend">
                            <span><i style="background:var(--ok)"></i>Answered</span>
                            <span><i style="background:var(--warn)"></i>Flagged</span>
                            <span><i style="background:var(--bg-elev);border:1px solid var(--border)"></i>Not visited</span>
                        </div>
                        <button class="btn danger" id="submitBtn" style="width:100%;margin-top:14px;justify-content:center">Submit test</button>
                    </div>
                </div>
            </div>`;

        App.view().querySelectorAll('.mock-opt').forEach(b =>
            b.addEventListener('click', () => {
                t.answers[i] = parseInt(b.dataset.i, 10);
                if (i < paper.questions.length - 1) { t.cur++; renderQuestion(); }
                else renderQuestion();
            }));

        App.el('prevBtn').addEventListener('click', () => { if (t.cur > 0) { t.cur--; renderQuestion(); } });
        App.el('nextBtn').addEventListener('click', () => {
            if (t.cur < paper.questions.length - 1) { t.cur++; renderQuestion(); }
            else summaryScreen();
        });
        App.el('clearBtn').addEventListener('click', () => { t.answers[i] = null; renderQuestion(); });
        App.el('flagBtn').addEventListener('click', () => { t.flags[i] = !t.flags[i]; renderQuestion(); });
        App.el('palette').querySelectorAll('.pal-btn').forEach(b =>
            b.addEventListener('click', () => { t.cur = parseInt(b.dataset.n, 10); renderQuestion(); }));
        App.el('submitBtn').addEventListener('click', () => summaryScreen());

        startTimer();
    }

    function startTimer() {
        clearInterval(App._timerId);
        const tick = () => {
            const t = App._test;
            if (!t || t.finished) { clearInterval(App._timerId); return; }
            const left = (t.endsAt - Date.now()) / 1000;
            const box = App.el('timerBox'), val = App.el('timerVal');
            if (!val) { clearInterval(App._timerId); return; }
            val.textContent = App.fmtClock(left);
            box.classList.toggle('warn', left <= 600 && left > 120);
            box.classList.toggle('crit', left <= 120);
            if (left <= 0) { clearInterval(App._timerId); finish(true); }
        };
        tick();
        App._timerId = setInterval(tick, 1000);
    }

    function summaryScreen() {
        const t = App._test;
        const paper = App.papers[t.paperId];
        const answered = t.answers.filter(a => a !== null).length;
        const flagged = t.flags.filter(Boolean).length;
        const left = Math.max(0, (t.endsAt - Date.now()) / 1000);

        App.view().innerHTML = `
            <div class="page-head"><h1>Submit ${App.esc(paper.title)}?</h1>
                <p>Review your coverage before you finalise. Unattempted questions score zero — a wrong
                   answer costs ${Math.abs(App.exam.markWrong)} marks, so only guess where you can eliminate options.</p></div>
            <div class="stat-grid">
                <div class="stat"><div class="stat-num">${answered}</div><div class="stat-lbl">Answered</div></div>
                <div class="stat"><div class="stat-num">${paper.questions.length - answered}</div><div class="stat-lbl">Unattempted</div></div>
                <div class="stat"><div class="stat-num">${flagged}</div><div class="stat-lbl">Flagged</div></div>
                <div class="stat"><div class="stat-num">${App.fmtClock(left)}</div><div class="stat-lbl">Time left</div></div>
            </div>
            <div class="btn-row">
                <button class="btn" id="backBtn">← Keep working</button>
                <button class="btn danger" id="finishBtn">Submit and see my score</button>
            </div>`;

        App.el('backBtn').addEventListener('click', renderQuestion);
        App.el('finishBtn').addEventListener('click', () => finish(false));
        startTimer();
    }

    function finish(auto) {
        clearInterval(App._timerId);
        const t = App._test;
        if (!t || t.finished) return;
        const paper = App.papers[t.paperId];
        t.finished = true;

        let correct = 0, wrong = 0, skipped = 0;
        const bySection = {};
        paper.questions.forEach((q, i) => {
            const s = bySection[q.section] || (bySection[q.section] = { correct: 0, wrong: 0, skipped: 0, total: 0 });
            s.total++;
            if (t.answers[i] === null) { skipped++; s.skipped++; }
            else if (t.answers[i] === q.c) { correct++; s.correct++; }
            else { wrong++; s.wrong++; }
        });

        const score = correct * App.exam.markCorrect + wrong * App.exam.markWrong;
        const attempt = {
            paperId: paper.id, paperTitle: paper.title, when: Date.now(),
            score, maxScore: paper.questions.length * App.exam.markCorrect,
            correct, wrong, skipped, bySection,
            answers: t.answers.slice(),
            order: t.order.map(o => o.slice()),
            timeTakenSec: Math.round(paper.durationMin * 60 - Math.max(0, (t.endsAt - Date.now()) / 1000)),
            auto: !!auto
        };
        App.state.attempts = App.state.attempts || [];
        App.state.attempts.push(attempt);
        App.save();
        App._lastAttempt = attempt;
        location.hash = '#/results';
        if (auto) App.toast('Time up — paper submitted automatically.');
    }

    /* ---------- Results & analysis ---------- */
    App.registerRoute('results', function () {
        const attempts = (App.state.attempts || []).slice().reverse();
        if (!attempts.length) {
            App.view().innerHTML = `<div class="empty"><div class="big">📊</div><h2>No attempts yet</h2>
                <p>Take a mock test and your score, section-wise analysis and full solutions appear here.</p>
                <p><a class="btn primary" href="#/mocks">Go to mock tests →</a></p></div>`;
            return;
        }
        const a = App._lastAttempt || attempts[0];
        const paper = App.papers[a.paperId];
        const pct = Math.round(a.score / a.maxScore * 100);
        const accuracy = (a.correct + a.wrong) ? Math.round(a.correct / (a.correct + a.wrong) * 100) : 0;

        App.view().innerHTML = `
            <div class="res-hero">
                <div style="font-size:12px;text-transform:uppercase;letter-spacing:1.5px;color:#a5b4fc;font-weight:700">Result</div>
                <h1>${App.esc(a.paperTitle)}</h1>
                <div class="res-score">${a.score} <small>/ ${a.maxScore} &nbsp;(${pct}%)</small></div>
                <div class="res-grid">
                    <div><b style="color:#12b76a">${a.correct}</b><span>Correct</span></div>
                    <div><b style="color:#ff6b63">${a.wrong}</b><span>Wrong</span></div>
                    <div><b>${a.skipped}</b><span>Skipped</span></div>
                    <div><b>${accuracy}%</b><span>Accuracy</span></div>
                    <div><b>${App.fmtClock(a.timeTakenSec)}</b><span>Time taken</span></div>
                </div>
            </div>

            <h2 style="font-size:20px;margin:26px 0 12px">Section-wise breakdown</h2>
            <table class="wt-table">
                <thead><tr><th>Section</th><th class="num">Attempted</th><th class="num">Correct</th><th class="num">Wrong</th><th class="num">Accuracy</th><th class="num">Marks</th><th style="width:20%">Score</th></tr></thead>
                <tbody>
                ${App.syllabus.filter(s => a.bySection[s.id]).map(s => {
                    const b = a.bySection[s.id];
                    const att = b.correct + b.wrong;
                    const acc = att ? Math.round(b.correct / att * 100) : 0;
                    const marks = b.correct * App.exam.markCorrect + b.wrong * App.exam.markWrong;
                    const maxM = b.total * App.exam.markCorrect;
                    return `<tr>
                        <td><b>${s.icon} ${s.name}</b></td>
                        <td class="num">${att} / ${b.total}</td>
                        <td class="num" style="color:var(--ok)">${b.correct}</td>
                        <td class="num" style="color:var(--bad)">${b.wrong}</td>
                        <td class="num">${acc}%</td>
                        <td class="num wt-q">${marks} / ${maxM}</td>
                        <td><div class="wt-bar"><div class="wt-fill ${s.colorClass}" style="width:${Math.max(0, marks / maxM * 100)}%"></div></div></td>
                    </tr>`;
                }).join('')}
                </tbody>
            </table>

            ${verdict(a, accuracy, pct)}

            <h2 style="font-size:20px;margin:30px 0 12px">Question review</h2>
            <div class="filter-bar">
                <button class="filter-pill active" data-f="all">All (${paper ? paper.questions.length : 0})</button>
                <button class="filter-pill" data-f="wrong">Wrong (${a.wrong})</button>
                <button class="filter-pill" data-f="skipped">Skipped (${a.skipped})</button>
                <button class="filter-pill" data-f="correct">Correct (${a.correct})</button>
            </div>
            <div id="reviewList"></div>

            <h2 style="font-size:20px;margin:30px 0 12px">All attempts</h2>
            ${U.table(['Paper', 'Score', 'Correct', 'Wrong', 'Skipped', 'When'],
                attempts.map(x => [App.esc(x.paperTitle), `<b>${x.score}</b> / ${x.maxScore}`, x.correct, x.wrong, x.skipped, App.fmtDate(x.when)]))}

            <div class="btn-row"><a class="btn primary" href="#/mocks">Take another test →</a></div>`;

        if (paper) {
            let filter = 'all';
            const draw = () => {
                App.el('reviewList').innerHTML = paper.questions.map((q, i) => {
                    const picked = a.answers[i];
                    const status = picked === null ? 'skipped' : (picked === q.c ? 'correct' : 'wrong');
                    if (filter !== 'all' && filter !== status) return '';
                    const sec = App.sectionById(q.section);
                    return `<div class="mock-q" style="margin-bottom:14px">
                        <div class="qmeta">
                            <span class="qnum">Q${i + 1}</span>
                            <span class="qsec" style="color:${sec ? sec.color : ''}">${sec ? sec.short : ''}</span>
                            ${q.topic ? `<span>${App.esc(q.topic)}</span>` : ''}
                            <span style="color:${status === 'correct' ? 'var(--ok)' : status === 'wrong' ? 'var(--bad)' : 'var(--text-soft)'};font-weight:700;text-transform:uppercase">${status}</span>
                        </div>
                        <p class="qtext">${q.q}</p>
                        <div class="opts">
                            ${(a.order?.[i] || q.a.map((_, k) => k)).map((orig, slot) => {
                                const cls = orig === q.c ? 'ok' : (orig === picked ? 'bad' : '');
                                return `<div class="mock-opt ${cls}" style="cursor:default"><span class="ol">${LETTERS[slot]}</span><span>${q.a[orig]}</span></div>`;
                            }).join('')}
                        </div>
                        ${q.why ? `<div class="q-why"><b>Solution:</b> ${q.why}</div>` : ''}
                    </div>`;
                }).join('') || '<p class="muted">Nothing in this category.</p>';
            };
            draw();
            App.view().querySelectorAll('.filter-pill').forEach(p =>
                p.addEventListener('click', () => {
                    App.view().querySelectorAll('.filter-pill').forEach(x => x.classList.remove('active'));
                    p.classList.add('active');
                    filter = p.dataset.f;
                    draw();
                }));
        }
    });

    /* Turn the raw numbers into the one or two things worth acting on. */
    function verdict(a, accuracy, pct) {
        const notes = [];
        if (accuracy < 70 && (a.correct + a.wrong) > 10) {
            const lost = Math.abs(a.wrong * App.exam.markWrong);
            notes.push(`Your accuracy is <b>${accuracy}%</b> and wrong answers cost you <b>${lost} marks</b>.
                        At ${App.exam.markWrong} per error, attempting fewer but surer questions would have scored higher.
                        Accuracy is your bottleneck, not speed.`);
        }
        if (a.skipped > a.maxScore / App.exam.markCorrect * 0.3) {
            notes.push(`You left <b>${a.skipped}</b> questions untouched — that is
                        <b>${a.skipped * App.exam.markCorrect} marks</b> you never competed for.
                        Work on sectional speed drills, and bank English and Computer Awareness early.`);
        }
        const weakest = App.syllabus
            .filter(s => a.bySection[s.id] && a.bySection[s.id].total >= 5)
            .map(s => {
                const b = a.bySection[s.id];
                const m = b.correct * App.exam.markCorrect + b.wrong * App.exam.markWrong;
                return { s, ratio: m / (b.total * App.exam.markCorrect) };
            })
            .sort((x, y) => x.ratio - y.ratio)[0];
        if (weakest) {
            notes.push(`Weakest section: <b>${weakest.s.name}</b> at ${Math.round(weakest.ratio * 100)}% of the marks available there.
                        Start your next study block at <a href="#/course/${weakest.s.course}">${weakest.s.name}</a>.`);
        }
        const kind = pct >= 70 ? 'tip' : pct >= 40 ? 'info' : 'trap';
        const head = pct >= 70 ? '🎯 Strong attempt' : pct >= 40 ? '📈 Solid base, clear gaps' : '📚 Early days — this is diagnostic, not predictive';
        return U.callout(head, notes.join('<br><br>') || 'Clean attempt across the board. Increase difficulty and reduce time per question next.', kind);
    }
})();
