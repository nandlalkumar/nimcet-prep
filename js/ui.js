/* ===========================================================
   NIMCET Prep 2027 — Content framework
   Shared render helpers + course registration + practice quiz.
   Mirrors the EnergyIQ tutorial framework API.
   =========================================================== */
(function () {
    const App = window.NIMCET;
    const U = {};
    App.UI = U;
    App.courses = App.courses || {};

    function getAnchor() {
        const i = location.hash.indexOf('#', 1);
        return i > -1 ? location.hash.slice(i + 1) : '';
    }

    /* ---- Content helpers ---- */
    U.explain = (layman, technical) => `
        <div class="explain">
            <div class="box layman"><h4>🧑 In plain words</h4><p>${layman}</p></div>
            <div class="box technical"><h4>🔬 Formally</h4><p>${technical}</p></div>
        </div>`;

    U.callout = (title, body, kind = '') => `
        <div class="callout ${kind}"><b>${title}</b>${body}</div>`;

    /** Exam-intelligence callout: what NIMCET actually asks from this topic. */
    U.exam = (body) => U.callout('🎯 How NIMCET asks it', body, 'exam');

    /** Common-mistake callout. */
    U.trap = (body) => U.callout('⚠️ Common trap', body, 'trap');

    /** Speed/shortcut callout. */
    U.tip = (body) => U.callout('⚡ Speed technique', body, 'tip');

    U.formula = (name, eq, where) => `
        <div class="formula">
            ${name ? `<div class="fname">${name}</div>` : ''}
            <div class="eq">${eq}</div>
            ${where && where.length ? `<div class="where">${where.map(w => `<span>${w}</span>`).join('')}</div>` : ''}
        </div>`;

    /** Worked example. steps: array of HTML strings; answer: final line. */
    U.worked = (title, steps, answer) => `
        <div class="worked">
            <h4>📝 Worked example — ${title}</h4>
            ${steps.map(s => `<div class="step">${s}</div>`).join('')}
            ${answer ? `<div class="ans">✅ ${answer}</div>` : ''}
        </div>`;

    /** Simple data table. head: array; rows: array of arrays. */
    U.table = (head, rows) => `
        <table class="data">
            <thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead>
            <tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>`;

    /** Inline math span (keeps serif face and prevents mid-expression wrapping). */
    U.m = (s) => `<span class="m">${s}</span>`;

    /* ---- Practice quiz ---- */
    U.quiz = function (questions, courseId) {
        const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
        return `
        <p>Answer each question to check your understanding. Click an option to see whether it is correct
           and why — you can retry any question, and your score updates as you go.</p>
        <div class="quiz" data-quiz="${courseId || ''}" data-total="${questions.length}">
            <div class="quiz-bar">
                <div class="quiz-progress"><span style="width:0%"></span></div>
                <div class="quiz-score">0 / ${questions.length} answered</div>
                <button class="btn quiz-reset" type="button">↻ Reset</button>
            </div>
            <ol class="quiz-list">
                ${questions.map(q => `
                    <li class="quiz-q" data-correct="${q.c}">
                        <p class="qt">${q.q}</p>
                        <div class="opts">
                            ${q.a.map((opt, oi) => `
                                <button class="opt" type="button" data-i="${oi}">
                                    <span class="ol">${letters[oi]}</span><span>${opt}</span>
                                </button>`).join('')}
                        </div>
                        <div class="q-why" hidden><b>Why:</b> ${q.why || ''}</div>
                    </li>`).join('')}
            </ol>
            <div class="quiz-final" hidden></div>
        </div>`;
    };

    function updateQuiz(quiz) {
        const qs = quiz.querySelectorAll('.quiz-q');
        const total = qs.length;
        let answered = 0, correct = 0;
        qs.forEach(q => { if (q.dataset.done) { answered++; if (q.dataset.done === 'ok') correct++; } });
        quiz.querySelector('.quiz-progress span').style.width = (answered / total * 100) + '%';
        quiz.querySelector('.quiz-score').textContent =
            answered === 0 ? `0 / ${total} answered` : `${correct} / ${answered} correct · ${total - answered} left`;
        const final = quiz.querySelector('.quiz-final');
        if (answered === total) {
            const pct = Math.round(correct / total * 100);
            const msg = pct === 100 ? '🏆 Perfect. This topic is exam-ready.'
                : pct >= 80 ? '🎉 Strong. Review the misses and move on.'
                : pct >= 50 ? '👍 Decent — go back over the sections behind the wrong answers.'
                : '📚 Re-read the chapter before attempting a timed mock on this topic.';
            final.innerHTML = `<div class="quiz-result"><b>${correct} / ${total} correct (${pct}%)</b><p>${msg}</p></div>`;
            final.hidden = false;
        } else final.hidden = true;
    }

    document.addEventListener('click', (e) => {
        const reset = e.target.closest('.quiz-reset');
        if (reset) {
            const quiz = reset.closest('.quiz');
            quiz.querySelectorAll('.quiz-q').forEach(q => {
                delete q.dataset.done;
                q.querySelectorAll('.opt').forEach(o => o.classList.remove('ok', 'bad', 'reveal'));
                q.querySelector('.q-why').hidden = true;
            });
            updateQuiz(quiz);
            return;
        }
        const opt = e.target.closest('.quiz .opt');
        if (!opt) return;
        const q = opt.closest('.quiz-q');
        const correct = parseInt(q.dataset.correct, 10);
        const isRight = parseInt(opt.dataset.i, 10) === correct;
        if (!q.dataset.done) q.dataset.done = isRight ? 'ok' : 'bad';
        q.querySelectorAll('.opt').forEach(o => o.classList.remove('ok', 'bad'));
        opt.classList.add(isRight ? 'ok' : 'bad');
        q.querySelectorAll('.opt')[correct].classList.add('reveal');
        q.querySelector('.q-why').hidden = false;
        updateQuiz(q.closest('.quiz'));
    });

    /* ---- Course registration ---- */
    U.register = function (course) {
        if (course.quiz && course.quiz.length) {
            course.sections = (course.sections || []).concat({
                id: 'quiz',
                title: `${(course.sections || []).length + 1}. Test Your Knowledge`,
                keywords: 'quiz practice test questions self assessment',
                body: () => U.quiz(course.quiz, course.id)
            });
        }
        App.courses[course.id] = course;
        (course.sections || []).forEach(s => {
            App.searchIndex.push({
                title: s.title.replace(/^\d+\.\s*/, ''),
                course: course.title,
                keywords: (s.keywords || '') + ' ' + course.title,
                hash: `#/course/${course.id}#${s.id}`
            });
        });
    };

    /* ---- Course renderer ---- */
    App.registerRoute('course', function (raw) {
        const courseId = (raw || '').split('#')[0];
        const course = App.courses[courseId];
        if (!course) {
            if (Object.keys(App.courses).length === 0) { App.loading('Loading course…'); setTimeout(App.router, 120); return; }
            App.view().innerHTML = `<div class="empty"><div class="big">📚</div><h2>Course not found</h2>
                <p><a class="btn" href="#/courses">Browse all courses →</a></p></div>`;
            return;
        }

        const anchor = getAnchor();
        if (App._currentCourse === courseId && App.el('courseBody')) {
            if (anchor) App.el(anchor)?.scrollIntoView({ behavior: 'smooth' });
            return;
        }
        App._currentCourse = courseId;

        const sec = App.sectionById(course.sectionId);
        const sections = course.sections || [];
        const marks = sec ? sec.q * App.exam.markCorrect : 0;

        App.view().innerHTML = `
            <div class="tut-hero">
                <div class="kicker">${course.kicker || 'Study material'}</div>
                <h1>${course.title}</h1>
                <p>${course.intro}</p>
                ${sec ? `<div class="hero-stats">
                    <div><b>${sec.q}</b>questions in paper</div>
                    <div><b>${marks}</b>marks at stake</div>
                    <div><b>${Math.round(sec.q / App.exam.totalQuestions * 100)}%</b>of the exam</div>
                    <div><b>${sections.length}</b>chapters</div>
                </div>` : ''}
            </div>
            ${sec ? renderWeightRibbon(sec) : ''}
            <div class="tut-layout">
                <div class="tut-toc">
                    <ul>${sections.map(s => `<li><a href="#/course/${courseId}#${s.id}" data-toc="${s.id}">${s.title}</a></li>`).join('')}</ul>
                </div>
                <div id="courseBody">
                    ${sections.map(s => `
                        <section class="tut-section" id="${s.id}">
                            <h2>${s.title}</h2>
                            ${typeof s.body === 'function' ? s.body(U) : s.body}
                        </section>`).join('')}
                    <div class="btn-row">
                        <a class="btn" href="#/courses">← All courses</a>
                        <a class="btn" href="#/syllabus">Syllabus tracker</a>
                        <a class="btn" href="#/chapters">🎯 Chapter-wise tests</a>
                        <a class="btn primary" href="#/mocks">Take a mock test →</a>
                    </div>
                </div>
            </div>`;

        if (anchor) setTimeout(() => App.el(anchor)?.scrollIntoView({ behavior: 'smooth' }), 60);
        initToc();
    });

    function renderWeightRibbon(sec) {
        const top = sec.units.slice().sort((a, b) => b.q - a.q).slice(0, 3);
        return `<div class="wt-ribbon">
            <span>📊 <b>${sec.q} of ${App.exam.totalQuestions}</b> questions come from this section.</span>
            <span>Highest-yield chapters: <b>${top.map(u => `${u.name} (~${u.q}Q)`).join(', ')}</b></span>
        </div>`;
    }

    /* Highlight the table-of-contents entry for the section currently on screen. */
    function initToc() {
        const links = Array.from(document.querySelectorAll('[data-toc]'));
        if (!links.length) return;
        const obs = new IntersectionObserver(entries => {
            entries.forEach(en => {
                if (!en.isIntersecting) return;
                links.forEach(l => l.classList.toggle('active', l.dataset.toc === en.target.id));
            });
        }, { rootMargin: '-70px 0px -70% 0px' });
        document.querySelectorAll('.tut-section').forEach(s => obs.observe(s));
        App._tocObs?.disconnect();
        App._tocObs = obs;
    }

    /* ---- Course index page ---- */
    App.registerRoute('courses', function () {
        const list = App.syllabus.map(sec => {
            const c = App.courses[sec.course];
            const prog = App.sectionProgress(sec);
            return { sec, c, prog };
        });
        App.view().innerHTML = `
            <div class="page-head">
                <h1>Study Material</h1>
                <p>Four courses covering the complete official NIMCET syllabus. Each chapter carries its
                   expected question count so you always know what a topic is worth before you invest time in it.</p>
            </div>
            <div class="tut-cards">
                ${list.map(({ sec, c, prog }) => `
                    <a class="tut-card" href="#/course/${sec.course}">
                        <div class="banner" style="background:linear-gradient(135deg,${sec.color}22,${sec.color}55)">${sec.icon}</div>
                        <div class="tc-body">
                            <h3>${sec.name}</h3>
                            <p>${sec.blurb}</p>
                            <div class="modules">${sec.q} questions · ${sec.q * App.exam.markCorrect} marks · ${sec.units.length} chapters${c ? ` · ${c.quiz ? c.quiz.length + ' practice Qs' : ''}` : ' · coming soon'}</div>
                            <div style="display:flex;align-items:center;gap:10px;margin-top:12px">
                                <div class="pbar"><span style="width:${prog.pct}%"></span></div>
                                <span class="pct">${prog.pct}%</span>
                            </div>
                        </div>
                    </a>`).join('')}
            </div>`;
    });
})();
