/* ===========================================================
   NIMCET Prep 2027 — Course: General English
   10 of 120 questions. Small but frequently neglected.
   =========================================================== */
(function () {
    const App = window.NIMCET;
    const U = App.UI;
    const IX = App.IX;
    const svg = (inner, w = 620, h = 320) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
    const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    const head = (unitId) => {
        const u = App.sectionById('english').units.find(x => x.id === unitId);
        return `<div class="wt-ribbon">
            <span>📊 Expect <b>~${u.q} questions</b> (~${App.unitMarks(u)} marks)</span>
            <span>Priority: <span class="prio ${u.priority}">${u.priority}</span></span>
            <span>Suggested study time: <b>~${u.hours} h</b></span>
        </div>`;
    };

    /* ===================================================================
       1. Root-word map — one root, six words you can now decode
       =================================================================== */
    const ROOTS = {
        spect: {
            root: 'SPECT', mean: 'to look, to see', origin: 'Latin specere',
            words: [
                ['Inspect', 'look into carefully'], ['Retrospect', 'look back on the past'],
                ['Spectator', 'one who looks on'], ['Circumspect', 'looking around — cautious'],
                ['Prospect', 'look forward — an expectation'], ['Perspective', 'a way of looking through']
            ]
        },
        dict: {
            root: 'DICT', mean: 'to say, to speak', origin: 'Latin dicere',
            words: [
                ['Predict', 'say beforehand'], ['Verdict', 'a true saying — a judgement'],
                ['Dictator', 'one whose word is law'], ['Contradict', 'speak against'],
                ['Edict', 'an official proclamation'], ['Benediction', 'a good saying — a blessing']
            ]
        },
        cred: {
            root: 'CRED', mean: 'to believe, to trust', origin: 'Latin credere',
            words: [
                ['Credible', 'believable'], ['Incredulous', 'unwilling to believe'],
                ['Credentials', 'proof that earns trust'], ['Creed', 'a statement of belief'],
                ['Credulous', 'too ready to believe'], ['Discredit', 'destroy belief in']
            ]
        },
        bene: {
            root: 'BENE', mean: 'good, well', origin: 'Latin bene',
            words: [
                ['Benevolent', 'wishing good to others'], ['Beneficial', 'producing good'],
                ['Benefactor', 'one who does good'], ['Benign', 'gentle, harmless'],
                ['Benediction', 'a blessing'], ['Beneficiary', 'one who receives good']
            ]
        },
        magn: {
            root: 'MAGN', mean: 'great, large', origin: 'Latin magnus',
            words: [
                ['Magnify', 'make greater'], ['Magnanimous', 'great of soul — generous'],
                ['Magnitude', 'greatness of size'], ['Magnate', 'a person of great power'],
                ['Magnificent', 'made great — splendid'], ['Magniloquent', 'speaking grandly']
            ]
        },
        loqu: {
            root: 'LOQU / LOC', mean: 'to speak', origin: 'Latin loqui',
            words: [
                ['Loquacious', 'talkative'], ['Eloquent', 'speaking out well'],
                ['Soliloquy', 'speaking alone'], ['Colloquial', 'conversational speech'],
                ['Elocution', 'the art of speaking'], ['Circumlocution', 'talking around a point']
            ]
        }
    };
    const rootWidget = () => IX.widget({
        title: 'Word roots — learn one root, unlock six words',
        badge: 'Interactive',
        wide: true,
        controls: [
            { id: 'k', type: 'select', label: 'Root', value: 'spect', options: Object.keys(ROOTS).map(k => ({ value: k, label: ROOTS[k].root + ' — ' + ROOTS[k].mean })) }
        ],
        render: (v) => {
            const R = ROOTS[v.k];
            const cx = 310, cy = 158, rad = 58;
            let inner = `<circle cx="${cx}" cy="${cy}" r="${rad + 9}" fill="#eef2ff"/>
                <circle cx="${cx}" cy="${cy}" r="${rad}" fill="#4f46e5"/>
                <text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">${R.root}</text>
                <text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="10.5" fill="#c7d2fe">${R.origin}</text>`;
            const ys = [56, 158, 260];
            R.words.forEach((w, i) => {
                const left = i < 3;
                const y = ys[i % 3];
                const tx = left ? 224 : 396;
                const ex = left ? cx - rad : cx + rad;
                inner += `<path d="M${tx},${y} C${(tx + ex) / 2},${y} ${(tx + ex) / 2},${cy} ${ex},${cy}"
                    fill="none" stroke="#c7d2fe" stroke-width="2"/>
                    <circle cx="${tx}" cy="${y}" r="4" fill="#4f46e5"/>
                    <text x="${left ? tx - 12 : tx + 12}" y="${y - 3}" text-anchor="${left ? 'end' : 'start'}"
                          font-size="14.5" font-weight="700" fill="#0f172a">${esc(w[0])}</text>
                    <text x="${left ? tx - 12 : tx + 12}" y="${y + 15}" text-anchor="${left ? 'end' : 'start'}"
                          font-size="11.5" fill="#64748b">${esc(w[1])}</text>`;
            });
            return {
                viz: svg(inner, 620, 316),
                metrics: [
                    { num: R.root, lbl: 'Root' },
                    { num: R.mean, lbl: 'Meaning' },
                    { num: String(R.words.length), lbl: 'Words unlocked' },
                    { num: R.origin.split(' ')[0], lbl: 'Origin' }
                ],
                caption: `Learning "${R.root} = ${R.mean}" is worth far more than learning six words separately, because it lets you attack an unseen word in the exam. If you meet a word you have never read and it contains ${R.root}, you already know roughly half its meaning.`
            };
        }
    });

    /* ===================================================================
       2. Reading-comprehension attack sequence
       =================================================================== */
    const RC_STEPS = [
        { n: 'Skim the passage', hl: 'all', t: '45 sec', d: 'Read at speed for <b>structure</b>, not detail: what is the topic, what is the author\'s stance, how many arguments are there? Do not stop at unfamiliar words.' },
        { n: 'Read the questions', hl: 'q', t: '30 sec', d: 'Now read all the questions. You are looking for <b>keywords</b> — names, numbers, technical terms — that you can hunt for in the passage.' },
        { n: 'Locate the evidence', hl: 'para2', t: '40 sec', d: 'For each question, go back and find the exact sentence that answers it. Mark it. Never answer a detail question from memory of the skim.' },
        { n: 'Eliminate', hl: 'opts', t: '30 sec', d: 'Kill options that are too extreme ("always", "never", "all"), out of scope, or true in the real world but not stated in the passage.' },
        { n: 'Answer and move on', hl: 'ans', t: '15 sec', d: 'Commit. With −3 for a wrong answer, if two options still survive elimination and you have no evidence, leave it blank and bank the time for Mathematics.' }
    ];
    const rcPlayer = () => IX.player({
        title: 'How to attack a comprehension passage in under three minutes',
        badge: 'Animation',
        wide: true,
        steps: RC_STEPS.length - 1,
        fps: 0.55,
        loop: true,
        controls: [],
        frame: (t) => {
            const S = RC_STEPS[t];
            const lit = c => S.hl === c;
            let inner = `<rect x="20" y="30" width="290" height="220" rx="8" fill="#fff" stroke="${lit('all') ? '#4f46e5' : '#e2e8f0'}" stroke-width="${lit('all') ? 3 : 1.5}"/>
                <text x="34" y="22" font-size="11.5" font-weight="700" fill="#64748b">PASSAGE</text>`;
            for (let i = 0; i < 12; i++) {
                const y = 48 + i * 17;
                const inP2 = i >= 5 && i <= 8;
                const w = (i % 4 === 3) ? 170 : 258;
                inner += `<rect x="34" y="${y}" width="${w}" height="7" rx="3.5"
                    fill="${lit('para2') && inP2 ? '#fde68a' : (lit('all') ? '#c7d2fe' : '#e2e8f0')}"/>`;
            }
            if (lit('para2')) inner += `<rect x="28" y="${48 + 5 * 17 - 4}" width="272" height="${4 * 17}" rx="5" fill="none" stroke="#f79009" stroke-width="2.5"/>`;

            inner += `<rect x="330" y="30" width="270" height="70" rx="8" fill="#fff"
                    stroke="${lit('q') ? '#4f46e5' : '#e2e8f0'}" stroke-width="${lit('q') ? 3 : 1.5}"/>
                <text x="344" y="22" font-size="11.5" font-weight="700" fill="#64748b">QUESTION</text>
                <rect x="344" y="48" width="240" height="8" rx="4" fill="${lit('q') ? '#c7d2fe' : '#e2e8f0'}"/>
                <rect x="344" y="66" width="196" height="8" rx="4" fill="${lit('q') ? '#c7d2fe' : '#e2e8f0'}"/>
                <rect x="344" y="84" width="120" height="8" rx="4" fill="${lit('q') ? '#c7d2fe' : '#e2e8f0'}"/>`;

            ['A', 'B', 'C', 'D'].forEach((L, i) => {
                const y = 118 + i * 34;
                const killed = (lit('opts') || lit('ans')) && i !== 2;
                const chosen = lit('ans') && i === 2;
                inner += `<rect x="330" y="${y}" width="270" height="28" rx="6"
                    fill="${chosen ? '#dcfce7' : '#fff'}" stroke="${chosen ? '#12b76a' : (lit('opts') ? '#4f46e5' : '#e2e8f0')}"
                    stroke-width="${chosen || lit('opts') ? 2.5 : 1.5}" opacity="${killed ? 0.35 : 1}"/>
                    <text x="346" y="${y + 19}" font-size="12.5" font-weight="700"
                          fill="${chosen ? '#12b76a' : '#64748b'}" opacity="${killed ? 0.5 : 1}">${L}</text>
                    <rect x="364" y="${y + 10}" width="${190 - i * 22}" height="7" rx="3.5"
                          fill="${chosen ? '#12b76a' : '#e2e8f0'}" opacity="${killed ? 0.4 : 1}"/>
                    ${killed ? `<line x1="336" y1="${y + 14}" x2="594" y2="${y + 14}" stroke="#e2231a" stroke-width="2"/>` : ''}`;
            });

            RC_STEPS.forEach((s, i) => {
                const x = 20 + i * 117;
                inner += `<circle cx="${x + 14}" cy="${282}" r="13" fill="${i <= t ? '#4f46e5' : '#e2e8f0'}"/>
                    <text x="${x + 14}" y="${287}" text-anchor="middle" font-size="12" font-weight="700"
                          fill="${i <= t ? '#fff' : '#94a3b8'}">${i + 1}</text>
                    <text x="${x + 14}" y="${308}" text-anchor="middle" font-size="9.5"
                          fill="${i === t ? '#4f46e5' : '#94a3b8'}" font-weight="${i === t ? 700 : 400}">${s.t}</text>
                    ${i < 4 ? `<line x1="${x + 28}" y1="282" x2="${x + 104}" y2="282" stroke="${i < t ? '#4f46e5' : '#e2e8f0'}" stroke-width="2.5"/>` : ''}`;
            });

            return {
                viz: svg(inner, 620, 320),
                timeLabel: S.n,
                metrics: [
                    { num: String(t + 1), lbl: 'Step' },
                    { num: S.n.split(' ')[0], lbl: 'Action' },
                    { num: S.t, lbl: 'Time budget' },
                    { num: '~2:40', lbl: 'Total per passage' }
                ],
                caption: S.d
            };
        }
    });

    /* ===================================================================
       3. Subject–verb agreement analyser
       =================================================================== */
    const SVA = [
        {
            id: 'a', parts: [['The bouquet of ', 0], ['red roses', 1], [' ', 0], ['smell', 2], [' wonderful.', 0]],
            subj: 'bouquet', num: 'Singular', verb: 'smells', rule: 'A prepositional phrase between the subject and the verb never changes the number of the subject. Mentally delete "of red roses" and the sentence reads "The bouquet smells".'
        },
        {
            id: 'b', parts: [['Neither the manager nor the ', 0], ['employees', 1], [' ', 0], ['was', 2], [' informed.', 0]],
            subj: 'employees', num: 'Plural', verb: 'were', rule: 'With "either…or" and "neither…nor", the verb agrees with the subject NEAREST to it. Here that is "employees", which is plural, so the verb must be "were".'
        },
        {
            id: 'c', parts: [['Each of the students ', 0], ['have', 2], [' submitted the assignment.', 0]],
            subj: 'Each', num: 'Singular', verb: 'has', rule: '"Each", "every", "either", "neither", "everyone" and "nobody" are always singular, however plural the following phrase sounds. "Each … has".'
        },
        {
            id: 'd', parts: [['The number of applicants ', 0], ['have', 2], [' increased sharply.', 0]],
            subj: 'The number', num: 'Singular', verb: 'has', rule: '"The number of" is singular; "A number of" is plural. This exact pair is a favourite one-mark question — "The number has", "A number have".'
        },
        {
            id: 'e', parts: [['Mathematics ', 0], ['are', 2], [' my favourite subject.', 0]],
            subj: 'Mathematics', num: 'Singular', verb: 'is', rule: 'Subjects ending in -ics (mathematics, physics, economics, politics) look plural but take a singular verb. So do "news" and "measles".'
        },
        {
            id: 'f', parts: [['Twenty kilometres ', 0], ['are', 2], [' a long walk.', 0]],
            subj: 'Twenty kilometres', num: 'Singular', verb: 'is', rule: 'A quantity treated as a single unit — distance, money, time — takes a singular verb. "Ten years is a long time", "Fifty rupees is enough".'
        }
    ];
    const svaWidget = () => IX.widget({
        title: 'Subject–verb agreement — find the real subject',
        badge: 'Interactive',
        wide: true,
        controls: [
            { id: 's', type: 'select', label: 'Sentence', value: 'a', options: SVA.map(s => ({ value: s.id, label: s.parts.map(p => p[0]).join('').trim() })) },
            { id: 'fix', type: 'toggle', label: 'Show the correction', value: false }
        ],
        render: (v) => {
            const S = SVA.find(x => x.id === v.s);
            const fix = v.fix;
            let x = 26, y = 92, inner = '';
            inner += `<text x="26" y="42" font-size="12" font-weight="700" fill="#64748b">THE SENTENCE AS PRINTED</text>`;
            S.parts.forEach(p => {
                const txt = p[1] === 2 && fix ? S.verb : p[0];
                const wpx = txt.length * (p[1] ? 10.9 : 9.6);
                if (p[1] === 1) inner += `<rect x="${x - 3}" y="${y - 22}" width="${wpx + 6}" height="30" rx="5" fill="#fef3c7"/>`;
                if (p[1] === 2) inner += `<rect x="${x - 3}" y="${y - 22}" width="${wpx + 6}" height="30" rx="5"
                    fill="${fix ? '#dcfce7' : '#fee2e2'}" stroke="${fix ? '#12b76a' : '#e2231a'}" stroke-width="2"/>`;
                inner += `<text x="${x}" y="${y}" font-size="19" font-weight="${p[1] ? 700 : 400}" xml:space="preserve"
                    fill="${p[1] === 2 ? (fix ? '#12b76a' : '#e2231a') : (p[1] === 1 ? '#92400e' : '#0f172a')}">${esc(txt)}</text>`;
                x += wpx + (p[1] ? 8 : 0);
            });
            inner += `<text x="26" y="150" font-size="12.5" fill="#64748b">
                    Step 1 — strip out every phrase between the subject and the verb.</text>
                <text x="26" y="174" font-size="12.5" fill="#64748b">
                    Step 2 — ask: is what is LEFT singular or plural?</text>`;
            inner += `<rect x="26" y="196" width="270" height="62" rx="8" fill="#eef2ff" stroke="#c7d2fe" stroke-width="2"/>
                <text x="42" y="220" font-size="11.5" font-weight="700" fill="#64748b">TRUE SUBJECT</text>
                <text x="42" y="244" font-size="18" font-weight="700" fill="#4f46e5">${esc(S.subj)}</text>
                <rect x="316" y="196" width="278" height="62" rx="8"
                      fill="${fix ? '#dcfce7' : '#f8fafc'}" stroke="${fix ? '#12b76a' : '#cbd5e1'}" stroke-width="2"/>
                <text x="332" y="220" font-size="11.5" font-weight="700" fill="#64748b">${S.num.toUpperCase()} → REQUIRED VERB</text>
                <text x="332" y="244" font-size="18" font-weight="700" fill="${fix ? '#12b76a' : '#94a3b8'}">${fix ? esc(S.verb) : '?'}</text>
                <text x="304" y="234" text-anchor="middle" font-size="20" fill="#94a3b8">›</text>`;
            return {
                viz: svg(inner, 620, 276),
                metrics: [
                    { num: S.subj, lbl: 'True subject' },
                    { num: S.num, lbl: 'Number' },
                    { num: fix ? S.verb : '—', lbl: 'Correct verb' },
                    { num: fix ? 'Shown' : 'Hidden', lbl: 'Answer' }
                ],
                caption: fix ? S.rule : 'Decide the correct verb yourself, then switch on "Show the correction" to check and read the rule.'
            };
        }
    });

    /* ===================================================================
       4. Error-spotting — the four-segment format
       =================================================================== */
    const ERRS = [
        {
            id: 'a', segs: ['One of my friend', 'has been selected', 'for the national team', 'this year.'],
            bad: 0, fix: 'One of my friends', why: '"One of" is always followed by a plural noun, because you are picking one item out of a group. The verb, however, stays singular — "One of my friends has".'
        },
        {
            id: 'b', segs: ['He is senior', 'than me', 'by three years', 'in this office.'],
            bad: 1, fix: 'senior to me', why: 'Latin comparatives — senior, junior, superior, inferior, prior, preferable — take "to", never "than". Also note it is "senior to me", not "senior to mine".'
        },
        {
            id: 'c', segs: ['The teacher asked', 'the students', 'to not make', 'any noise.'],
            bad: 2, fix: 'not to make', why: 'In reported speech the negative goes before the infinitive marker: "not to make", not "to not make". Split infinitives are the standard error-spotting target here.'
        },
        {
            id: 'd', segs: ['Hardly had I reached', 'the station', 'than the train', 'started moving.'],
            bad: 2, fix: 'when the train', why: 'Fixed correlative pairs: "Hardly … when", "Scarcely … when", "No sooner … than". Mixing them up is one of the most repeated errors in the section.'
        },
        {
            id: 'e', segs: ['She has been working', 'in this company', 'since five years', 'now.'],
            bad: 2, fix: 'for five years', why: '"Since" takes a point in time (since 2019, since Monday); "for" takes a duration (for five years, for two hours). Five years is a duration, so it must be "for".'
        },
        {
            id: 'f', segs: ['Each of the boys', 'were given', 'a certificate', 'at the ceremony.'],
            bad: 1, fix: 'was given', why: '"Each" is singular regardless of the plural phrase that follows it, so the verb must be "was". The plural "boys" sitting right before the verb is the deliberate distraction.'
        }
    ];
    const errorWidget = () => IX.widget({
        title: 'Error spotting — which segment is wrong?',
        badge: 'Interactive',
        wide: true,
        controls: [
            { id: 's', type: 'select', label: 'Sentence', value: 'a', options: ERRS.map(e => ({ value: e.id, label: e.segs.join(' ') })) },
            { id: 'rev', type: 'toggle', label: 'Reveal the error', value: false }
        ],
        render: (v) => {
            const E = ERRS.find(x => x.id === v.s);
            const rev = v.rev;
            let inner = `<text x="26" y="26" font-size="12" font-weight="700" fill="#64748b">
                PICK THE SEGMENT CONTAINING THE ERROR (E = no error)</text>`;
            E.segs.forEach((s, i) => {
                const y = 44 + i * 50;
                const hot = rev && i === E.bad;
                inner += `<rect x="26" y="${y}" width="568" height="40" rx="7"
                    fill="${hot ? '#fee2e2' : '#f8fafc'}" stroke="${hot ? '#e2231a' : '#cbd5e1'}" stroke-width="${hot ? 2.5 : 1.5}"/>
                    <circle cx="52" cy="${y + 20}" r="14" fill="${hot ? '#e2231a' : '#eef2ff'}"/>
                    <text x="52" y="${y + 25}" text-anchor="middle" font-size="14" font-weight="700"
                          fill="${hot ? '#fff' : '#4f46e5'}">${'ABCD'[i]}</text>
                    <text x="80" y="${y + 26}" font-size="16" fill="${hot ? '#991b1b' : '#0f172a'}">${esc(s)}</text>
                    ${hot ? `<text x="580" y="${y + 26}" text-anchor="end" font-size="15" font-weight="700" fill="#e2231a">✗</text>` : ''}`;
            });
            const y2 = 44 + 4 * 50;
            inner += `<rect x="26" y="${y2}" width="568" height="46" rx="7"
                    fill="${rev ? '#dcfce7' : '#fff'}" stroke="${rev ? '#12b76a' : '#e2e8f0'}" stroke-width="2" stroke-dasharray="${rev ? '' : '5 4'}"/>
                <text x="44" y="${y2 + 29}" font-size="15" font-weight="700" fill="${rev ? '#12b76a' : '#94a3b8'}">
                    ${rev ? 'Correction: ' + esc(E.fix) : 'Choose a segment, then reveal the error'}</text>`;
            return {
                viz: svg(inner, 620, y2 + 106),
                metrics: [
                    { num: rev ? 'ABCD'[E.bad] : '?', lbl: 'Faulty segment' },
                    { num: rev ? E.fix : '—', lbl: 'Correction' },
                    { num: '4', lbl: 'Segments' },
                    { num: '~30 s', lbl: 'Target time' }
                ],
                caption: rev ? E.why : 'Read each segment on its own, checking one thing at a time: subject–verb number, tense, preposition, then word order. Decide before you reveal.'
            };
        }
    });


    U.register({
        id: 'english',
        sectionId: 'english',
        title: 'General English',
        kicker: 'Section 4 · 10 questions · 120 marks',
        intro: `Only ten questions — but 120 marks, and the fastest section in the paper. Most candidates skip
                preparation here entirely and then lose 40–60 marks to vocabulary they could have learned in ten
                minutes a day. The official syllabus names comprehension, vocabulary, basic grammar (verb forms,
                prepositions, articles), word power, synonyms and antonyms, meanings of words and phrases, and
                technical writing.`,
        sections: [
            {
                id: 'vocab',
                title: '1. Vocabulary & Word Power',
                keywords: 'synonym antonym one word substitution confused words roots prefix suffix',
                body: () => head('vocab') + `
                    <p>Pure recall — there is no technique that substitutes for having seen the word before.
                       The only strategy that works is consistent daily exposure starting now, not in the final month.</p>

                    ${U.callout('The ten-minute daily habit',
                        `Ten new words a day from today until the exam is roughly 2,500 words — far more than enough.
                         Ten words a day starting one month before the exam is 300. The difference in outcome is
                         entirely a function of when you start, not how hard you work.`, 'tip')}

                    <h3>1.1 Word roots — decode words you have never seen</h3>

                    ${rootWidget()}

                    ${U.table(['Root / prefix', 'Meaning', 'Examples'], [
                        ['bene-', 'good', 'benefit, benevolent, benign'],
                        ['mal-', 'bad', 'malice, malfunction, malignant'],
                        ['chron-', 'time', 'chronology, chronic, synchronise'],
                        ['loqu- / loc-', 'speak', 'eloquent, loquacious, elocution'],
                        ['cred-', 'believe', 'credible, credential, incredulous'],
                        ['vid- / vis-', 'see', 'evident, vision, visible'],
                        ['omni-', 'all', 'omnipotent, omniscient, omnipresent'],
                        ['anthro-', 'human', 'anthropology, philanthropy, misanthrope'],
                        ['ambi- / amphi-', 'both', 'ambiguous, ambidextrous, amphibian'],
                        ['-phobia', 'fear', 'claustrophobia, xenophobia'],
                        ['-cide', 'killing', 'homicide, pesticide, genocide'],
                        ['pseudo-', 'false', 'pseudonym, pseudoscience']
                    ])}

                    <h3>1.2 High-frequency synonym pairs</h3>
                    ${U.table(['Word', 'Meaning', 'Word', 'Meaning'], [
                        ['Abate', 'To lessen', 'Lucid', 'Clear, easy to understand'],
                        ['Candid', 'Frank, honest', 'Meticulous', 'Extremely careful'],
                        ['Concise', 'Brief but comprehensive', 'Obsolete', 'No longer in use'],
                        ['Diligent', 'Hard-working', 'Prudent', 'Showing good judgement'],
                        ['Ephemeral', 'Short-lived', 'Redundant', 'Superfluous, unnecessary'],
                        ['Frugal', 'Economical', 'Tenacious', 'Persistent, holding firm'],
                        ['Gregarious', 'Sociable', 'Ubiquitous', 'Present everywhere'],
                        ['Innate', 'Inborn', 'Verbose', 'Using too many words']
                    ])}

                    <h3>1.3 Commonly confused pairs</h3>
                    ${U.table(['Pair', 'Distinction'], [
                        ['Affect / Effect', '<b>Affect</b> is usually a verb (to influence); <b>effect</b> is usually a noun (a result)'],
                        ['Principal / Principle', '<b>Principal</b> = head person or main; <b>principle</b> = a rule or belief'],
                        ['Stationary / Stationery', '<b>Stationary</b> = not moving; <b>station<u>e</u>ry</b> = writing mat<u>e</u>rials'],
                        ['Complement / Compliment', '<b>Complement</b> completes something; <b>compliment</b> praises'],
                        ['Its / It\'s', '<b>Its</b> = belonging to it; <b>it\'s</b> = it is'],
                        ['Lose / Loose', '<b>Lose</b> = to misplace; <b>loose</b> = not tight'],
                        ['Advice / Advise', '<b>Advice</b> is the noun; <b>advise</b> is the verb'],
                        ['Elicit / Illicit', '<b>Elicit</b> = to draw out; <b>illicit</b> = illegal']
                    ])}

                    <h3>1.4 One-word substitution</h3>
                    ${U.table(['Definition', 'Word'], [
                        ['One who speaks many languages', 'Polyglot'],
                        ['A person who hates humankind', 'Misanthrope'],
                        ['A speech made without preparation', 'Extempore'],
                        ['That which cannot be corrected', 'Incorrigible'],
                        ['A government run by officials', 'Bureaucracy'],
                        ['One who is indifferent to pleasure or pain', 'Stoic'],
                        ['Words inscribed on a tomb', 'Epitaph'],
                        ['A person who collects coins', 'Numismatist'],
                        ['Something that can be believed', 'Credible'],
                        ['One who does not believe in God', 'Atheist']
                    ])}

                    ${IX.drill({
                        title: 'Vocabulary — the four ways NIMCET asks it',
                        note: 'Three questions per paper. If you do not know the word, use the root and the sentence context before you guess — and remember a wrong answer costs 3 marks.',
                        questions: [
                            { tag: 'Synonym', q: 'Choose the word closest in meaning to EPHEMERAL:', a: ['Everlasting', 'Transient', 'Enormous', 'Delicate'], c: 1, why: 'Ephemeral means lasting a very short time, so “transient” is the match. “Everlasting” is the exact opposite — antonyms are placed as options in synonym questions precisely to catch half-remembered words.' },
                            { tag: 'Antonym', q: 'Choose the word most opposite in meaning to FRUGAL:', a: ['Thrifty', 'Extravagant', 'Cautious', 'Meagre'], c: 1, why: 'Frugal means economical and sparing, so its opposite is extravagant. “Thrifty” is a synonym, not an antonym — always re-read whether the question asks for “closest” or “opposite” before choosing.' },
                            { tag: 'One word', q: 'One who speaks many languages is called a:', a: ['Linguist', 'Polyglot', 'Orator', 'Philologist'], c: 1, why: 'Poly = many, glot = tongue, so polyglot. A linguist studies language scientifically, a philologist studies its history, and an orator is a skilled public speaker — all related but none of them means “speaks many languages”.' },
                            { tag: 'Confused pair', q: 'Choose the correct sentence:', a: ['The new policy will effect every employee.', 'The new policy will affect every employee.', 'The new policy will affect on every employee.', 'The new policy will effect on every employee.'], c: 1, why: '“Affect” is the verb meaning to influence; “effect” as a verb means to bring about, which does not fit here. Also note that “affect” takes a direct object — “affect on” is always wrong.' }
                        ]
                    })}
            `},
            {
                id: 'comprehension',
                title: '2. Reading Comprehension',
                keywords: 'passage main idea inference tone vocabulary in context technical passage',
                body: () => head('comprehension') + `
                    <p>Usually a single short passage carrying two or three questions. The passages are often
                       technical or scientific, which suits an engineering or science background.</p>

                    ${U.callout('Read the questions first', `
                        Scan the questions before the passage. You then read with a purpose and can stop as soon as
                        you have what you need, instead of absorbing the whole passage and then hunting back through it.
                        On a two-question passage this alone saves 60–90 seconds.`, 'tip')}

                    ${U.table(['Question type', 'How to attack it'], [
                        ['Main idea / best title', 'Usually contained in the first or last sentence. Reject options that are true but cover only one paragraph'],
                        ['Inference', 'Must follow from the passage. If it needs outside knowledge, it is wrong'],
                        ['Vocabulary in context', 'Substitute each option into the sentence and read it aloud mentally'],
                        ['Author\'s tone', 'Look at adjectives and adverbs — they carry the attitude, not the facts'],
                        ['Specific detail', 'Locate the exact line. Never answer from memory of the passage']
                    ])}

                    ${U.trap(`The most attractive wrong answer is the one that is <b>true in the real world but not stated in the
                              passage</b>. Comprehension tests what the author said, not what is factually correct.
                              If you cannot point to the line, it is not the answer.`)}

                    ${U.callout('Watch the absolutes',
                        `Options containing <i>always</i>, <i>never</i>, <i>all</i>, <i>none</i> or <i>only</i> are usually wrong,
                         because passages rarely make absolute claims. Options with <i>may</i>, <i>often</i>, <i>generally</i>
                         or <i>suggests</i> are more frequently correct.`, 'info')}

                    ${rcPlayer()}

                    ${IX.drill({
                        title: 'A comprehension set in the exam format',
                        note: 'Read the passage once, then answer all three. Every answer must be traceable to a specific line.<br><br><i>Quantum computers exploit superposition to hold many states at once, which in principle allows certain problems to be solved far faster than any classical machine can manage. In practice, however, quantum states are extremely fragile: interaction with the surrounding environment causes decoherence within microseconds, destroying the computation. Most current research is therefore directed less at building larger machines than at error correction. Until that problem is solved, claims of imminent commercial advantage should be treated with caution.</i>',
                        questions: [
                            { tag: 'Main idea', q: 'The passage is primarily concerned with:', a: ['Explaining how superposition works', 'The practical obstacles limiting quantum computing', 'Arguing that quantum computers will never be built', 'Comparing quantum and classical algorithms'], c: 1, why: 'The bulk of the passage is about fragility, decoherence, error correction and caution — obstacles. Option A covers only the first clause, and option C is far stronger than anything the author says. Main-idea options that describe only one sentence are the standard trap.' },
                            { tag: 'Detail', q: 'According to the passage, most current research is directed at:', a: ['Building larger machines', 'Error correction', 'Reducing cost', 'Commercial applications'], c: 1, why: 'The passage states research is directed "less at building larger machines than at error correction". Option A is explicitly the thing being de-emphasised — reversing a comparison is a favourite way of building a wrong option.' },
                            { tag: 'Tone', q: 'The author\u2019s attitude towards claims of imminent commercial advantage is best described as:', a: ['Enthusiastic', 'Sceptical', 'Hostile', 'Indifferent'], c: 1, why: 'The final sentence advises that such claims "should be treated with caution" — that is scepticism, not hostility. Tone questions are almost always won by finding the one evaluative word; here it is "caution", which is measured rather than aggressive.' },
                            { tag: 'Inference', q: 'Which of the following can be inferred from the passage?', a: ['Quantum computers are faster than classical computers for all problems', 'Decoherence is caused by isolation from the environment', 'A quantum computer must be shielded from its environment to be useful', 'Error correction has already been solved'], c: 2, why: 'If environmental interaction causes decoherence, then isolation must be necessary — that follows directly. Option A over-generalises ("certain problems", not all), option B reverses the cause, and option D contradicts the final sentence.' }
                        ]
                    })}

                    ${U.exam(`Two or three questions per paper, usually from a single short passage. Budget under three
                              minutes for the whole set. If a question needs outside knowledge, you have misread it —
                              every answer is somewhere in the text.`)}
            `},
            {
                id: 'grammar',
                title: '3. Basic English Grammar',
                keywords: 'verb form subject verb agreement tense preposition article voice narration',
                body: () => head('grammar') + `
                    <p>The syllabus names three areas specifically: <b>correct forms of verbs, prepositions and articles</b>.
                       Concentrate there.</p>

                    <h3>3.1 Subject–verb agreement</h3>

                    ${svaWidget()}

                    ${U.table(['Rule', 'Example'], [
                        ['A singular subject takes a singular verb', 'The <b>list</b> of items <b>is</b> on the desk (not <i>are</i> — "list" is the subject)'],
                        ['Subjects joined by <i>and</i> take a plural verb', 'Ram <b>and</b> Shyam <b>are</b> here'],
                        ['With <i>either…or</i> / <i>neither…nor</i>, the verb agrees with the nearer subject', 'Neither the teacher nor the <b>students were</b> present'],
                        ['<i>Each</i>, <i>every</i>, <i>everyone</i>, <i>nobody</i> are singular', '<b>Everyone has</b> submitted the form'],
                        ['Uncountable nouns are singular', 'The <b>news is</b> good · The <b>furniture is</b> new'],
                        ['Some nouns look plural but are singular', '<b>Mathematics is</b> my favourite subject']
                    ])}

                    ${U.trap(`The classic trap inserts a phrase between the subject and the verb:
                              "The <u>box</u> of chocolates <b>is</b> on the table." The subject is <i>box</i>, not <i>chocolates</i>.
                              Mentally delete the intervening phrase before choosing the verb.`)}

                    <h3>3.2 Articles</h3>
                    ${U.table(['Article', 'Use'], [
                        ['a', 'Before a consonant <b>sound</b> — a university, a one-rupee coin, a European'],
                        ['an', 'Before a vowel <b>sound</b> — an hour, an MBA, an honest man'],
                        ['the', 'Specific, previously mentioned, unique things, superlatives, rivers, oceans, mountain ranges'],
                        ['(none)', 'Before proper nouns, abstract nouns in general sense, meals, most languages']
                    ])}
                    ${U.callout('It is about sound, not spelling',
                        `"An hour" takes <i>an</i> because the h is silent and the word begins with a vowel sound.
                         "A university" takes <i>a</i> because it begins with a "yu" consonant sound despite starting with u.
                         Say the word aloud in your head — the ear is more reliable than the rule.`, 'info')}

                    <h3>3.3 Prepositions</h3>
                    ${U.table(['Preposition', 'Used for', 'Example'], [
                        ['in', 'Months, years, cities, countries, long periods', 'in May, in 2027, in Delhi'],
                        ['on', 'Days, dates, surfaces', 'on Monday, on 5 June, on the table'],
                        ['at', 'Exact times, specific points', 'at 6 pm, at the entrance'],
                        ['since', 'A point in time', 'since 2020, since Monday'],
                        ['for', 'A duration', 'for three years, for two hours'],
                        ['between', 'Two things', 'between you and me'],
                        ['among', 'More than two', 'among the five candidates']
                    ])}
                    ${U.table(['Verb', 'Correct preposition', 'Example'], [
                        ['Depend', 'on', 'It depends <b>on</b> the weather'],
                        ['Consist', 'of', 'The team consists <b>of</b> five members'],
                        ['Comply', 'with', 'You must comply <b>with</b> the rules'],
                        ['Differ', 'from (things) / with (people)', 'This differs <b>from</b> that; I differ <b>with</b> you'],
                        ['Superior / Inferior', 'to (never <i>than</i>)', 'This model is superior <b>to</b> the old one'],
                        ['Married', 'to (not <i>with</i>)', 'She is married <b>to</b> a doctor']
                    ])}

                    <h3>3.4 Pronouns, adjectives and adverbs</h3>
                    ${U.table(['Rule', 'Wrong', 'Right'], [
                        ['Use the subject form after "than" when a verb is implied', 'He is taller than me', 'He is taller than I (am)'],
                        ['Use the object form after a preposition', 'Between you and I', 'Between you and me'],
                        ['A pronoun must agree with its antecedent', 'Every student must bring their book', 'Every student must bring his or her book'],
                        ['Adjectives modify nouns; adverbs modify verbs', 'She sings beautiful', 'She sings beautifully'],
                        ['Use "well" for how something is done, "good" for the thing itself', 'He plays good', 'He plays well'],
                        ['Two things take the comparative, three or more the superlative', 'He is the best of the two', 'He is the better of the two']
                    ])}
                    ${U.trap(`Double comparatives \u2014 <i>more better</i>, <i>most easiest</i> \u2014 appear in error-spotting almost every year.
                              Also watch adjectives that are already absolute: <i>unique</i>, <i>perfect</i>, <i>circular</i> cannot be
                              \u201cvery\u201d or \u201cmore\u201d anything.`)}

                    <h3>3.5 Sequence of tenses</h3>
                    ${U.table(['Main clause', 'Subordinate clause must be', 'Example'], [
                        ['Present or future', 'Any tense the sense requires', 'He says that he <b>will</b> come'],
                        ['Past', 'Past or past perfect', 'He said that he <b>would</b> come'],
                        ['Past (earlier action)', 'Past perfect', 'She told me that she <b>had</b> finished'],
                        ['Any tense + universal truth', 'Always present', 'The teacher said that water <b>boils</b> at 100\u00b0C']
                    ])}
                    ${U.tip(`The universal-truth exception is the single most tested item here. \u201cGalileo proved that the earth
                             <b>moves</b> round the sun\u201d \u2014 not \u201cmoved\u201d \u2014 because it is still true.`)}

                    <h3>3.6 Active and passive voice</h3>
                    ${U.callout('The three-step conversion',
                        `<b>1.</b> The object of the active sentence becomes the subject of the passive one.<br>
                         <b>2.</b> The verb becomes <span class="m">the correct form of "be" + past participle</span>, keeping the original tense.<br>
                         <b>3.</b> The original subject moves to the end, introduced by <b>by</b> (and is often dropped if unimportant).<br>
                         <i>Active:</i> The committee approved the plan. \u2192 <i>Passive:</i> The plan was approved by the committee.`, 'info')}
                    ${U.table(['Tense', 'Active', 'Passive'], [
                        ['Simple present', 'He writes a letter', 'A letter <b>is written</b> by him'],
                        ['Present continuous', 'He is writing a letter', 'A letter <b>is being written</b> by him'],
                        ['Present perfect', 'He has written a letter', 'A letter <b>has been written</b> by him'],
                        ['Simple past', 'He wrote a letter', 'A letter <b>was written</b> by him'],
                        ['Past continuous', 'He was writing a letter', 'A letter <b>was being written</b> by him'],
                        ['Past perfect', 'He had written a letter', 'A letter <b>had been written</b> by him'],
                        ['Simple future', 'He will write a letter', 'A letter <b>will be written</b> by him'],
                        ['Modal', 'He can write a letter', 'A letter <b>can be written</b> by him'],
                        ['Imperative', 'Open the door', 'Let the door <b>be opened</b>']
                    ])}
                    ${U.trap(`Perfect continuous tenses have no passive form in normal English \u2014 if an option offers
                              \u201chas been being written\u201d it is a distractor. Also, intransitive verbs (sleep, arrive, die) take no object
                              and therefore cannot be made passive at all.`)}

                    <h3>3.7 Direct and indirect speech</h3>
                    ${U.table(['Change', 'Direct', 'Indirect'], [
                        ['Tense shifts back one step', 'He said, "I am ill"', 'He said that he <b>was</b> ill'],
                        ['Present perfect \u2192 past perfect', 'He said, "I have finished"', 'He said that he <b>had</b> finished'],
                        ['will \u2192 would, can \u2192 could, may \u2192 might', 'She said, "I will go"', 'She said that she <b>would</b> go'],
                        ['now \u2192 then, today \u2192 that day, tomorrow \u2192 the next day', 'He said, "I will come tomorrow"', 'He said he would come <b>the next day</b>'],
                        ['this \u2192 that, here \u2192 there, ago \u2192 before', 'He said, "I met her here"', 'He said he had met her <b>there</b>'],
                        ['Questions: reporting verb \u2192 asked, no question mark', 'He said, "Where is she?"', 'He <b>asked where she was</b>'],
                        ['Yes/no questions take if or whether', 'He said, "Are you ready?"', 'He asked <b>whether</b> I was ready'],
                        ['Commands: reporting verb \u2192 told/ordered + to', 'He said, "Shut the door"', 'He <b>told me to</b> shut the door']
                    ])}
                    ${U.trap(`Two things do <b>not</b> shift back: a universal truth ("He said that honesty <b>is</b> the best policy")
                              and speech reported while the reporting verb is still present or future. Also, indirect questions take
                              <b>statement</b> word order \u2014 \u201che asked where she was\u201d, never \u201che asked where was she\u201d.`)}

                    ${IX.drill({
                        title: 'Grammar — verbs, articles and prepositions, exactly as the syllabus names them',
                        note: 'Two questions per paper, and all three of these areas are explicitly listed in the official NIMCET syllabus.',
                        questions: [
                            { tag: 'Agreement', q: 'Choose the correct sentence:', a: ['Neither of the two answers are correct.', 'Neither of the two answers is correct.', 'Neither of the two answers were correct.', 'Neither of the two answer is correct.'], c: 1, why: '“Neither” is singular, so it takes “is” — the plural “answers” in between is deliberate interference. Option D also breaks “of the two”, which must be followed by a plural noun.' },
                            { tag: 'Tense', q: 'Fill in the blank: She ____ in this college since 2021.', a: ['is teaching', 'has been teaching', 'teaches', 'was teaching'], c: 1, why: '“Since” with an action continuing into the present requires the present perfect continuous: has been teaching. The word “since” is effectively a signpost for the perfect tenses — spot it and the tense is decided.' },
                            { tag: 'Article', q: 'Choose the correct sentence:', a: ['He is an university student who waited for a hour.', 'He is a university student who waited for an hour.', 'He is a university student who waited for a hour.', 'He is an university student who waited for an hour.'], c: 1, why: 'Articles follow the initial <b>sound</b>, not the letter. “University” begins with a “yoo” consonant sound, so it takes “a”; “hour” begins with a silent h and therefore a vowel sound, so it takes “an”.' },
                            { tag: 'Preposition', q: 'Choose the correct sentence:', a: ['This model is superior than the previous one.', 'This model is superior to the previous one.', 'This model is superior from the previous one.', 'This model is more superior than the previous one.'], c: 1, why: 'Latin comparatives — superior, inferior, senior, junior, prior, preferable — always take “to” and never “than”. Option D adds a second error: “superior” is already comparative, so “more superior” is redundant.' }
                        ]
                    })}
            `},
            {
                id: 'usage',
                title: '4. Sentence Correction & Technical Writing',
                keywords: 'error spotting sentence improvement idiom phrase para jumble fill in the blanks technical writing',
                body: () => head('usage') + `
                    <p>Error-spotting and sentence-improvement formats, plus the "technical writing" area named
                       in the official syllabus.</p>

                    ${errorWidget()}

                    ${U.callout('A checklist for error-spotting', `
                        Run these in order on any sentence:<br>
                        <b>1.</b> Does the verb agree with the real subject?<br>
                        <b>2.</b> Is the tense consistent across the sentence?<br>
                        <b>3.</b> Is the right preposition used with that verb?<br>
                        <b>4.</b> Are the articles correct?<br>
                        <b>5.</b> Does every pronoun clearly refer to one noun?<br>
                        <b>6.</b> Are items in a list in parallel form?<br>
                        <b>7.</b> Is any word redundant?`, 'info')}

                    <h3>4.1 Fill in the blanks — single and double</h3>
                    <p>Named as its own format in the syllabus. One or two blanks in a sentence, four option sets, and the
                       answer is decided by <b>context and collocation</b>, not by which word sounds cleverest.</p>
                    ${U.callout('The method that works under time pressure',
                        `<b>1. Read the whole sentence first</b> and predict your own word before looking at the options. If your
                         prediction matches one option, it is almost always right.<br>
                         <b>2. Find the signpost.</b> Words like <i>although, despite, however, yet</i> signal a <b>contrast</b>;
                         <i>because, therefore, since, hence</i> signal <b>cause</b>; <i>moreover, and, also</i> signal <b>continuation</b>.
                         The signpost tells you the direction of the blank before you read a single option.<br>
                         <b>3. For double blanks, solve the easier blank first</b> and eliminate every option whose word for that
                         blank fails. Usually only one or two options survive, and the second blank then decides between them.`, 'info')}
                    ${U.worked('Although the scheme was ____ in principle, its ____ proved impossible.', [
                        '\u201cAlthough\u201d signals a contrast, so the two blanks must pull in opposite directions \u2014 something good, then something failing.',
                        'Second blank first: it is a noun paired with \u201cproved impossible\u201d, so it must mean <i>carrying it out</i> \u2014 <b>implementation</b>.',
                        'First blank must then be positive: <b>sound</b> or <b>admirable</b>.',
                        'Only the option pairing a positive adjective with \u201cimplementation\u201d survives.'
                    ], '\u201csound \u2026 implementation\u201d')}
                    ${U.tip(`Test your answer by reading the completed sentence back. If it needs a mental adjustment to make sense,
                             it is wrong \u2014 the correct fill always reads naturally on the first pass.`)}
                    ${U.trap(`Do not choose a word only because it is unfamiliar or impressive. The examiner rewards the word that
                              <b>fits the grammar and the direction of the sentence</b>; hard vocabulary is often placed there as a distractor.`)}

                    <h3>4.2 Redundancy — very commonly tested</h3>
                    ${U.table(['Incorrect (redundant)', 'Correct'], [
                        ['Return back', 'Return'],
                        ['Repeat again', 'Repeat'],
                        ['Free gift', 'Gift'],
                        ['New innovation', 'Innovation'],
                        ['Advance planning', 'Planning'],
                        ['Each and every', 'Each <i>or</i> every'],
                        ['Reason is because', 'Reason is that'],
                        ['Cooperate together', 'Cooperate']
                    ])}

                    <h3>4.3 Parallelism</h3>
                    ${U.callout('Items in a list must share a form',
                        `✗ "She likes reading, to swim and cycling."<br>
                         ✓ "She likes reading, swimming and cycling."<br>
                         Once the first item sets the pattern, every subsequent item must match it.`, 'trap')}

                    <h3>4.4 Common idioms</h3>
                    ${U.table(['Idiom', 'Meaning'], [
                        ['At one\'s wits\' end', 'Completely puzzled, out of ideas'],
                        ['A blessing in disguise', 'Something good that seemed bad at first'],
                        ['Bite the bullet', 'To endure something unpleasant'],
                        ['Call it a day', 'To stop working on something'],
                        ['Hit the nail on the head', 'To be exactly right'],
                        ['Let the cat out of the bag', 'To reveal a secret'],
                        ['Once in a blue moon', 'Very rarely'],
                        ['Turn a blind eye', 'To deliberately ignore']
                    ])}

                    <h3>4.5 Technical writing</h3>
                    <p>Named explicitly in the syllabus. Questions test the conventions of clear factual writing:</p>
                    <ul>
                        <li><b>Clarity over elegance</b> — the goal is to be understood once, not admired.</li>
                        <li><b>Prefer the active voice</b> unless the actor is genuinely irrelevant.</li>
                        <li><b>One idea per sentence</b>; avoid subordinate clauses stacked three deep.</li>
                        <li><b>Define an abbreviation on first use</b>, then use the short form consistently.</li>
                        <li><b>Be precise with quantities</b> — "reduced by 12%" beats "reduced significantly".</li>
                        <li><b>Consistent terminology</b> — do not alternate between synonyms for the same object.</li>
                    </ul>

                    ${U.callout('Para jumbles — find the opener first',
                        `The opening sentence introduces a subject by full name and contains no pronouns referring
                         backwards ("this", "it", "such", "these"). Sentences beginning with those words can never be first.
                         Then look for chronological markers and connectors (however, therefore, moreover) to chain the rest.`, 'tip')}

                    ${IX.drill({
                        title: 'Sentence correction — run the seven-point checklist on each',
                        note: 'Two questions per paper. Check one thing at a time in the fixed order: agreement, tense, preposition, article, pronoun, parallelism, redundancy.',
                        questions: [
                            { tag: 'Redundancy', q: 'Identify the part containing the error: "The committee (A) / discussed about (B) / the new proposal (C) / at length. (D)"', a: ['A', 'B', 'C', 'D'], c: 1, why: '"Discuss" is already transitive and means "to talk about", so "discuss about" is redundant — it should simply be "discussed the new proposal". The same trap appears with "return back", "repeat again" and "enter into" (a room).' },
                            { tag: 'Parallelism', q: 'Choose the correct sentence:', a: ['She likes reading, to write and painting.', 'She likes reading, writing and painting.', 'She likes to read, writing and to paint.', 'She likes read, write and paint.'], c: 1, why: 'Items joined in a list must share the same grammatical form. Option B keeps all three as gerunds. Mixing infinitives and gerunds, as in A and C, is the classic parallelism error.' },
                            { tag: 'Correlative', q: 'Fill in the blank: No sooner had he entered the hall ____ the lights went out.', a: ['when', 'then', 'than', 'that'], c: 2, why: 'The fixed pairs are "No sooner … than", "Hardly … when" and "Scarcely … when". Swapping "than" and "when" between these pairs is one of the most repeated errors in the section — memorise them as three units.' },
                            { tag: 'Modifier', q: 'Choose the correct sentence:', a: ['Walking down the road, the trees looked beautiful.', 'Walking down the road, I thought the trees looked beautiful.', 'Walking down the road, the beauty of the trees was evident.', 'The trees looked beautiful, walking down the road.'], c: 1, why: 'An introductory participial phrase must modify the subject that immediately follows it. In options A, C and D the trees appear to be doing the walking — a dangling modifier. Only B supplies a subject that can actually walk.' }
                        ]
                    })}

                    ${U.exam(`Two questions per paper. Error-spotting is the most mechanical topic in the whole English
                              section — the checklist above resolves almost every item without needing to "hear" whether
                              a sentence sounds right.`)}
            `}
        ],

        quiz: [
            { q: 'Choose the synonym of EPHEMERAL:', a: ['Everlasting', 'Short-lived', 'Enormous', 'Delicate'], c: 1, why: 'Ephemeral means lasting for a very short time.' },
            { q: 'Choose the antonym of CANDID:', a: ['Honest', 'Frank', 'Evasive', 'Blunt'], c: 2, why: 'Candid means frank and straightforward; evasive is its opposite.' },
            { q: 'The box of chocolates ___ on the table.', a: ['are', 'is', 'were', 'have been'], c: 1, why: 'The subject is "box" (singular), not "chocolates". Intervening phrases do not change the subject.' },
            { q: 'He has been working here ___ 2019.', a: ['for', 'since', 'from', 'during'], c: 1, why: '"Since" is used with a point in time; "for" is used with a duration.' },
            { q: 'Choose the correct article: She is ___ honest woman.', a: ['a', 'an', 'the', 'no article'], c: 1, why: 'The h in "honest" is silent, so the word begins with a vowel sound and takes "an".' },
            { q: 'One who speaks many languages is called a:', a: ['Polyglot', 'Linguist', 'Philologist', 'Orator'], c: 0, why: 'A polyglot is a person who knows and can use several languages.' },
            { q: 'Identify the error: "He returned back from Delhi yesterday."', a: ['He', 'returned back', 'from Delhi', 'yesterday'], c: 1, why: '"Return" already means to come back, so "returned back" is redundant.' },
            { q: 'Neither the manager nor the employees ___ present.', a: ['was', 'is', 'were', 'has been'], c: 2, why: 'With neither…nor, the verb agrees with the nearer subject — "employees" is plural.' },
            { q: 'The idiom "a blessing in disguise" means:', a: ['A hidden threat', 'Something good that first seemed bad', 'A religious ceremony', 'An unexpected gift'], c: 1, why: 'It describes a misfortune that eventually turns out to be beneficial.' },
            { q: 'Choose the correctly spelt word:', a: ['Occurence', 'Occurrance', 'Occurrence', 'Ocurrence'], c: 2, why: 'The correct spelling is "occurrence" — double c, double r, ending in -ence.' },
            { q: 'This model is superior ___ the previous one.', a: ['than', 'to', 'from', 'over'], c: 1, why: 'Superior, inferior, senior, junior and prior all take "to", never "than".' },
            { q: 'Which sentence maintains parallelism?', a: ['She likes reading, to swim and cycling', 'She likes to read, swimming and to cycle', 'She likes reading, swimming and cycling', 'She likes read, swim and cycling'], c: 2, why: 'All three items use the same -ing form, so the structure is parallel.' },
            { q: 'In a comprehension passage, an option is "true in reality but not stated in the passage". It is:', a: ['Correct, since it is true', 'Incorrect, because comprehension tests only the passage', 'Correct if it matches the tone', 'Correct if it is the main idea'], c: 1, why: 'Comprehension questions test only what the author stated or implied — outside knowledge is a trap.' },
            { q: 'Choose the word meaning "present everywhere":', a: ['Omnipotent', 'Omniscient', 'Ubiquitous', 'Unanimous'], c: 2, why: 'Ubiquitous (and omnipresent) means existing everywhere at once. Omnipotent is all-powerful; omniscient is all-knowing.' }
        ]
    });
})();
