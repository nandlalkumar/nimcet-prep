/* ===========================================================
   NIMCET Prep 2027 — Dashboard, weightage, syllabus tracker,
   study planner, exam info and settings pages.
   =========================================================== */
(function () {
    const App = window.NIMCET;
    const U = App.UI;

    const ESTIMATE_NOTE = `NIMCET publishes section totals (50 / 40 / 20 / 10) but <b>not</b> chapter-wise
        weightage. Per-chapter counts below are a typical distribution inferred from recent papers —
        use them to prioritise, not as a guarantee.`;

    /* ================= Dashboard ================= */
    App.registerRoute('dashboard', function () {
        const prog = App.overallProgress();
        const days = App.daysUntil(App.exam.targetDate);
        const attempts = App.state.attempts || [];
        const last = attempts[attempts.length - 1];
        const best = attempts.reduce((b, a) => (!b || a.score > b.score ? a : b), null);

        App.view().innerHTML = `
            <div class="page-head">
                <h1>NIMCET ${App.exam.year} Command Centre</h1>
                <p>Everything you need for the NIT MCA Common Entrance Test in one place — the complete
                   syllabus with marks weightage, four study courses, topic-wise practice and full-length
                   timed mock tests under real exam rules.</p>
            </div>

            <div class="stat-grid">
                <div class="stat"><div class="stat-num">${days > 0 ? days : '—'}</div><div class="stat-lbl">Days to exam*</div></div>
                <div class="stat"><div class="stat-num">${prog.pct}%</div><div class="stat-lbl">Syllabus covered</div></div>
                <div class="stat"><div class="stat-num">${prog.done}<span style="font-size:16px;color:var(--text-soft)">/${prog.total}</span></div><div class="stat-lbl">Topics ticked</div></div>
                <div class="stat"><div class="stat-num">${attempts.length}</div><div class="stat-lbl">Mocks attempted</div></div>
                <div class="stat"><div class="stat-num">${best ? best.score : '—'}</div><div class="stat-lbl">Best mock score</div></div>
            </div>

            <div class="disclaimer">
                <b>Before you rely on any date here:</b> NIMCET ${App.exam.year} has not been notified yet.
                The countdown uses an estimated exam date of <b>${App.fmtDate(App.exam.targetDate)}</b>, based on the
                usual calendar (registration ~Feb–Mar, exam ~late May–June). Update it on the
                <a href="#/settings">Settings</a> page the moment the official brochure is out at
                <code>nimcet.admissions.nic.in</code>.
            </div>

            <h2 style="margin:28px 0 14px;font-size:20px">Where the marks are</h2>
            <div class="grid-cards">
                ${App.syllabus.map(sec => {
                    const p = App.sectionProgress(sec);
                    return `<div class="card">
                        <div class="tag" style="color:${sec.color}">${sec.icon} ${sec.q} questions · ${sec.q * App.exam.markCorrect} marks</div>
                        <h3>${sec.name}</h3>
                        <p>${sec.blurb}</p>
                        <div class="wt-bar" style="margin-bottom:10px"><div class="wt-fill ${sec.colorClass}" style="width:${sec.q / App.exam.totalQuestions * 100}%"></div></div>
                        <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
                            <div class="pbar"><span style="width:${p.pct}%"></span></div>
                            <span class="pct">${p.pct}%</span>
                        </div>
                        <a class="more" href="#/course/${sec.course}">Study this section →</a>
                    </div>`;
                }).join('')}
            </div>

            <h2 style="margin:32px 0 14px;font-size:20px">Start here</h2>
            <div class="grid-cards">
                <div class="card"><div class="tag">Step 1</div><h3>Understand the paper</h3>
                    <p>120 questions in 120 minutes, ${App.exam.markCorrect} marks for a correct answer and ${App.exam.markWrong} for a wrong one. Know the rules before you study.</p>
                    <a class="more" href="#/exam">Exam pattern &amp; eligibility →</a></div>
                <div class="card"><div class="tag">Step 2</div><h3>See what each chapter is worth</h3>
                    <p>Chapter-by-chapter question counts and priority ratings so your hours go where the marks are.</p>
                    <a class="more" href="#/weightage">Marks weightage →</a></div>
                <div class="card"><div class="tag">Step 3</div><h3>Get a dated study plan</h3>
                    <p>A week-by-week schedule built backwards from the exam date and your available study hours.</p>
                    <a class="more" href="#/planner">Build my plan →</a></div>
                <div class="card"><div class="tag">Step 4</div><h3>Test under exam conditions</h3>
                    <p>Full-length timed papers with negative marking, question palette and section-wise analysis.</p>
                    <a class="more" href="#/mocks">Go to mock tests →</a></div>
            </div>

            ${last ? `<h2 style="margin:32px 0 14px;font-size:20px">Last attempt</h2>
            <div class="card">
                <h3>${App.esc(last.paperTitle)}</h3>
                <p>Scored <b>${last.score}</b> / ${last.maxScore} — ${last.correct} correct, ${last.wrong} wrong,
                   ${last.skipped} unattempted · ${App.fmtDate(last.when)}</p>
                <a class="more" href="#/results">See all results &amp; analysis →</a>
            </div>` : ''}`;
    });

    /* ================= Weightage ================= */
    App.registerRoute('weightage', function () {
        const maxQ = Math.max(...App.allUnits().map(u => u.q));
        App.view().innerHTML = `
            <div class="page-head">
                <h1>Marks Weightage &amp; Priority</h1>
                <p>What every chapter is actually worth in the NIMCET paper, ranked so you can spend your
                   hours where they convert into marks.</p>
            </div>

            <div class="disclaimer">${ESTIMATE_NOTE}</div>

            <h2 style="font-size:20px;margin:24px 0 10px">Section split (official)</h2>
            <table class="wt-table">
                <thead><tr><th>Section</th><th class="num">Questions</th><th class="num">Marks</th><th class="num">Share</th><th style="width:34%">Weight</th></tr></thead>
                <tbody>
                ${App.syllabus.map(s => `<tr>
                    <td><b>${s.icon} ${s.name}</b></td>
                    <td class="num wt-q">${s.q}</td>
                    <td class="num">${s.q * App.exam.markCorrect}</td>
                    <td class="num">${Math.round(s.q / App.exam.totalQuestions * 100)}%</td>
                    <td><div class="wt-bar"><div class="wt-fill ${s.colorClass}" style="width:${s.q / 50 * 100}%"></div></div></td>
                </tr>`).join('')}
                <tr style="font-weight:700"><td>Total</td><td class="num">${App.exam.totalQuestions}</td>
                    <td class="num">${App.exam.totalMarks}</td><td class="num">100%</td><td></td></tr>
                </tbody>
            </table>

            ${U.callout('The one number that decides your rank',
                `Mathematics and Reasoning together are <b>90 of 120 questions — ${90 * App.exam.markCorrect} of ${App.exam.totalMarks} marks (75%)</b>.
                 Computer Awareness and English are only 30 questions, but they are the <i>cheapest</i> marks in the paper:
                 a bounded syllabus you can genuinely finish. The winning strategy is to secure those 30 completely,
                 then fight for Maths and Reasoning.`)}

            ${App.syllabus.map(sec => `
                <h2 style="font-size:20px;margin:32px 0 6px">${sec.icon} ${sec.name}
                    <span class="muted" style="font-size:14px;font-weight:400"> — ${sec.q} questions, ${sec.q * App.exam.markCorrect} marks</span></h2>
                <table class="wt-table">
                    <thead><tr><th>Chapter</th><th class="num">Est. Q</th><th class="num">Est. marks</th><th>Priority</th><th style="width:24%">Weight</th><th>Why it matters</th></tr></thead>
                    <tbody>
                    ${sec.units.slice().sort((a, b) => b.q - a.q).map(u => `<tr>
                        <td><b>${u.name}</b></td>
                        <td class="num wt-q">${u.q}</td>
                        <td class="num">${App.unitMarks(u)}</td>
                        <td><span class="prio ${u.priority}">${u.priority}</span></td>
                        <td><div class="wt-bar"><div class="wt-fill ${sec.colorClass}" style="width:${u.q / maxQ * 100}%"></div></div></td>
                        <td style="font-size:13px;color:var(--text-soft)">${u.note}</td>
                    </tr>`).join('')}
                    </tbody>
                </table>`).join('')}

            <h2 style="font-size:20px;margin:34px 0 10px">Recommended attempt order in the exam hall</h2>
            <p>Time, not knowledge, is what most candidates run out of. Attempt in increasing order of
               time-per-mark so the cheap marks are banked before the clock becomes a problem.</p>
            ${U.table(
                ['Order', 'Section', 'Target time', 'Target attempts', 'Reasoning'],
                [
                    ['1', 'General English (10 Q)', '6–8 min', '10 / 10', 'Fastest section in the paper. Almost no calculation.'],
                    ['2', 'Computer Awareness (20 Q)', '12–15 min', '18–20', 'Mostly recall plus short conversions. Bounded syllabus.'],
                    ['3', 'Mathematics (50 Q)', '55–60 min', '38–44', 'Highest volume. Do the formula-driven chapters first, leave long calculus for the end.'],
                    ['4', 'Reasoning (40 Q)', '38–45 min', '30–36', 'Puzzle sets can eat 10 minutes — attempt them last so they cannot sink the rest.']
                ])}

            ${U.callout('Negative marking maths you should internalise',
                `Each wrong answer costs <b>${Math.abs(App.exam.markWrong)}</b> marks while a right one earns <b>${App.exam.markCorrect}</b>.
                 So a blind guess among 4 options has expected value <b>(1/4)(${App.exam.markCorrect}) + (3/4)(${App.exam.markWrong}) = +0.75</b> marks — marginally positive.
                 But eliminate even one option and the expected value jumps to <b>+2</b>. The rule that follows:
                 <b>never guess blindly on a question you have not read properly, always guess once you can eliminate two options.</b>`, 'exam')}

            <div class="btn-row">
                <a class="btn primary" href="#/planner">Turn this into a study plan →</a>
                <a class="btn" href="#/syllabus">Track my syllabus</a>
            </div>`;
    });

    /* ================= Syllabus tracker ================= */
    App.registerRoute('syllabus', function () {
        render();

        /* A unit is only worth testing once it has been studied, but the link is
           always shown so the tracker doubles as the entry point to practice. */
        function chapterTestLink(secId, unitId) {
            const p = App.chapterTestFor && App.chapterTestFor(secId, unitId);
            if (!p) return '';
            const mine = (App.state.attempts || []).filter(a => a.paperId === p.id);
            const best = mine.reduce((b, a) => (!b || a.score > b.score ? a : b), null);
            return `<div class="btn-row" style="margin:12px 0 4px">
                <a class="btn" href="#/mock/${p.id}">🎯 Chapter test — ${p.questions.length} Q, ${p.durationMin} min</a>
                ${best ? `<span class="chip ok">Best ${best.score} / ${best.maxScore}</span>` : ''}
            </div>`;
        }

        function render() {
            const overall = App.overallProgress();
            App.view().innerHTML = `
                <div class="page-head">
                    <h1>Syllabus Tracker</h1>
                    <p>The complete official NIMCET syllabus, broken into ${overall.total} tickable topics.
                       Progress is saved in this browser.</p>
                    <div class="meta">
                        <span class="chip">${overall.done} / ${overall.total} topics done</span>
                        <span class="chip ${overall.pct >= 60 ? 'ok' : ''}">${overall.pct}% complete</span>
                        <span class="chip">~${App.totalStudyHours()} h of study mapped</span>
                    </div>
                </div>
                <div class="filter-bar">
                    <button class="btn" id="expandAll">Expand all</button>
                    <button class="btn" id="collapseAll">Collapse all</button>
                </div>
                ${App.syllabus.map(sec => {
                    const sp = App.sectionProgress(sec);
                    return `
                    <h2 style="font-size:19px;margin:28px 0 12px;display:flex;align-items:center;gap:12px;flex-wrap:wrap">
                        <span>${sec.icon} ${sec.name}</span>
                        <span class="muted" style="font-size:13px;font-weight:400">${sec.q} Q · ${sec.q * App.exam.markCorrect} marks</span>
                        <span class="pbar"><span style="width:${sp.pct}%"></span></span>
                        <span class="pct">${sp.pct}%</span>
                    </h2>
                    ${sec.units.map(u => {
                        const p = App.unitProgress(sec.id, u);
                        return `
                        <div class="sy-unit${p.done > 0 && p.done < p.total ? ' open' : ''}" data-unit="${sec.id}.${u.id}">
                            <div class="sy-head">
                                <span class="caret">▶</span>
                                <h3>${u.name}</h3>
                                <span class="prio ${u.priority}">${u.priority}</span>
                                <span class="muted" style="font-size:12.5px;white-space:nowrap">~${u.q} Q · ${u.hours} h</span>
                                <span class="pbar"><span style="width:${p.pct}%"></span></span>
                                <span class="pct">${p.done}/${p.total}</span>
                            </div>
                            <div class="sy-body">
                                <p class="muted" style="font-size:13px;margin:4px 0 10px">${u.note}</p>
                                ${u.topics.map((t, i) => {
                                    const key = App.topicKey(sec.id, u.id, i);
                                    const done = App.isDone(key);
                                    return `<div class="sy-topic${done ? ' done' : ''}">
                                        <input type="checkbox" id="t_${key}" data-key="${key}" ${done ? 'checked' : ''}>
                                        <label for="t_${key}">${t}</label>
                                    </div>`;
                                }).join('')}
                                ${chapterTestLink(sec.id, u.id)}
                            </div>
                        </div>`;
                    }).join('')}`;
                }).join('')}`;

            App.view().querySelectorAll('.sy-head').forEach(h =>
                h.addEventListener('click', () => h.parentElement.classList.toggle('open')));

            App.view().querySelectorAll('.sy-topic input').forEach(cb =>
                cb.addEventListener('change', () => {
                    App.setDone(cb.dataset.key, cb.checked);
                    cb.closest('.sy-topic').classList.toggle('done', cb.checked);
                    refreshBars();
                }));

            App.el('expandAll')?.addEventListener('click', () =>
                App.view().querySelectorAll('.sy-unit').forEach(u => u.classList.add('open')));
            App.el('collapseAll')?.addEventListener('click', () =>
                App.view().querySelectorAll('.sy-unit').forEach(u => u.classList.remove('open')));
        }

        /* Update counters in place so open/closed state survives a tick. */
        function refreshBars() {
            App.view().querySelectorAll('.sy-unit').forEach(el => {
                const [secId, unitId] = el.dataset.unit.split('.');
                const sec = App.sectionById(secId);
                const unit = sec.units.find(u => u.id === unitId);
                const p = App.unitProgress(secId, unit);
                el.querySelector('.sy-head .pbar span').style.width = p.pct + '%';
                el.querySelector('.sy-head .pct').textContent = `${p.done}/${p.total}`;
            });
            App.syllabus.forEach((sec, i) => {
                const sp = App.sectionProgress(sec);
                const h2 = App.view().querySelectorAll('h2')[i];
                if (!h2) return;
                h2.querySelector('.pbar span').style.width = sp.pct + '%';
                h2.querySelector('.pct').textContent = sp.pct + '%';
            });
            const o = App.overallProgress();
            const chips = App.view().querySelectorAll('.page-head .chip');
            if (chips[0]) chips[0].textContent = `${o.done} / ${o.total} topics done`;
            if (chips[1]) chips[1].textContent = `${o.pct}% complete`;
        }
    });

    /* ================= Study planner ================= */
    App.registerRoute('planner', function () {
        const s = App.state.settings;
        if (!s.hoursPerDay) { s.hoursPerDay = 4; App.save(); }
        render();

        function render() {
            const hpd = App.state.settings.hoursPerDay;
            const plan = buildPlan(hpd);
            App.view().innerHTML = `
                <div class="page-head">
                    <h1>Study Planner</h1>
                    <p>A week-by-week schedule built backwards from the exam date, ordered by chapter priority
                       and balanced across sections so no section goes cold.</p>
                </div>

                <div class="card" style="margin-bottom:22px">
                    <div style="display:flex;gap:24px;align-items:center;flex-wrap:wrap">
                        <label style="font-size:14px;font-weight:600">
                            Study hours per day:
                            <input type="range" id="hpd" min="1" max="12" step="0.5" value="${hpd}"
                                   style="vertical-align:middle;width:200px;accent-color:var(--brand)">
                            <b id="hpdVal" style="color:var(--brand)">${hpd} h</b>
                        </label>
                        <span class="chip">Target date: ${App.fmtDate(App.exam.targetDate)}${App.exam.estimated ? ' (estimated)' : ''}</span>
                        <span class="chip">${plan.weeks} weeks available</span>
                        <span class="chip ${plan.feasible ? 'ok' : 'hot'}">
                            ${plan.totalHours} h of syllabus vs ${plan.learnCapacity} h of study time
                        </span>
                    </div>
                </div>

                ${plan.feasible
                    ? U.callout('Your plan fits', `At ${hpd} h/day you have <b>${plan.learnCapacity} h</b> for first-pass learning
                        against <b>${plan.totalHours} h</b> of syllabus — with ${plan.mockWeeks} weeks of full-length mocks and
                        ${plan.revWeeks} weeks of final revision reserved on top.`, 'tip')
                    : U.callout('Your plan does not fit yet', `You need about <b>${plan.totalHours} h</b> for a first pass but only have
                        <b>${plan.learnCapacity} h</b> before the mock phase. Raise your daily hours to about
                        <b>${plan.neededHpd} h/day</b>, or accept lighter coverage on the <i>low</i> priority chapters.`, 'trap')}

                ${plan.phases.map(ph => `
                    <h2 style="font-size:19px;margin:30px 0 12px">${ph.icon} Phase ${ph.n}: ${ph.name}
                        <span class="muted" style="font-size:13px;font-weight:400"> — ${ph.weeks.length} weeks</span></h2>
                    <p class="muted" style="font-size:14px;margin:-4px 0 14px">${ph.goal}</p>
                    ${ph.weeks.map(w => `
                        <div class="plan-week${w.isNow ? ' now' : ''}${w.isPast ? ' past' : ''}">
                            <span class="phase-tag ${ph.key}">${ph.name}</span>
                            <h3>Week ${w.n}${w.isNow ? ' — you are here' : ''}</h3>
                            <div class="dates">${App.fmtDate(w.start)} → ${App.fmtDate(w.end)} · ${w.hours} h planned</div>
                            <ul class="plan-tasks">
                                ${w.tasks.map(t => `<li><span class="ph">${t.tag}</span><span>${t.text}</span></li>`).join('')}
                            </ul>
                        </div>`).join('')}`).join('')}

                <div class="btn-row">
                    <a class="btn" href="#/syllabus">Tick off topics as you go</a>
                    <a class="btn primary" href="#/mocks">Mock tests →</a>
                </div>`;

            const slider = App.el('hpd');
            slider?.addEventListener('input', () => { App.el('hpdVal').textContent = slider.value + ' h'; });
            slider?.addEventListener('change', () => {
                App.state.settings.hoursPerDay = parseFloat(slider.value);
                App.save();
                render();
            });
        }

        function buildPlan(hoursPerDay) {
            const daysLeft = Math.max(7, App.daysUntil(App.exam.targetDate));
            const weeks = Math.ceil(daysLeft / 7);
            const weekCap = Math.round(hoursPerDay * 7);

            const revWeeks = Math.max(1, Math.round(weeks * 0.10));
            const mockWeeks = Math.max(1, Math.round(weeks * 0.20));
            const learnWeeks = Math.max(1, weeks - revWeeks - mockWeeks);
            const learnCapacity = learnWeeks * weekCap;

            const units = orderUnits();
            const totalHours = units.reduce((a, u) => a + u.hours, 0);
            const feasible = totalHours <= learnCapacity;
            const neededHpd = Math.ceil(totalHours / learnWeeks / 7 * 2) / 2;

            // Pack ordered units into learning weeks up to each week's capacity.
            const buckets = Array.from({ length: learnWeeks }, () => ({ hours: 0, units: [] }));
            let wi = 0;
            units.forEach(u => {
                if (buckets[wi].hours >= weekCap && wi < learnWeeks - 1) wi++;
                buckets[wi].hours += u.hours;
                buckets[wi].units.push(u);
            });

            const start = new Date(); start.setHours(0, 0, 0, 0);
            let n = 0;
            const mkWeek = (tasks, hours) => {
                const wStart = App.addDays(start, n * 7);
                const wEnd = App.addDays(start, n * 7 + 6);
                n++;
                return { n, start: wStart, end: wEnd, tasks, hours, isNow: n === 1, isPast: false };
            };

            const learnW = buckets.map(b => mkWeek(
                b.units.map(u => ({
                    tag: u.section.short,
                    text: `<b>${u.name}</b> — ${u.topics.length} topics, ~${u.hours} h · worth ~${u.q} questions (${App.unitMarks(u)} marks)`
                })).concat([
                    { tag: 'Daily', text: '10 new English words + 15 minutes of reasoning drill' },
                    { tag: 'Weekend', text: 'Topic-wise practice quiz on everything covered this week' }
                ]),
                b.hours
            ));

            const mockW = Array.from({ length: mockWeeks }, (_, i) => mkWeek([
                { tag: 'Mock', text: `<b>Full-length timed paper ${i + 1}</b> — 120 questions in 120 minutes, negative marking on` },
                { tag: 'Analysis', text: 'Spend 2× the test duration reviewing every wrong and skipped question' },
                { tag: 'Repair', text: 'Re-study the two weakest chapters the analysis exposes' },
                { tag: 'Daily', text: 'Formula sheet revision + 20 reasoning questions' }
            ], weekCap));

            const revW = Array.from({ length: revWeeks }, (_, i) => mkWeek([
                { tag: 'Revise', text: i === 0 ? 'Full formula sheet — Maths and Computer Awareness' : 'Second pass over the formula sheet and error log' },
                { tag: 'Practice', text: 'One sectional test per day; no new topics from here on' },
                { tag: 'Mindset', text: 'Fix your attempt order and your minimum-attempt target per section' },
                { tag: 'Admin', text: i === revWeeks - 1 ? 'Print the admit card, check the centre route, sleep normally' : 'Keep the daily rhythm identical to exam-day timing' }
            ], Math.round(weekCap * 0.8)));

            return {
                weeks, weekCap, learnWeeks, mockWeeks, revWeeks, learnCapacity,
                totalHours, feasible, neededHpd,
                phases: [
                    { n: 1, key: 'foundation', icon: '🏗️', name: 'Foundation & Build', goal: 'One clean pass through every chapter, highest-weightage first. Ticking topics in the tracker as you finish them keeps this honest.', weeks: learnW },
                    { n: 2, key: 'practice', icon: '⏱️', name: 'Timed Practice', goal: 'Convert knowledge into speed. The analysis after each mock matters more than the mock itself.', weeks: mockW },
                    { n: 3, key: 'revision', icon: '🔁', name: 'Final Revision', goal: 'No new material. Formula recall, error log and exam-day logistics only.', weeks: revW }
                ]
            };
        }

        /* Interleave sections proportionally to their study load so every week
           mixes subjects, while keeping higher-priority chapters earlier. */
        function orderUnits() {
            const rank = { critical: 0, high: 1, medium: 2, low: 3 };
            const queues = App.syllabus.map(sec => ({
                sec,
                total: sec.units.reduce((a, u) => a + u.hours, 0),
                taken: 0,
                items: sec.units.slice()
                    .sort((a, b) => rank[a.priority] - rank[b.priority] || b.q - a.q)
                    .map(u => Object.assign({ section: sec }, u))
            }));
            const grand = queues.reduce((a, q) => a + q.total, 0);
            const out = [];
            while (queues.some(q => q.items.length)) {
                // Pick whichever section is furthest behind its fair share of hours.
                const q = queues.filter(x => x.items.length)
                    .sort((a, b) => (a.taken / a.total) - (b.taken / b.total) || (b.total / grand) - (a.total / grand))[0];
                const u = q.items.shift();
                q.taken += u.hours;
                out.push(u);
            }
            return out;
        }
    });

    /* ================= Exam info ================= */
    App.registerRoute('exam', function () {
        App.view().innerHTML = `
            <div class="page-head">
                <h1>NIMCET ${App.exam.year} — Exam Pattern &amp; Eligibility</h1>
                <p>NIMCET is the NIT MCA Common Entrance Test: a national-level exam for admission to the
                   MCA programme at participating NITs and IIITs. Admission is based on the NIMCET rank
                   <b>only</b> — no other score is considered.</p>
            </div>

            <div class="disclaimer">
                <b>Verify before you act.</b> NIMCET ${App.exam.year} has not been notified yet. Everything below reflects the
                most recent cycle and is provided for planning. Confirm every figure against the official
                Information Brochure at <code>nimcet.admissions.nic.in</code> when it is released — the organising
                institute, participating institute list and fees change between years.
            </div>

            <h2 style="font-size:20px;margin:26px 0 10px">Paper structure</h2>
            ${U.table(['Section', 'Questions', 'Marks', 'Share of paper'],
                App.syllabus.map(s => [s.icon + ' ' + s.name, s.q, s.q * App.exam.markCorrect, Math.round(s.q / App.exam.totalQuestions * 100) + '%'])
                    .concat([['<b>Total</b>', `<b>${App.exam.totalQuestions}</b>`, `<b>${App.exam.totalMarks}</b>`, '<b>100%</b>']]))}

            ${U.table(['Parameter', 'Detail'], [
                ['Mode', 'Computer-based test (CBT)'],
                ['Duration', `${App.exam.durationMin} minutes (2 hours)`],
                ['Question type', 'Multiple choice, four options, one correct'],
                ['Marking — correct', `+${App.exam.markCorrect}`],
                ['Marking — wrong', `${App.exam.markWrong}`],
                ['Marking — unattempted', '0'],
                ['Medium', 'English'],
                ['Conducting body', 'A rotating organising NIT (NIT Tiruchirappalli ran the 2026 cycle)']
            ])}

            ${U.callout('Confirm the marking scheme', `The <b>+${App.exam.markCorrect} / ${App.exam.markWrong}</b> scheme used throughout this app
                matches the recent NIMCET pattern, but it has changed historically. It is defined in one place —
                <code>js/app.js → App.exam</code> — so a single edit updates the mock engine, the weightage tables
                and the strategy advice together.`, 'info')}

            <h2 style="font-size:20px;margin:30px 0 10px">Eligibility (recent cycle)</h2>
            <ul style="line-height:1.85;font-size:15px">
                <li><b>Qualifying degree:</b> a Bachelor's degree of at least three years from a recognised university.</li>
                <li><b>Mathematics requirement:</b> Mathematics or Statistics as a subject at 10+2 level or at graduation level.</li>
                <li><b>Minimum marks:</b> typically 60% aggregate (or 6.5/10 CGPA), relaxed to 55% (6.0/10) for SC/ST/PwD.</li>
                <li><b>Final-year students:</b> may apply, subject to meeting the criteria at admission.</li>
                <li><b>Age limit:</b> no upper age limit in the recent cycle.</li>
                <li><b>Attempts:</b> no restriction on the number of attempts.</li>
            </ul>

            <h2 style="font-size:20px;margin:30px 0 10px">Participating institutes (2026 cycle — 11 NITs + 2 IIITs)</h2>
            ${U.table(['Type', 'Institutes'], [
                ['NITs', 'Agartala, Allahabad, Bhopal, Delhi, Jamshedpur, Kurukshetra, Meghalaya, Patna, Raipur, Tiruchirappalli, Warangal'],
                ['IIITs', 'Bhopal, Vadodara']
            ])}
            <p class="muted" style="font-size:13.5px">The list has changed between years — treat it as indicative until the ${App.exam.year} brochure confirms it.</p>

            <h2 style="font-size:20px;margin:30px 0 10px">Expected timeline for ${App.exam.year}</h2>
            ${U.table(['Stage', 'Typical window'], [
                ['Official notification &amp; brochure', 'February – March ' + App.exam.year],
                ['Online registration', 'March – April ' + App.exam.year],
                ['Admit card', 'May ' + App.exam.year],
                ['Examination', 'Late May – June ' + App.exam.year],
                ['Answer key &amp; challenge window', 'Within ~1 week of the exam'],
                ['Result &amp; rank card', 'June ' + App.exam.year],
                ['Counselling rounds', 'June – August ' + App.exam.year]
            ])}
            <p class="muted" style="font-size:13.5px">Derived from the recent cycles, not from an official ${App.exam.year} announcement.</p>

            <div class="btn-row">
                <a class="btn primary" href="#/weightage">See chapter weightage →</a>
                <a class="btn" href="#/planner">Build my study plan</a>
            </div>`;
    });

    /* ================= Settings ================= */
    App.registerRoute('settings', function () {
        const o = App.overallProgress();
        App.view().innerHTML = `
            <div class="page-head"><h1>Settings &amp; Data</h1>
                <p>All progress lives in this browser's local storage. Nothing is uploaded anywhere.</p></div>

            <div class="card" style="margin-bottom:18px">
                <h3>Exam date</h3>
                <p>Set the real date as soon as NIMCET ${App.exam.year} is notified — the countdown and the whole
                   study plan are generated from it.</p>
                <input type="date" id="examDate" value="${App.exam.targetDate}"
                       style="padding:9px 12px;border:1px solid var(--border);border-radius:9px;background:var(--bg-elev);color:var(--text);font-family:inherit;font-size:14px">
                <button class="btn primary" id="saveDate" style="margin-left:10px">Save</button>
            </div>

            <div class="card" style="margin-bottom:18px">
                <h3>Backup</h3>
                <p>Export your ticked topics and mock results as a JSON file, or restore them on another machine.</p>
                <div class="btn-row" style="margin-top:6px">
                    <button class="btn" id="exportBtn">⬇ Export progress</button>
                    <label class="btn" style="margin:0">⬆ Import progress
                        <input type="file" id="importFile" accept="application/json" hidden>
                    </label>
                </div>
            </div>

            <div class="card">
                <h3>Reset</h3>
                <p>Clears <b>${o.done}</b> ticked topics and <b>${(App.state.attempts || []).length}</b> saved mock attempts. This cannot be undone.</p>
                <button class="btn danger" id="resetBtn">Reset all progress</button>
            </div>`;

        App.el('saveDate').addEventListener('click', () => {
            const v = App.el('examDate').value;
            if (!v) return;
            App.exam.targetDate = v;
            App.exam.estimated = false;
            App.state.settings.examDate = v;
            App.save();
            App.toast('Exam date updated.');
            App.startCountdown();
        });

        App.el('exportBtn').addEventListener('click', () => {
            const blob = new Blob([JSON.stringify(App.state, null, 2)], { type: 'application/json' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = `nimcet-progress-${new Date().toISOString().slice(0, 10)}.json`;
            a.click();
            URL.revokeObjectURL(a.href);
        });

        App.el('importFile').addEventListener('change', (e) => {
            const f = e.target.files[0];
            if (!f) return;
            const r = new FileReader();
            r.onload = () => {
                try {
                    const data = JSON.parse(r.result);
                    if (!data || typeof data !== 'object') throw new Error('bad');
                    App.state = Object.assign({ topics: {}, attempts: [], settings: {}, notes: {} }, data);
                    App.save();
                    App.toast('Progress restored.');
                    App.router();
                } catch { App.toast('That file could not be read as a progress backup.'); }
            };
            r.readAsText(f);
        });

        App.el('resetBtn').addEventListener('click', () => {
            if (!confirm('Delete all ticked topics and mock results? This cannot be undone.')) return;
            App.resetProgress();
            App.toast('Progress cleared.');
            App.router();
        });
    });

    /* ---------------------------------------------------------------
       Feedback — no server, so the composed message is handed off to
       either the user's mail client or a pre-filled GitHub issue.
       --------------------------------------------------------------- */
    const GH_REPO = 'https://github.com/nandlalkumar/nimcet-prep';
    // Assembled at runtime so scrapers reading the static HTML find nothing.
    const mailTo = () => ['nandlalkumar1986.bak', 'gmail.com'].join('@');

    const FEEDBACK_KINDS = [
        { id: 'error', label: 'Wrong answer or explanation', hint: 'A drill, quiz or mock question you believe is incorrect' },
        { id: 'missing', label: 'Missing topic or chapter', hint: 'Something in the NIMCET syllabus you cannot find here' },
        { id: 'bug', label: 'Something is broken', hint: 'A page, timer, animation or button not working' },
        { id: 'idea', label: 'Suggestion or new feature', hint: 'An improvement you would like to see' },
        { id: 'other', label: 'Anything else', hint: 'General comments and questions' }
    ];

    App.registerRoute('feedback', function () {
        App.view().innerHTML = `
            <div class="page-head"><h1>Feedback &amp; Corrections</h1>
                <p>Found a wrong answer, a missing topic or something that does not work? Tell me and I will fix it.
                   Corrections to questions are especially welcome — they make the material better for everyone using it.</p></div>

            <div class="card" style="margin-bottom:18px">
                <h3>Write your feedback</h3>
                <p>Fill this in, then send it whichever way suits you. Nothing is transmitted from this page —
                   the two buttons simply open your email app or GitHub with the message already written out.</p>

                <div class="fb-grid">
                    <label class="fb-field">
                        <span>What is this about?</span>
                        <select id="fbKind">
                            ${FEEDBACK_KINDS.map(k => `<option value="${k.id}">${k.label}</option>`).join('')}
                        </select>
                    </label>
                    <label class="fb-field">
                        <span>Which page or topic? <i>(optional)</i></span>
                        <input type="text" id="fbWhere" placeholder="e.g. Mathematics &rsaquo; 5.5 Inverse trigonometric functions" />
                    </label>
                </div>

                <label class="fb-field" style="margin-top:14px">
                    <span id="fbHint">Details</span>
                    <textarea id="fbMsg" rows="7" placeholder="Describe what you found. If it is a wrong answer, please quote the question and say what you think the correct answer is and why."></textarea>
                </label>

                <label class="fb-field" style="margin-top:14px;max-width:380px">
                    <span>Your name <i>(optional \u2014 so I can credit you)</i></span>
                    <input type="text" id="fbName" placeholder="Optional" />
                </label>

                <div class="btn-row" style="margin-top:18px">
                    <button class="btn primary" id="fbMail">\u2709 Send by email</button>
                    <button class="btn" id="fbGit">\u{1F41B} Open a GitHub issue</button>
                    <button class="btn" id="fbCopy">\u{1F4CB} Copy to clipboard</button>
                </div>
                <p class="fb-note" id="fbStatus"></p>
            </div>

            <div class="grid-cards">
                <div class="card">
                    <h3>\u2709 Email</h3>
                    <p>Goes straight to my inbox. Best for anything detailed, or if you would like a reply.
                       Screenshots are very helpful \u2014 attach them to the email.</p>
                    <p><b id="fbAddr">\u2026</b></p>
                    <p class="fb-note">Works from any device, no account needed.</p>
                </div>
                <div class="card">
                    <h3>\u{1F41B} GitHub issue</h3>
                    <p>Public, trackable, and you can see when it gets fixed. Best for bug reports and corrections
                       other students would benefit from seeing.</p>
                    <p><a href="${GH_REPO}/issues" target="_blank" rel="noopener noreferrer">${GH_REPO.replace('https://', '')}/issues</a></p>
                    <p class="fb-note">Requires a free GitHub account.</p>
                </div>
            </div>

            <div class="card" style="margin-top:18px">
                <h3>What makes a report easy to act on</h3>
                <ul class="fb-list">
                    <li><b>Quote the question.</b> Paste the first few words so I can find it instantly.</li>
                    <li><b>Say what you expected.</b> For a disputed answer, give your working \u2014 that settles it in one message.</li>
                    <li><b>Name the page.</b> "Reasoning &rsaquo; Clocks drill" beats "one of the reasoning questions".</li>
                    <li><b>For bugs, note your browser and device.</b> Chrome on Android behaves differently from Safari on iPhone.</li>
                </ul>
                <p class="fb-note">Corrections to questions are prioritised over everything else. A wrong answer key
                   teaches the wrong thing, so those get fixed first.</p>
            </div>`;

        const addr = mailTo();
        App.el('fbAddr').textContent = addr;

        const kindOf = () => FEEDBACK_KINDS.find(k => k.id === App.el('fbKind').value) || FEEDBACK_KINDS[0];

        const syncHint = () => { App.el('fbHint').textContent = kindOf().hint; };
        App.el('fbKind').addEventListener('change', syncHint);
        syncHint();

        const compose = () => {
            const kind = kindOf();
            const where = App.el('fbWhere').value.trim();
            const msg = App.el('fbMsg').value.trim();
            const name = App.el('fbName').value.trim();
            const body =
                `Type: ${kind.label}\n` +
                `Page/topic: ${where || '(not specified)'}\n` +
                `From: ${name || '(anonymous)'}\n\n` +
                `${msg}\n\n---\nSent from NIMCET Prep 2027`;
            return { subject: `[NIMCET Prep] ${kind.label}${where ? ' — ' + where : ''}`, body, msg };
        };

        const needMessage = (m) => {
            if (m) return false;
            App.el('fbStatus').textContent = 'Please write a few words in the details box first.';
            App.el('fbMsg').focus();
            return true;
        };

        App.el('fbMail').addEventListener('click', () => {
            const { subject, body, msg } = compose();
            if (needMessage(msg)) return;
            App.el('fbStatus').textContent = 'Opening your email app…';
            window.location.href = `mailto:${addr}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        });

        App.el('fbGit').addEventListener('click', () => {
            const { subject, body, msg } = compose();
            if (needMessage(msg)) return;
            const url = `${GH_REPO}/issues/new?title=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            window.open(url, '_blank', 'noopener');
            App.el('fbStatus').textContent = 'GitHub opened in a new tab.';
        });

        App.el('fbCopy').addEventListener('click', async () => {
            const { subject, body, msg } = compose();
            if (needMessage(msg)) return;
            try {
                await navigator.clipboard.writeText(`${subject}\n\n${body}`);
                App.el('fbStatus').textContent = 'Copied. Paste it anywhere you like.';
            } catch {
                App.el('fbStatus').textContent = 'Copy blocked by the browser — select the text manually.';
            }
        });
    });

    /* Restore a user-set exam date on boot. */
    if (App.state.settings && App.state.settings.examDate) {
        App.exam.targetDate = App.state.settings.examDate;
        App.exam.estimated = false;
    }
})();
