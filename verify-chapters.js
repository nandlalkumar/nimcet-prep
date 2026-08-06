/* Structural check for the chapter question banks. Run: node verify-chapters.js */
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'js', 'chapters');
const syllabusSrc = fs.readFileSync(path.join(__dirname, 'js', 'syllabus.js'), 'utf8');

const registered = [];
global.window = {
    NIMCET: {
        sectionById: () => null,
        searchIndex: [],
        registerChapterTest: (cfg) => registered.push(cfg)
    }
};

const files = fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort();
for (const f of files) require(path.join(dir, f));

let total = 0, problems = 0;
const report = [];

for (const p of registered) {
    const q = p.questions || [];
    const bad = {
        optsNot4: q.filter(x => !Array.isArray(x.a) || x.a.length !== 4).length,
        idxNot0: q.filter(x => x.c !== 0).length,
        noWhy: q.filter(x => !x.why).length,
        noStem: q.filter(x => !x.q).length,
        dupOpts: q.filter(x => new Set(x.a.map(o => String(o).trim().toLowerCase())).size !== 4).length,
        dupStems: q.length - new Set(q.map(x => x.q)).size,
        blankOpt: q.filter(x => x.a.some(o => o === null || String(o).trim() === '')).length
    };
    const errs = Object.entries(bad).filter(([, v]) => v > 0);
    total += q.length;
    if (errs.length || q.length !== 100) problems++;
    report.push(
        `${(p.section + '/' + p.unit).padEnd(26)} ${String(q.length).padStart(4)} Q  ` +
        (q.length === 100 && !errs.length ? 'clean' : 'ISSUES: ' + (q.length !== 100 ? `count=${q.length} ` : '') + errs.map(([k, v]) => `${k}=${v}`).join(' '))
    );
}

console.log(report.join('\n'));
console.log(`\nchapters=${registered.length}  questions=${total}  chaptersWithIssues=${problems}`);

// Every syllabus unit must have a chapter test.
const unitIds = [...syllabusSrc.matchAll(/id: '([a-z]+)', name: '/g)].map(m => m[1]);
const covered = new Set(registered.map(r => r.unit));
const missing = unitIds.filter(u => !covered.has(u));
console.log(missing.length ? `MISSING UNITS: ${missing.join(', ')}` : 'every syllabus unit has a chapter test');
