/* ===========================================================
   NIMCET Prep 2027 — Course: Computer Awareness
   20 of 120 questions. Smallest syllabus, highest marks/hour.
   =========================================================== */
(function () {
    const App = window.NIMCET;
    const U = App.UI;
    const IX = App.IX;
    const r = IX.svg.r;
    const svg = (inner, w = 620, h = 330) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

    const head = (unitId) => {
        const u = App.sectionById('computer').units.find(x => x.id === unitId);
        return `<div class="wt-ribbon">
            <span>📊 Expect <b>~${u.q} questions</b> (~${App.unitMarks(u)} marks)</span>
            <span>Priority: <span class="prio ${u.priority}">${u.priority}</span></span>
            <span>Suggested study time: <b>~${u.hours} h</b></span>
        </div>`;
    };

    /* ---------- shared SVG bits ---------- */
    const box = (x, y, w, h, label, sub, on) => `
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7"
              fill="${on ? '#4f46e5' : '#f8fafc'}" stroke="${on ? '#4f46e5' : '#cbd5e1'}" stroke-width="2"/>
        <text x="${x + w / 2}" y="${y + (sub ? h / 2 - 2 : h / 2 + 5)}" text-anchor="middle" font-size="14" font-weight="700"
              fill="${on ? '#fff' : '#334155'}">${label}</text>
        ${sub ? `<text x="${x + w / 2}" y="${y + h / 2 + 14}" text-anchor="middle" font-size="10.5"
              fill="${on ? '#e0e7ff' : '#64748b'}">${sub}</text>` : ''}`;

    /* ===================================================================
       1. CPU instruction-cycle player
       =================================================================== */
    const CPU_BOXES = {
        mem: { x: 24, y: 92, w: 132, h: 132, label: 'MAIN MEMORY', sub: 'instructions + data' },
        pc: { x: 240, y: 60, w: 92, h: 44, label: 'PC', sub: 'next address' },
        ir: { x: 356, y: 60, w: 92, h: 44, label: 'IR', sub: 'current instr.' },
        cu: { x: 240, y: 126, w: 92, h: 50, label: 'CU', sub: 'decode' },
        alu: { x: 356, y: 126, w: 92, h: 50, label: 'ALU', sub: 'compute' },
        acc: { x: 240, y: 198, w: 208, h: 44, label: 'ACCUMULATOR', sub: 'result' }
    };
    const CPU_STAGES = [
        {
            name: 'Fetch', on: ['pc', 'mem', 'ir'], from: 'mem', to: 'ir',
            desc: 'The address in the <b>PC</b> goes onto the address bus. Memory returns the instruction, which is loaded into the <b>IR</b>. The PC then increments to point at the next instruction.'
        },
        {
            name: 'Decode', on: ['ir', 'cu'], from: 'ir', to: 'cu',
            desc: 'The <b>Control Unit</b> reads the opcode in the IR, works out which operation is wanted, and identifies where the operands live (this is where the addressing mode is resolved).'
        },
        {
            name: 'Execute', on: ['cu', 'alu', 'acc'], from: 'cu', to: 'alu',
            desc: 'The CU raises the control signals that drive the <b>ALU</b>. The arithmetic or logic operation is performed and the result lands in the <b>accumulator</b>.'
        },
        {
            name: 'Store', on: ['acc', 'mem'], from: 'acc', to: 'mem',
            desc: 'The result is written back to a register or out to <b>memory</b> over the data bus. The cycle then restarts with the address now held in the PC.'
        }
    ];
    const cpuCyclePlayer = () => IX.player({
        title: 'The fetch–decode–execute cycle, one stage at a time',
        badge: 'Animation',
        wide: true,
        steps: 23,
        fps: 4,
        loop: true,
        controls: [],
        frame: (t) => {
            const si = Math.min(3, Math.floor(t / 6));
            const p = (t % 6) / 5;
            const S = CPU_STAGES[si];
            const c = k => ({ x: CPU_BOXES[k].x + CPU_BOXES[k].w / 2, y: CPU_BOXES[k].y + CPU_BOXES[k].h / 2 });
            const a = c(S.from), b = c(S.to);
            const px = a.x + (b.x - a.x) * p, py = a.y + (b.y - a.y) * p;

            let inner = `<rect x="212" y="34" width="264" height="228" rx="12" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="7 5"/>
                <text x="344" y="26" text-anchor="middle" font-size="12" font-weight="700" fill="#64748b" letter-spacing="1.5">C P U</text>`;
            // buses
            inner += `<line x1="156" y1="128" x2="212" y2="128" stroke="#cbd5e1" stroke-width="9" stroke-linecap="round"/>
                <text x="184" y="118" text-anchor="middle" font-size="9" fill="#64748b">addr</text>
                <line x1="156" y1="190" x2="212" y2="190" stroke="#cbd5e1" stroke-width="9" stroke-linecap="round"/>
                <text x="184" y="212" text-anchor="middle" font-size="9" fill="#64748b">data</text>`;
            Object.keys(CPU_BOXES).forEach(k => {
                const B = CPU_BOXES[k];
                inner += box(B.x, B.y, B.w, B.h, B.label, B.sub, S.on.indexOf(k) >= 0);
            });
            // travelling packet
            inner += `<line x1="${r(a.x)}" y1="${r(a.y)}" x2="${r(b.x)}" y2="${r(b.y)}" stroke="#f79009" stroke-width="2" stroke-dasharray="5 4" opacity=".55"/>
                <circle cx="${r(px)}" cy="${r(py)}" r="9" fill="#f79009" opacity=".28"/>
                <circle cx="${r(px)}" cy="${r(py)}" r="5.5" fill="#f79009"/>`;
            // stage strip
            CPU_STAGES.forEach((s, i) => {
                const x = 40 + i * 138;
                inner += `<rect x="${x}" y="282" width="126" height="30" rx="15"
                    fill="${i === si ? '#4f46e5' : '#eef2ff'}" stroke="${i === si ? '#4f46e5' : '#c7d2fe'}"/>
                    <text x="${x + 63}" y="302" text-anchor="middle" font-size="13" font-weight="700"
                          fill="${i === si ? '#fff' : '#4f46e5'}">${i + 1}. ${s.name}</text>`;
                if (i < 3) inner += `<text x="${x + 132}" y="302" text-anchor="middle" font-size="13" fill="#94a3b8">›</text>`;
            });

            return {
                viz: svg(inner, 620, 322),
                timeLabel: `${S.name} (${si + 1}/4)`,
                metrics: [
                    { num: S.name, lbl: 'Stage' },
                    { num: `${si + 1}/4`, lbl: 'Step' },
                    { num: S.from.toUpperCase(), lbl: 'Source' },
                    { num: S.to.toUpperCase(), lbl: 'Destination' }
                ],
                caption: S.desc
            };
        }
    });

    /* ===================================================================
       2. Base converter — place-value ladder
       =================================================================== */
    const baseWidget = () => IX.widget({
        title: 'Base converter — watch the place values do the work',
        badge: 'Interactive',
        wide: true,
        controls: [
            { id: 'n', type: 'range', label: 'Decimal value', min: 0, max: 255, step: 1, value: 173 },
            { id: 'grp', type: 'select', label: 'Grouping shown', value: 'hex', options: [{ value: 'hex', label: 'Groups of 4 bits → hex' }, { value: 'oct', label: 'Groups of 3 bits → octal' }] }
        ],
        render: (v) => {
            const n = Math.round(v.n);
            const bits = n.toString(2).padStart(8, '0').split('').map(Number);
            const hex = n.toString(16).toUpperCase().padStart(2, '0');
            const oct = n.toString(8);
            const g = v.grp;
            const size = g === 'hex' ? 4 : 3;

            let inner = '<text x="310" y="24" text-anchor="middle" font-size="12.5" fill="#64748b">8-bit binary — each column is a power of 2</text>';
            const bw = 62, x0 = 22, yb = 48;
            bits.forEach((b, i) => {
                const x = x0 + i * (bw + 8);
                const w = Math.pow(2, 7 - i);
                inner += `<rect x="${x}" y="${yb}" width="${bw}" height="52" rx="6"
                    fill="${b ? '#4f46e5' : '#f8fafc'}" stroke="${b ? '#4f46e5' : '#cbd5e1'}" stroke-width="2"/>
                    <text x="${x + bw / 2}" y="${yb + 34}" text-anchor="middle" font-size="24" font-weight="700"
                          fill="${b ? '#fff' : '#94a3b8'}">${b}</text>
                    <text x="${x + bw / 2}" y="${yb - 8}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#64748b">${w}</text>
                    <text x="${x + bw / 2}" y="${yb + 70}" text-anchor="middle" font-size="12" font-weight="700"
                          fill="${b ? '#4f46e5' : '#cbd5e1'}">${b ? '+' + w : '0'}</text>`;
            });
            inner += `<text x="310" y="140" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">
                sum of the highlighted place values = ${n}</text>`;

            // grouping bands
            const groups = [];
            const bs = bits.join('');
            const pad = (size - (bs.length % size)) % size;
            const padded = '0'.repeat(pad) + bs;
            for (let i = 0; i < padded.length; i += size) groups.push(padded.slice(i, i + size));
            const gy = 176, gw = 96;
            const gx0 = 310 - (groups.length * (gw + 12) - 12) / 2;
            inner += `<text x="310" y="166" text-anchor="middle" font-size="12.5" fill="#64748b">
                group the bits ${size} at a time from the right → each group is one ${g === 'hex' ? 'hex' : 'octal'} digit</text>`;
            groups.forEach((grp, i) => {
                const x = gx0 + i * (gw + 12);
                const d = parseInt(grp, 2).toString(g === 'hex' ? 16 : 8).toUpperCase();
                inner += `<rect x="${r(x)}" y="${gy}" width="${gw}" height="40" rx="6" fill="#eef2ff" stroke="#c7d2fe" stroke-width="2"/>
                    <text x="${r(x + gw / 2)}" y="${gy + 26}" text-anchor="middle" font-size="17" font-weight="700"
                          font-family="monospace" fill="#4f46e5">${grp}</text>
                    <text x="${r(x + gw / 2)}" y="${gy + 66}" text-anchor="middle" font-size="24" font-weight="700" fill="#12b76a">${d}</text>
                    <line x1="${r(x + gw / 2)}" y1="${gy + 44}" x2="${r(x + gw / 2)}" y2="${gy + 50}" stroke="#94a3b8" stroke-width="2"/>`;
            });
            inner += `<text x="310" y="284" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">
                ${n}<tspan font-size="11" dy="4">10</tspan><tspan dy="-4"> = </tspan>${bits.join('')}<tspan font-size="11" dy="4">2</tspan><tspan dy="-4"> = </tspan>${oct}<tspan font-size="11" dy="4">8</tspan><tspan dy="-4"> = </tspan>${hex}<tspan font-size="11" dy="4">16</tspan></text>`;

            return {
                viz: svg(inner, 620, 300),
                metrics: [
                    { num: String(n), lbl: 'Decimal' },
                    { num: bits.join(''), lbl: 'Binary' },
                    { num: oct, lbl: 'Octal' },
                    { num: hex + 'H', lbl: 'Hex' }
                ],
                caption: `Never convert binary → decimal → hex. Go directly: group the bits in ${size}s from the right and read each group off. That is the whole reason octal and hexadecimal exist.`
            };
        }
    });

    /* ===================================================================
       3. Two's complement explorer
       =================================================================== */
    const twosWidget = () => IX.widget({
        title: 'Signed integers — sign-magnitude vs 1\'s vs 2\'s complement',
        badge: 'Interactive',
        wide: true,
        controls: [
            { id: 'n', type: 'range', label: 'Value', min: -128, max: 127, step: 1, value: -20 }
        ],
        render: (v) => {
            const n = Math.round(v.n);
            const mag = Math.abs(n);
            const magB = mag.toString(2).padStart(7, '0');
            const sm = (n < 0 ? '1' : '0') + magB;
            const ones = n < 0 ? sm.split('').map((b, i) => i === 0 ? '1' : (b === '0' ? '1' : '0')).join('') : sm;
            const two = ((n >>> 0) & 0xFF).toString(2).padStart(8, '0');
            const rows = [
                ['Sign-magnitude', sm, 'bit 7 = sign, bits 6-0 = magnitude'],
                ['1\'s complement', ones, 'flip every bit of the positive form'],
                ['2\'s complement', two, 'flip every bit, then add 1']
            ];
            let inner = '';
            rows.forEach((row, ri) => {
                const y = 34 + ri * 84;
                const hot = ri === 2;
                inner += `<text x="20" y="${y + 4}" font-size="13.5" font-weight="700" fill="${hot ? '#4f46e5' : '#334155'}">${row[0]}</text>
                    <text x="20" y="${y + 22}" font-size="11" fill="#94a3b8">${row[2]}</text>`;
                row[1].split('').forEach((b, i) => {
                    const x = 236 + i * 46;
                    const sign = i === 0;
                    inner += `<rect x="${x}" y="${y - 14}" width="40" height="44" rx="5"
                        fill="${b === '1' ? (hot ? '#4f46e5' : '#c7d2fe') : '#f8fafc'}"
                        stroke="${sign ? '#e2231a' : '#cbd5e1'}" stroke-width="${sign ? 2.5 : 1.5}"/>
                        <text x="${x + 20}" y="${y + 15}" text-anchor="middle" font-size="19" font-weight="700"
                              font-family="monospace" fill="${b === '1' ? (hot ? '#fff' : '#3730a3') : '#94a3b8'}">${b}</text>`;
                });
            });
            inner += `<text x="256" y="16" font-size="10.5" font-weight="700" fill="#e2231a">sign bit</text>
                <rect x="18" y="286" width="584" height="34" rx="8" fill="#eef2ff"/>
                <text x="310" y="308" text-anchor="middle" font-size="13.5" font-weight="700" fill="#3730a3">
                    2's complement value = −128·b₇ + 64·b₆ + 32·b₅ + 16·b₄ + 8·b₃ + 4·b₂ + 2·b₁ + 1·b₀ = ${n}</text>`;

            return {
                viz: svg(inner, 620, 328),
                metrics: [
                    { num: String(n), lbl: 'Decimal' },
                    { num: two, lbl: "2's complement" },
                    { num: n < 0 ? '1' : '0', lbl: 'Sign bit' },
                    { num: '−128…+127', lbl: '8-bit range' }
                ],
                caption: n === 0
                    ? 'Zero is the giveaway: sign-magnitude and 1\'s complement both have TWO representations of zero (+0 and −0). Two\'s complement has exactly one, which is why every real machine uses it.'
                    : `Only 2's complement lets the same adder circuit handle both signs, and it is the only one of the three with a single zero. Note the asymmetric range: ${'−128 to +127'}, not −127 to +127.`
            };
        }
    });

    /* ===================================================================
       4. Memory hierarchy
       =================================================================== */
    const MEM_TIERS = [
        { id: 'reg', name: 'Registers', speed: '< 1 ns', size: '~1 KB', cost: 'Highest', vol: 'Volatile', note: 'Inside the CPU itself. A handful of them, addressed directly by the instruction.' },
        { id: 'l1', name: 'Cache (L1/L2/L3)', speed: '1–20 ns', size: '32 KB – 32 MB', cost: 'Very high', vol: 'Volatile', note: 'SRAM. Holds recently used data so the CPU does not stall waiting on RAM. Uses flip-flops, needs no refresh.' },
        { id: 'ram', name: 'Main memory (RAM)', speed: '50–100 ns', size: '4–64 GB', cost: 'Moderate', vol: 'Volatile', note: 'DRAM. One capacitor + one transistor per bit, so it is cheap and dense but must be refreshed thousands of times a second.' },
        { id: 'ssd', name: 'Secondary storage', speed: '50 µs – 10 ms', size: '256 GB – 8 TB', cost: 'Low', vol: 'Non-volatile', note: 'SSD or hard disk. Survives power-off. Access is measured in microseconds or milliseconds — a million times slower than a register.' },
        { id: 'tape', name: 'Tertiary / archival', speed: 'seconds', size: 'Unlimited', cost: 'Lowest', vol: 'Non-volatile', note: 'Magnetic tape and optical media. Sequential access only, used for backup.' }
    ];
    const memoryWidget = () => IX.widget({
        title: 'The memory hierarchy — speed, size and cost trade off together',
        badge: 'Interactive',
        controls: [
            { id: 'lvl', type: 'select', label: 'Highlight level', value: 'ram', options: MEM_TIERS.map(t => ({ value: t.id, label: t.name })) }
        ],
        render: (v) => {
            const idx = MEM_TIERS.findIndex(t => t.id === v.lvl);
            const T = MEM_TIERS[idx];
            const top = 34, th = 46, cx = 300;
            let inner = '';
            MEM_TIERS.forEach((t, i) => {
                const y = top + i * (th + 6);
                const wTop = 120 + i * 78, wBot = 120 + (i + 1) * 78;
                const on = i === idx;
                inner += `<path d="M${cx - wTop / 2},${y} L${cx + wTop / 2},${y} L${cx + wBot / 2},${y + th} L${cx - wBot / 2},${y + th} z"
                    fill="${on ? '#4f46e5' : '#f1f5f9'}" stroke="${on ? '#4f46e5' : '#cbd5e1'}" stroke-width="2"/>
                    <text x="${cx}" y="${y + 21}" text-anchor="middle" font-size="13.5" font-weight="700"
                          fill="${on ? '#fff' : '#334155'}">${t.name}</text>
                    <text x="${cx}" y="${y + 37}" text-anchor="middle" font-size="11"
                          fill="${on ? '#e0e7ff' : '#64748b'}">${t.speed} · ${t.size} · ${t.vol}</text>`;
            });
            inner += `<text x="26" y="46" font-size="11.5" font-weight="700" fill="#12b76a">FASTEST</text>
                <text x="26" y="62" font-size="11.5" font-weight="700" fill="#12b76a">SMALLEST</text>
                <text x="26" y="78" font-size="11.5" font-weight="700" fill="#12b76a">DEAREST/BYTE</text>
                <text x="512" y="288" font-size="11.5" font-weight="700" fill="#f79009">SLOWEST</text>
                <text x="512" y="304" font-size="11.5" font-weight="700" fill="#f79009">BIGGEST</text>
                <text x="512" y="320" font-size="11.5" font-weight="700" fill="#f79009">CHEAPEST/BYTE</text>
                <line x1="46" y1="96" x2="46" y2="300" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5 4"/>`;
            return {
                viz: svg(inner, 620, 330),
                metrics: [
                    { num: T.speed, lbl: 'Access time' },
                    { num: T.size, lbl: 'Typical size' },
                    { num: T.cost, lbl: 'Cost per byte' },
                    { num: T.vol, lbl: 'Volatility' }
                ],
                caption: T.note
            };
        }
    });

    /* ===================================================================
       5. Binary addition, column by column
       =================================================================== */
    const binAddPlayer = () => IX.player({
        title: 'Binary addition — carry propagation, one column at a time',
        badge: 'Animation',
        wide: true,
        steps: 8,
        fps: 1.4,
        loop: true,
        controls: [
            { id: 'a', type: 'range', label: 'A', min: 0, max: 255, step: 1, value: 90 },
            { id: 'b', type: 'range', label: 'B', min: 0, max: 255, step: 1, value: 107 }
        ],
        frame: (t, v) => {
            const A = Math.round(v.a), B = Math.round(v.b);
            const ab = A.toString(2).padStart(8, '0').split('').map(Number);
            const bb = B.toString(2).padStart(8, '0').split('').map(Number);
            const sum = [], car = new Array(9).fill(0);
            for (let i = 7; i >= 0; i--) {
                const s = ab[i] + bb[i] + car[i + 1];
                sum[i] = s % 2;
                car[i] = s > 1 ? 1 : 0;
            }
            const done = Math.min(8, t + 1);            // columns resolved so far, from the right
            const active = 7 - t;                        // column index being worked on
            const bw = 54, x0 = 118, ys = 92;
            const cellX = i => x0 + i * (bw + 6);

            let inner = `<text x="86" y="${ys + 22}" text-anchor="end" font-size="14" font-weight="700" fill="#334155">A</text>
                <text x="86" y="${ys + 82}" text-anchor="end" font-size="14" font-weight="700" fill="#334155">B</text>
                <text x="86" y="${ys + 154}" text-anchor="end" font-size="14" font-weight="700" fill="#12b76a">SUM</text>
                <text x="86" y="${ys - 24}" text-anchor="end" font-size="12" font-weight="700" fill="#f79009">carry</text>`;

            for (let i = 0; i < 8; i++) {
                const x = cellX(i), lit = i >= 8 - done, act = i === active;
                const cell = (y, val, colFill, colTxt) => `
                    <rect x="${x}" y="${y}" width="${bw}" height="40" rx="6" fill="${colFill}"
                          stroke="${act ? '#f79009' : '#cbd5e1'}" stroke-width="${act ? 3 : 1.5}"/>
                    <text x="${x + bw / 2}" y="${y + 28}" text-anchor="middle" font-size="20" font-weight="700"
                          font-family="monospace" fill="${colTxt}">${val}</text>`;
                inner += cell(ys, ab[i], ab[i] ? '#eef2ff' : '#f8fafc', ab[i] ? '#3730a3' : '#94a3b8');
                inner += cell(ys + 58, bb[i], bb[i] ? '#eef2ff' : '#f8fafc', bb[i] ? '#3730a3' : '#94a3b8');
                inner += lit
                    ? cell(ys + 130, sum[i], sum[i] ? '#12b76a' : '#f8fafc', sum[i] ? '#fff' : '#94a3b8')
                    : `<rect x="${x}" y="${ys + 130}" width="${bw}" height="40" rx="6" fill="#fff" stroke="#e2e8f0" stroke-width="1.5" stroke-dasharray="4 4"/>`;
                if (car[i] && i >= 8 - done - 1 && i > 0) {
                    inner += `<text x="${cellX(i - 1) + bw / 2}" y="${ys - 22}" text-anchor="middle" font-size="17"
                        font-weight="700" fill="#f79009">1</text>`;
                }
                inner += `<text x="${x + bw / 2}" y="${ys + 190}" text-anchor="middle" font-size="10.5" fill="#94a3b8">2<tspan font-size="8" dy="-4">${7 - i}</tspan></text>`;
            }
            inner += `<line x1="110" y1="${ys + 122}" x2="600" y2="${ys + 122}" stroke="#334155" stroke-width="2"/>`;
            inner += `<text x="118" y="26" font-size="13" font-weight="700" fill="#0f172a">
                ${A} + ${B} = ${A + B}${A + B > 255 ? '  ← overflows 8 bits, carry-out = 1' : ''}</text>
                <text x="118" y="46" font-size="11.5" fill="#64748b">0+0=0 · 0+1=1 · 1+0=1 · 1+1=0 carry 1 · 1+1+1=1 carry 1</text>`;

            const s = ab[active] + bb[active] + car[active + 1];
            return {
                viz: svg(inner, 620, 300),
                timeLabel: `Column 2^${7 - active}`,
                metrics: [
                    { num: `2^${7 - active}`, lbl: 'Column' },
                    { num: `${ab[active]}+${bb[active]}+${car[active + 1]}`, lbl: 'Bits in' },
                    { num: String(s % 2), lbl: 'Sum bit' },
                    { num: String(s > 1 ? 1 : 0), lbl: 'Carry out' }
                ],
                caption: `Column 2<sup>${7 - active}</sup>: ${ab[active]} + ${bb[active]} + carry-in ${car[active + 1]} = ${s}, which in binary is ${s.toString(2).padStart(2, '0')} — so write ${s % 2} and carry ${s > 1 ? 1 : 0} into the next column to the left.`
            };
        }
    });

    /* ===================================================================
       6. Logic gate + live truth table
       =================================================================== */
    const GATES = {
        and: { n: 'AND', f: (a, b) => a & b, sym: 'A · B', law: 'Output is 1 only when every input is 1.' },
        or: { n: 'OR', f: (a, b) => a | b, sym: 'A + B', law: 'Output is 1 when at least one input is 1.' },
        not: { n: 'NOT', f: (a) => a ? 0 : 1, sym: "A′", law: 'Inverts a single input. The only gate with one input.', one: true },
        nand: { n: 'NAND', f: (a, b) => (a & b) ? 0 : 1, sym: '(A · B)′', law: 'AND followed by an inverter. Universal — every other gate can be built from NANDs alone.' },
        nor: { n: 'NOR', f: (a, b) => (a | b) ? 0 : 1, sym: '(A + B)′', law: 'OR followed by an inverter. Also universal.' },
        xor: { n: 'XOR', f: (a, b) => a ^ b, sym: 'A ⊕ B', law: 'Output is 1 when the inputs DIFFER. This is the sum bit of a half adder.' },
        xnor: { n: 'XNOR', f: (a, b) => (a ^ b) ? 0 : 1, sym: '(A ⊕ B)′', law: 'Output is 1 when the inputs are the SAME — an equality detector.' }
    };
    const gateWidget = () => IX.widget({
        title: 'Logic gates — flip the inputs and watch the truth table',
        badge: 'Interactive',
        wide: true,
        controls: [
            { id: 'g', type: 'select', label: 'Gate', value: 'nand', options: Object.keys(GATES).map(k => ({ value: k, label: GATES[k].n })) },
            { id: 'a', type: 'toggle', label: 'Input A = 1', value: true },
            { id: 'b', type: 'toggle', label: 'Input B = 1', value: false }
        ],
        render: (v) => {
            const G = GATES[v.g];
            const A = v.a ? 1 : 0, B = v.b ? 1 : 0;
            const out = G.one ? G.f(A) : G.f(A, B);
            const bx = 214, by = 92, h = 76;
            const wire = (x1, y1, x2, y2, on) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"
                stroke="${on ? '#12b76a' : '#cbd5e1'}" stroke-width="4" stroke-linecap="round"/>`;
            const dot = (x, y, val) => `<circle cx="${x}" cy="${y}" r="15" fill="${val ? '#12b76a' : '#f1f5f9'}"
                stroke="${val ? '#12b76a' : '#cbd5e1'}" stroke-width="2"/>
                <text x="${x}" y="${y + 6}" text-anchor="middle" font-size="16" font-weight="700"
                      fill="${val ? '#fff' : '#94a3b8'}">${val}</text>`;

            const bubbled = ['nand', 'nor', 'xnor', 'not'].indexOf(v.g) >= 0;
            let shape, outX;
            if (v.g === 'and' || v.g === 'nand') {
                shape = `<path d="M${bx},${by} h30 a${h / 2},${h / 2} 0 0 1 0,${h} h-30 z" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.5"/>`;
                outX = bx + 30 + h / 2;
            } else if (v.g === 'not') {
                shape = `<path d="M${bx},${by} L${bx + 66},${by + h / 2} L${bx},${by + h} z" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.5"/>`;
                outX = bx + 66;
            } else {
                shape = `<path d="M${bx},${by} q26,${h / 2} 0,${h} q52,0 68,-${h / 2} q-16,-${h / 2} -68,-${h / 2} z" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.5"/>`;
                outX = bx + 68;
                if (v.g === 'xor' || v.g === 'xnor') shape = `<path d="M${bx - 11},${by} q26,${h / 2} 0,${h}" fill="none" stroke="#4f46e5" stroke-width="2.5"/>` + shape;
            }

            let inner = wire(96, by + 22, bx, by + 22, A);
            if (!G.one) inner += wire(96, by + h - 22, bx, by + h - 22, B);
            else inner = wire(96, by + h / 2, bx, by + h / 2, A);
            inner += shape;
            if (bubbled) inner += `<circle cx="${outX + 9}" cy="${by + h / 2}" r="8" fill="#fff" stroke="#4f46e5" stroke-width="2.5"/>`;
            inner += wire(outX + (bubbled ? 17 : 0), by + h / 2, 400, by + h / 2, out);
            inner += dot(80, G.one ? by + h / 2 : by + 22, A);
            if (!G.one) inner += dot(80, by + h - 22, B);
            inner += dot(418, by + h / 2, out);
            inner += `<text x="80" y="${(G.one ? by + h / 2 : by + 22) - 24}" text-anchor="middle" font-size="12" font-weight="700" fill="#64748b">A</text>
                ${G.one ? '' : `<text x="80" y="${by + h - 22 + 32}" text-anchor="middle" font-size="12" font-weight="700" fill="#64748b">B</text>`}
                <text x="418" y="${by + h / 2 - 24}" text-anchor="middle" font-size="12" font-weight="700" fill="#64748b">Y</text>
                <text x="${bx + 30}" y="42" text-anchor="middle" font-size="19" font-weight="700" fill="#4f46e5">${G.n}</text>
                <text x="${bx + 30}" y="62" text-anchor="middle" font-size="13" fill="#64748b">Y = ${G.sym}</text>`;

            // truth table
            const rows = G.one ? [[0], [1]] : [[0, 0], [0, 1], [1, 0], [1, 1]];
            const tx = 468, ty = 62, rh = 34, tw = 132;
            inner += `<rect x="${tx}" y="${ty}" width="${tw}" height="${rh}" rx="6" fill="#4f46e5"/>
                <text x="${tx + tw / 2}" y="${ty + 22}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#fff">
                    ${G.one ? 'A      Y' : 'A     B     Y'}</text>`;
            rows.forEach((rw, i) => {
                const y = ty + rh + i * rh;
                const o = G.one ? G.f(rw[0]) : G.f(rw[0], rw[1]);
                const cur = G.one ? rw[0] === A : (rw[0] === A && rw[1] === B);
                inner += `<rect x="${tx}" y="${y}" width="${tw}" height="${rh}"
                    fill="${cur ? '#dcfce7' : '#fff'}" stroke="${cur ? '#12b76a' : '#e2e8f0'}" stroke-width="${cur ? 2.5 : 1}"/>
                    <text x="${tx + tw / 2}" y="${y + 22}" text-anchor="middle" font-size="14" font-family="monospace"
                          font-weight="${cur ? 700 : 400}" fill="#334155">
                        ${G.one ? `${rw[0]}      ${o}` : `${rw[0]}     ${rw[1]}     ${o}`}</text>`;
            });

            return {
                viz: svg(inner, 620, 300),
                metrics: [
                    { num: G.n, lbl: 'Gate' },
                    { num: G.one ? String(A) : `${A}, ${B}`, lbl: 'Inputs' },
                    { num: String(out), lbl: 'Output Y' },
                    { num: String(rows.length), lbl: 'Truth table rows' }
                ],
                caption: G.law
            };
        }
    });


    U.register({
        id: 'computer',
        sectionId: 'computer',
        title: 'Computer Awareness',
        kicker: 'Section 3 · 20 questions · 240 marks',
        intro: `The best-value section in NIMCET. The official syllabus names only two areas — Computer Basics and
                Data Representation — which makes it genuinely finishable in about 45 hours. Twenty questions is
                240 marks, and unlike Mathematics there is almost no time pressure here: most questions are recall
                or a 20-second conversion. Aim to lose zero marks in this section.`,
        sections: [
            {
                id: 'organisation',
                title: '1. Computer Basics & Organisation',
                keywords: 'von neumann cpu alu control unit register instruction cycle addressing mode bus generation',
                body: () => head('organisation') + `
                    <p>The syllabus explicitly names "organisation of a computer, Central Processing Unit,
                       structure of instructions in CPU". Questions are definitional — know the components and what
                       each one does.</p>

                    ${U.explain(
                        `A computer is a machine that fetches an instruction from memory, works out what it means,
                         does it, and repeats — billions of times a second. Everything else is detail around that loop.`,
                        `The von Neumann architecture stores program instructions and data in the same read-write memory,
                         accessed over a shared bus. The CPU repeats a fetch–decode–execute–store cycle, with the Program
                         Counter holding the address of the next instruction.`)}

                    <h3>1.1 The CPU</h3>
                    ${U.table(['Component', 'Function'], [
                        ['ALU (Arithmetic Logic Unit)', 'Performs all arithmetic and logical operations'],
                        ['CU (Control Unit)', 'Decodes instructions and generates the control signals that drive every other unit'],
                        ['Registers', 'Very small, very fast storage inside the CPU'],
                        ['PC (Program Counter)', 'Holds the address of the <b>next</b> instruction to be executed'],
                        ['IR (Instruction Register)', 'Holds the instruction currently being executed'],
                        ['MAR (Memory Address Register)', 'Holds the address of the memory location being accessed'],
                        ['MBR / MDR (Memory Buffer/Data Register)', 'Holds the data being transferred to or from memory'],
                        ['Accumulator', 'Holds intermediate arithmetic and logic results']
                    ])}

                    ${U.trap(`The Program Counter holds the address of the <b>next</b> instruction, not the current one.
                              The current instruction sits in the Instruction Register. This exact distinction is a
                              favourite one-mark question.`)}

                    <h3>1.2 The instruction cycle</h3>

                    ${cpuCyclePlayer()}

                    ${U.callout('Fetch → Decode → Execute → Store', `
                        <b>Fetch:</b> the address in the PC is placed on the address bus and the instruction is read into the IR; the PC increments.<br>
                        <b>Decode:</b> the Control Unit interprets the opcode and identifies the operands.<br>
                        <b>Execute:</b> the ALU performs the operation.<br>
                        <b>Store:</b> the result is written back to a register or to memory.`, 'info')}

                    <h3>1.3 Instruction format and addressing modes</h3>
                    <p>An instruction splits into an <b>opcode</b> (what to do) and an <b>operand/address</b> field (what to do it to).</p>
                    ${U.table(['Addressing mode', 'Where the operand is'], [
                        ['Immediate', 'The operand value is inside the instruction itself'],
                        ['Direct', 'The instruction holds the memory address of the operand'],
                        ['Indirect', 'The instruction holds an address that contains the address of the operand'],
                        ['Register', 'The operand is in a named register'],
                        ['Register indirect', 'A register holds the address of the operand'],
                        ['Indexed', 'Effective address = base address + index register contents']
                    ])}

                    ${U.formula('Opcode capacity',
                        `An n-bit opcode field can encode 2ⁿ distinct instructions`,
                        ['If an instruction is 16 bits with a 4-bit opcode, 12 bits remain for the address field, addressing 2¹² = 4096 locations.'])}

                    <h3>1.4 Buses and computer generations</h3>
                    ${U.table(['Bus', 'Carries', 'Direction'], [
                        ['Address bus', 'Memory addresses', 'Unidirectional (CPU → memory)'],
                        ['Data bus', 'Actual data', 'Bidirectional'],
                        ['Control bus', 'Timing and control signals', 'Bidirectional']
                    ])}
                    ${U.table(['Generation', 'Technology'], [
                        ['First (1940s–50s)', 'Vacuum tubes'],
                        ['Second (1950s–60s)', 'Transistors'],
                        ['Third (1960s–70s)', 'Integrated Circuits (ICs)'],
                        ['Fourth (1970s–present)', 'Microprocessors / VLSI'],
                        ['Fifth (present onward)', 'Artificial intelligence, parallel processing']
                    ])}

                    <h3>1.5 System software vs application software</h3>
                    ${U.explain(
                        `System software runs the machine; application software does the job you actually bought the machine for.
                         Windows is system software, a spreadsheet is an application.`,
                        `System software manages hardware resources and provides an execution environment. Application software
                         performs end-user tasks and depends on the system software layer beneath it.`)}
                    ${U.table(['System software', 'Application software'], [
                        ['Operating systems — Windows, Linux, Android', 'Word processors, spreadsheets, browsers'],
                        ['Device drivers', 'Media players, games'],
                        ['Language translators — compiler, interpreter, assembler', 'Database front-ends, ERP systems'],
                        ['Utilities — disk defragmenter, antivirus, loader, linker', 'Custom business software']
                    ])}
                    ${U.table(['Translator', 'What it does'], [
                        ['Assembler', 'Converts assembly language into machine code'],
                        ['Compiler', 'Translates the <b>whole</b> program at once, then runs it. Faster execution, reports all errors together'],
                        ['Interpreter', 'Translates and executes <b>line by line</b>. Slower, but stops at the first error'],
                        ['Linker', 'Combines object modules and library code into one executable'],
                        ['Loader', 'Loads the executable into memory and starts it']
                    ])}
                    ${U.trap(`Compiler vs interpreter is asked almost every year. The distinction is <b>whole program vs line by line</b>,
                              not “fast vs slow”. Also note that an assembler is not a compiler — it handles assembly language only,
                              at a one-to-one mapping to machine instructions.`)}

                    ${U.exam(`About 6 questions, almost all single-fact recall. There is no partial credit and no working —
                              these are either known or not. Revise this table set once a week and they become free marks.`)}

                    ${IX.drill({
                        title: 'Organisation — how these facts are actually asked',
                        note: 'Six questions per paper, all recall. Anything here taking more than 20 seconds means the fact is not yet memorised.',
                        questions: [
                            { tag: 'Registers', q: 'Which register holds the address of the next instruction to be executed?', a: ['Instruction Register', 'Program Counter', 'Accumulator', 'Memory Buffer Register'], c: 1, why: 'The Program Counter holds the address of the <b>next</b> instruction; the Instruction Register holds the one currently being executed. This pair is the single most repeated distractor in the section — the word “next” is doing all the work.' },
                            { tag: 'Architecture', q: 'The defining feature of the von Neumann architecture is that:', a: ['Instructions and data share the same memory', 'Instructions and data use separate memories', 'It has no control unit', 'It executes all instructions in parallel'], c: 0, why: 'Von Neumann uses one memory and one bus for both instructions and data — which is also the source of the “von Neumann bottleneck”. Option B describes the <b>Harvard</b> architecture, which is the standard contrast question.' },
                            { tag: 'Addressing', q: 'In which addressing mode does the instruction contain the address of a location that in turn contains the address of the operand?', a: ['Direct', 'Immediate', 'Indirect', 'Indexed'], c: 2, why: 'Indirect addressing adds one extra level of lookup — address of an address. Direct gives the operand address outright, immediate gives the operand value itself, and indexed adds a register to a base address.' },
                            { tag: 'Bus', q: 'Which bus is unidirectional?', a: ['Data bus', 'Address bus', 'Control bus', 'All three are bidirectional'], c: 1, why: 'Addresses only ever travel from the CPU to memory, so the address bus is unidirectional. Data flows both ways (reads and writes) and control signals travel both ways (the CPU issues them, devices return acknowledgements and interrupts).' },
                            { tag: 'Opcode', q: 'An instruction is 16 bits wide with a 5-bit opcode. How many distinct instructions and how many addressable locations does this allow?', a: ['32 instructions, 2048 locations', '16 instructions, 4096 locations', '32 instructions, 1024 locations', '5 instructions, 11 locations'], c: 0, why: '2⁵ = 32 opcodes. The remaining 16 − 5 = 11 bits form the address field, giving 2¹¹ = 2048 locations. Split the word first, then take a power of two for each part — that is the entire technique.' },
                            { tag: 'Generations', q: 'Integrated circuits were the defining technology of which generation of computers?', a: ['First', 'Second', 'Third', 'Fourth'], c: 2, why: 'Vacuum tubes → transistors → ICs → microprocessors/VLSI → AI and parallel processing. Learn it as a four-word chain; the generation number is then just its position.' }
                        ]
                    })}
            `},
            {
                id: 'datarep',
                title: '2. Number Systems & Data Representation',
                keywords: 'binary octal hexadecimal conversion ascii unicode signed magnitude complement floating point ieee 754 normalised',
                body: () => head('datarep') + `
                    <p>Explicitly named in the syllabus and asked <b>every single year</b>. Base conversion must be
                       automatic, not something you reason through.</p>

                    <h3>2.1 Number systems</h3>

                    ${baseWidget()}

                    ${U.table(['System', 'Base', 'Digits used'], [
                        ['Binary', '2', '0, 1'],
                        ['Octal', '8', '0–7'],
                        ['Decimal', '10', '0–9'],
                        ['Hexadecimal', '16', '0–9, A–F (A=10 … F=15)']
                    ])}

                    ${U.callout('The shortcut that makes conversions instant', `
                        <b>1 hex digit = exactly 4 bits. 1 octal digit = exactly 3 bits.</b><br>
                        So binary ↔ hex and binary ↔ octal never require arithmetic — just group the bits from the
                        right and translate each group. Going hex → octal? Convert via binary, never via decimal.`, 'tip')}

                    ${U.worked('Convert 1011 1101₂ to hexadecimal and octal', [
                        'For hex, group into 4 bits from the right: <span class="m">1011 | 1101</span>.',
                        '<span class="m">1011 = B</span> and <span class="m">1101 = D</span>.',
                        'For octal, regroup into 3 bits from the right: <span class="m">10 | 111 | 101</span> → pad to <span class="m">010 | 111 | 101</span>.',
                        '<span class="m">010 = 2, 111 = 7, 101 = 5</span>.'
                    ], '1011 1101₂ = BD₁₆ = 275₈')}

                    ${U.worked('Convert 45₁₀ to binary', [
                        'Divide repeatedly by 2 and record the remainders:',
                        '45÷2 = 22 r <b>1</b> · 22÷2 = 11 r <b>0</b> · 11÷2 = 5 r <b>1</b> · 5÷2 = 2 r <b>1</b> · 2÷2 = 1 r <b>0</b> · 1÷2 = 0 r <b>1</b>',
                        'Read the remainders <b>bottom to top</b>.'
                    ], '45₁₀ = 101101₂')}

                    <h3>2.2 Representing signed integers</h3>

                    ${twosWidget()}

                    ${U.table(['Method', 'How −5 looks in 8 bits', 'Note'], [
                        ['Signed magnitude', '1000 0101', 'Leftmost bit is the sign. Has two zeros (+0 and −0)'],
                        ['1\'s complement', '1111 1010', 'Invert all bits. Also has two zeros'],
                        ['2\'s complement', '1111 1011', 'Invert all bits then add 1. Single zero — this is what real hardware uses']
                    ])}

                    ${U.formula('Range of an n-bit integer',
                        `Unsigned: 0 to 2ⁿ − 1<br>
                         Signed (2's complement): −2<sup>n−1</sup> to 2<sup>n−1</sup> − 1`,
                        ['8-bit unsigned: 0 to 255 · 8-bit signed: −128 to +127',
                         'The asymmetry (one more negative than positive) is a common question.'])}

                    ${U.worked('Find the 2\'s complement representation of −20 in 8 bits', [
                        '<span class="m">+20 = 0001 0100</span>.',
                        'Invert every bit: <span class="m">1110 1011</span>.',
                        'Add 1: <span class="m">1110 1100</span>.'
                    ], '−20 = 1110 1100 in 8-bit two\'s complement (EC in hex)')}

                    <h3>2.3 Character and floating-point representation</h3>
                    ${U.table(['Encoding', 'Bits', 'Characters'], [
                        ['ASCII', '7', '128'],
                        ['Extended ASCII', '8', '256'],
                        ['EBCDIC', '8', '256 (IBM mainframes)'],
                        ['Unicode (UTF-16)', '16+', 'Over 65,000 in the basic plane']
                    ])}
                    ${U.formula('IEEE 754 floating point layout',
                        `Single precision (32 bits) = 1 sign + 8 exponent + 23 mantissa<br>
                         Double precision (64 bits) = 1 sign + 11 exponent + 52 mantissa`,
                        ['A normalised number has exactly one non-zero digit before the binary point.',
                         'The exponent is stored with a bias: 127 for single precision, 1023 for double.'])}

                    <h3>2.4 Fractions and normalised form</h3>
                    <p>Explicitly listed in the syllabus and routinely skipped by candidates. Converting the fractional part
                       uses <b>repeated multiplication</b> by the base — the mirror image of the repeated division used for integers.</p>
                    ${U.callout('Converting a decimal fraction to binary',
                        `Multiply the fraction by 2 repeatedly. Each time, the <b>integer part</b> of the result is the next bit,
                         and you carry the remaining fraction forward. Read the bits <b>top to bottom</b> — the opposite direction
                         to the remainder method for integers.`, 'info')}
                    ${U.worked('Convert 0.6875₁₀ to binary', [
                        '<span class="m">0.6875 × 2 = 1.375</span> → bit <b>1</b>, carry 0.375.',
                        '<span class="m">0.375 × 2 = 0.75</span> → bit <b>0</b>, carry 0.75.',
                        '<span class="m">0.75 × 2 = 1.5</span> → bit <b>1</b>, carry 0.5.',
                        '<span class="m">0.5 × 2 = 1.0</span> → bit <b>1</b>, carry 0 — stop.',
                        'Read downwards: <span class="m">.1011</span>.'
                    ], '0.6875₁₀ = 0.1011₂')}
                    ${U.formula('Positional value of fractional bits',
                        `.b₁b₂b₃… = b₁(2⁻¹) + b₂(2⁻²) + b₃(2⁻³) + … = b₁(0.5) + b₂(0.25) + b₃(0.125) + …`,
                        ['So 0.1011₂ = 0.5 + 0 + 0.125 + 0.0625 = 0.6875. ✔',
                         'Many decimal fractions (0.1, 0.2, 0.3) never terminate in binary — which is exactly why floating-point arithmetic is inexact.'])}
                    ${U.worked('Express 1011.011₂ in normalised IEEE 754 single-precision form', [
                        'Shift the binary point left until one 1 remains before it: <span class="m">1011.011 = 1.011011 × 2³</span>.',
                        'Sign bit = <span class="m">0</span> (positive).',
                        'Stored exponent = actual exponent + bias = <span class="m">3 + 127 = 130 = 1000 0010₂</span>.',
                        'Mantissa = the digits after the point, padded to 23 bits: <span class="m">011011000…0</span>. The leading 1 is <b>not stored</b> — it is implicit.'
                    ], '0 | 10000010 | 01101100000000000000000')}
                    ${U.trap(`The leading 1 of a normalised mantissa is implied and never stored, which is why 23 stored bits give
                              24 bits of precision. Forgetting the bias (adding 127) or storing the leading 1 are the two errors
                              this topic is designed to catch.`)}

                    ${U.exam(`Around 5 questions and the most predictable in the paper: expect at least one base conversion,
                              one two's complement question and one on ASCII/word sizes. This is the single highest-yield
                              hour of study in the entire NIMCET syllabus.`)}

                    ${IX.drill({
                        title: 'Data representation — the five questions that recur every year',
                        note: 'Do these without a calculator and without converting through decimal where a direct route exists.',
                        questions: [
                            { tag: 'Binary → hex', q: 'The hexadecimal equivalent of 1101 0110₂ is:', a: ['C6', 'D6', 'B6', 'D8'], c: 1, why: 'Group in fours from the right: 1101 = D, 0110 = 6, giving D6. Do not go via decimal (214) — the grouping shortcut is instant and cannot go wrong. One hex digit is exactly four bits, always.' },
                            { tag: 'Hex → octal', q: 'The octal equivalent of 2AF₁₆ is:', a: ['1257', '1527', '2571', '5127'], c: 0, why: 'Convert via binary, never via decimal: 2AF = 0010 1010 1111. Regroup in threes from the right: 001 010 101 111 = 1 2 5 7. Any hex↔octal conversion goes through binary — that is the whole trick.' },
                            { tag: "2's complement", q: 'The 8-bit two’s complement representation of −45 is:', a: ['1010 1101', '1101 0010', '1101 0011', '0010 1101'], c: 2, why: '+45 = 0010 1101. Invert every bit → 1101 0010 (that is the 1’s complement, option B, the standard distractor). Add 1 → 1101 0011. Option A simply sets the sign bit, which is sign-magnitude.' },
                            { tag: 'Range', q: 'What is the range of integers representable in 12-bit two’s complement?', a: ['−2048 to +2047', '−2047 to +2048', '0 to 4095', '−4096 to +4095'], c: 0, why: 'Signed n-bit range is −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1, so −2048 to +2047. The asymmetry — one more negative value than positive — exists because zero occupies a slot on the positive side. Option C is the <i>unsigned</i> range.' },
                            { tag: 'IEEE 754', q: 'In IEEE 754 single precision, how many bits are allocated to the exponent, and what is the bias?', a: ['8 bits, bias 127', '11 bits, bias 1023', '8 bits, bias 128', '23 bits, bias 127'], c: 0, why: 'Single precision is 1 sign + 8 exponent + 23 mantissa = 32 bits, with an exponent bias of 127. Option B gives the double-precision figures (1 + 11 + 52 = 64, bias 1023) — memorise both pairs together.' }
                        ]
                    })}
            `},
            {
                id: 'memory',
                title: '3. Memory & I/O Devices',
                keywords: 'memory hierarchy cache ram rom prom eprom eeprom secondary storage backup input output',
                body: () => head('memory') + `
                    <p>Definition-level recall plus a couple of simple calculations. The syllabus names "computer memory,
                       memory organization, back-up devices" directly.</p>

                    <h3>3.1 The memory hierarchy</h3>

                    ${memoryWidget()}

                    ${U.table(['Level', 'Speed', 'Capacity', 'Cost per bit'], [
                        ['Registers', 'Fastest', 'Bytes', 'Highest'],
                        ['Cache (L1/L2/L3)', 'Very fast', 'KB–MB', 'Very high'],
                        ['Main memory (RAM)', 'Fast', 'GB', 'Moderate'],
                        ['SSD', 'Moderate', 'GB–TB', 'Low'],
                        ['Hard disk', 'Slow', 'TB', 'Very low'],
                        ['Magnetic tape', 'Slowest', 'TB+', 'Lowest']
                    ])}
                    ${U.callout('The pattern to remember',
                        `As you move down the hierarchy, speed and cost per bit <b>fall</b> while capacity <b>rises</b>.
                         Registers and cache are volatile; disk and tape are non-volatile. Cache works because of
                         <b>locality of reference</b> — programs tend to reuse recently accessed data and nearby addresses.`, 'info')}

                    <h3>3.2 Memory types</h3>
                    ${U.table(['Type', 'Volatile?', 'Description'], [
                        ['SRAM', 'Yes', 'Fast, uses flip-flops, no refresh needed — used for cache'],
                        ['DRAM', 'Yes', 'Uses capacitors, needs periodic refresh — used for main memory'],
                        ['ROM', 'No', 'Read-only, written at manufacture'],
                        ['PROM', 'No', 'Programmable once by the user'],
                        ['EPROM', 'No', 'Erasable with ultraviolet light'],
                        ['EEPROM / Flash', 'No', 'Erasable electrically, in blocks']
                    ])}

                    ${U.formula('Memory sizing',
                        `Memory size = number of locations × word size<br>
                         Address lines needed for N locations = log₂ N<br>
                         Average access time = h·T<sub>cache</sub> + (1 − h)·T<sub>memory</sub>`,
                        ['1 KB = 2¹⁰ bytes, 1 MB = 2²⁰ bytes, 1 GB = 2³⁰ bytes — powers of two, not powers of ten.',
                         'h is the cache hit ratio: hits divided by total accesses.'])}

                    ${U.worked('How many address lines are needed for a 4 KB memory with byte-addressable locations?', [
                        '<span class="m">4 KB = 4 × 2¹⁰ = 2² × 2¹⁰ = 2¹²</span> bytes.',
                        'Each byte needs a unique address, so <span class="m">log₂(2¹²) = 12</span>.'
                    ], '12 address lines')}

                    <h3>3.3 Cache mapping</h3>
                    <p>Named in the syllabus. You are not asked to design a cache — only to know the three mapping schemes
                       and how an address is split.</p>
                    ${U.table(['Mapping scheme', 'Where a memory block can go', 'Address split'], [
                        ['Direct mapped', 'Exactly one cache line, fixed by the block number', 'Tag | Line | Offset'],
                        ['Fully associative', 'Any cache line at all', 'Tag | Offset'],
                        ['k-way set associative', 'Any of the k lines within one set', 'Tag | Set | Offset']
                    ])}
                    ${U.formula('The address split',
                        `Cache line number = (block number) mod (number of cache lines)<br>
                         Set number = (block number) mod (number of sets)<br>
                         Offset bits = log₂(block size) &nbsp;·&nbsp; Line/Set bits = log₂(lines or sets)`,
                        ['Direct mapping is the simplest and fastest to search but suffers the most conflict misses.',
                         'Fully associative has no conflict misses but needs every tag compared in parallel, which is expensive.',
                         'Set associative is the practical compromise and is what real processors use.'])}
                    ${U.callout('Locality of reference — why caching works at all',
                        `<b>Temporal locality:</b> a location just accessed is likely to be accessed again soon (loop counters).<br>
                         <b>Spatial locality:</b> locations near one just accessed are likely to be accessed soon (array traversal).<br>
                         Caches exploit spatial locality by fetching a whole <i>block</i>, not a single byte.`, 'info')}

                    ${U.table(['Input devices', 'Output devices', 'Both'], [
                        ['Keyboard, mouse, scanner, microphone, joystick, light pen, OMR, barcode reader',
                         'Monitor, printer, plotter, speaker, projector',
                         'Touchscreen, modem, network card, disk drive']
                    ])}

                    ${IX.drill({
                        title: 'Memory & I/O — three marks of pure recall plus one calculation',
                        note: 'The only computation ever asked here is address lines and hit ratio. Everything else is a definition.',
                        questions: [
                            { tag: 'Address lines', q: 'How many address lines are required to address a 16 KB byte-addressable memory?', a: ['12', '14', '16', '10'], c: 1, why: '16 KB = 2⁴ × 2¹⁰ = 2¹⁴ bytes, so 14 address lines. Convert the size to a pure power of two first — the exponent <i>is</i> the answer. Never multiply out to 16384 and then divide.' },
                            { tag: 'RAM types', q: 'Which statement about SRAM and DRAM is correct?', a: ['SRAM uses capacitors and needs refreshing', 'DRAM is faster and is used for cache', 'SRAM uses flip-flops and needs no refresh', 'Both are non-volatile'], c: 2, why: 'SRAM stores each bit in a flip-flop, so it holds its value without refreshing — fast, expensive, used for cache. DRAM uses one capacitor per bit, which leaks and must be refreshed — cheap, dense, used for main memory. Both are volatile.' },
                            { tag: 'ROM family', q: 'Which memory can be erased using ultraviolet light?', a: ['PROM', 'EPROM', 'EEPROM', 'ROM'], c: 1, why: 'The E in EPROM stands for Erasable, and the erasure mechanism is UV light through a quartz window. EEPROM is <b>Electrically</b> erasable (hence the second E), PROM is one-time programmable, and plain ROM is fixed at manufacture.' },
                            { tag: 'Hit ratio', q: 'A cache has a hit ratio of 0.9, cache access time 10 ns and memory access time 100 ns. The average access time is:', a: ['19 ns', '55 ns', '90 ns', '10 ns'], c: 0, why: 'Average = h·T_cache + (1 − h)·T_memory = 0.9(10) + 0.1(100) = 9 + 10 = 19 ns. Option B averages the two times without weighting — the whole point of a cache is that the weights are lopsided.' }
                        ]
                    })}
            `},
            {
                id: 'binarith',
                title: '4. Binary Arithmetic',
                keywords: 'binary addition subtraction multiplication two complement overflow octal hexadecimal arithmetic',
                body: () => head('binarith') + `
                    <p>The syllabus lists this explicitly, including "two's complement arithmetic". Mechanical once
                       the rules are drilled.</p>

                    ${binAddPlayer()}

                    ${U.formula('Binary addition rules',
                        `0 + 0 = 0 &nbsp;·&nbsp; 0 + 1 = 1 &nbsp;·&nbsp; 1 + 0 = 1 &nbsp;·&nbsp; 1 + 1 = 10 (write 0, carry 1)<br>
                         1 + 1 + 1 = 11 (write 1, carry 1)`,
                        ['Binary multiplication is even simpler: 0×0 = 0×1 = 1×0 = 0 and 1×1 = 1.'])}

                    ${U.callout('Subtraction via two\'s complement — the method hardware actually uses', `
                        To compute <span class="m">A − B</span>: take the two's complement of B and <b>add</b> it to A.
                        Discard any carry out of the leftmost bit. If the result's sign bit is 1, the answer is negative
                        and its magnitude is the two's complement of the result.`, 'info')}

                    ${U.worked('Compute 1010₂ − 0110₂ using two\'s complement (4-bit)', [
                        '<span class="m">B = 0110</span>. Invert: <span class="m">1001</span>. Add 1: <span class="m">1010</span>.',
                        'Add to A: <span class="m">1010 + 1010 = 1 0100</span>.',
                        'Discard the carry out of the 4-bit field, leaving <span class="m">0100</span>.',
                        'Check in decimal: <span class="m">10 − 6 = 4</span>, and <span class="m">0100₂ = 4</span>. ✔'
                    ], 'The result is 0100₂ = 4₁₀')}

                    ${U.callout('Overflow detection',
                        `In signed two's complement addition, <b>overflow</b> occurs when two numbers of the <i>same</i> sign
                         produce a result of the <i>opposite</i> sign. Adding a positive and a negative number can never overflow.
                         Note that a carry-out is <b>not</b> the same thing as overflow.`, 'trap')}

                    <h3>Multiplication and division</h3>
                    ${U.callout('Binary multiplication is shift-and-add',
                        `Because every digit is 0 or 1, each partial product is either the multiplicand shifted left, or nothing at all.
                         There is no multiplication table to remember — write the multiplicand once for each 1 in the multiplier,
                         shifted one place further left each time, then add.`, 'info')}
                    ${U.worked('Compute 1101₂ × 110₂', [
                        'Multiplier bit 0 is <span class="m">0</span> → partial product <span class="m">0000</span>.',
                        'Multiplier bit 1 is <span class="m">1</span> → write 1101 shifted one place: <span class="m">11010</span>.',
                        'Multiplier bit 2 is <span class="m">1</span> → write 1101 shifted two places: <span class="m">110100</span>.',
                        'Add: <span class="m">11010 + 110100 = 1001110</span>.',
                        'Check in decimal: <span class="m">13 × 6 = 78</span>, and <span class="m">1001110₂ = 64+8+4+2 = 78</span>. ✔'
                    ], '1101₂ × 110₂ = 1001110₂')}
                    ${U.callout('Binary division is shift-and-subtract',
                        `Identical to decimal long division, but each quotient digit can only be 0 or 1 — so at every step you
                         simply ask “does the divisor fit?” If yes, write 1 and subtract; if no, write 0 and bring down the next bit.`, 'info')}
                    ${U.worked('Compute 11011₂ ÷ 101₂', [
                        'Divisor <span class="m">101 = 5</span>, dividend <span class="m">11011 = 27</span>.',
                        '110 − 101 = 001, quotient digit <b>1</b>; bring down 1 → 0011, too small, quotient digit <b>0</b>.',
                        'Bring down 1 → 0111; 111 − 101 = 010, quotient digit <b>1</b>.',
                        'Quotient <span class="m">101₂ = 5</span>, remainder <span class="m">10₂ = 2</span>. Check: <span class="m">5 × 5 + 2 = 27</span>. ✔'
                    ], 'Quotient 101₂, remainder 10₂')}

                    <h3>Octal and hexadecimal arithmetic</h3>
                    ${U.callout('Carry at the base, not at ten',
                        `Addition works exactly as in decimal, except you carry when the column total reaches the <b>base</b>.
                         In octal you carry at 8; in hexadecimal you carry at 16. Subtract the base from the column and carry 1.`, 'info')}
                    ${U.worked('Compute 5 7 6₈ + 2 4 5₈', [
                        'Units: <span class="m">6 + 5 = 11</span>. Since <span class="m">11 ≥ 8</span>, write <span class="m">11 − 8 = 3</span> and carry 1.',
                        'Eights: <span class="m">7 + 4 + 1 = 12</span> → write <span class="m">12 − 8 = 4</span>, carry 1.',
                        'Sixty-fours: <span class="m">5 + 2 + 1 = 8</span> → write <span class="m">0</span>, carry 1.',
                        'Result: <span class="m">1043₈</span>. Check: <span class="m">382 + 165 = 547</span> and <span class="m">1043₈ = 512+0+32+3 = 547</span>. ✔'
                    ], '576₈ + 245₈ = 1043₈')}
                    ${U.tip(`If the arithmetic gets awkward, convert both operands to binary, work there, and convert back —
                             regrouping bits costs seconds and binary addition has only four rules to remember.`)}

                    ${IX.drill({
                        title: 'Binary arithmetic — work in binary, verify in decimal',
                        note: 'Always sanity-check by converting the operands to decimal at the end. It costs five seconds and catches every carry slip.',
                        questions: [
                            { tag: 'Addition', q: '1011₂ + 1101₂ equals:', a: ['11000₂', '10100₂', '11010₂', '10110₂'], c: 0, why: 'Column by column from the right: 1+1 = 0 carry 1; 1+0+1 = 0 carry 1; 0+1+1 = 0 carry 1; 1+1+1 = 1 carry 1 → 11000. Check: 11 + 13 = 24, and 11000₂ = 16+8 = 24. ✔' },
                            { tag: 'Subtraction', q: 'Using 8-bit two’s complement, 0110 0000₂ − 0010 1000₂ equals:', a: ['0011 1000', '0100 1000', '0010 1000', '1011 1000'], c: 0, why: 'Two’s complement of 0010 1000 is 1101 1000. Adding: 0110 0000 + 1101 1000 = 1 0011 1000; discard the carry out of the 8-bit field, leaving 0011 1000 = 56. Check: 96 − 40 = 56. ✔' },
                            { tag: 'Multiplication', q: '1101₂ × 101₂ equals:', a: ['1000001₂', '1000011₂', '1010001₂', '111001₂'], c: 0, why: 'Binary multiplication is shift-and-add: 1101 × 1 = 1101, plus 1101 shifted two places = 110100, giving 1000001. Check: 13 × 5 = 65 = 64 + 1 = 1000001₂. ✔' },
                            { tag: 'Overflow', q: 'In 8-bit signed arithmetic, adding 0111 1111 and 0000 0001 gives 1000 0000. This is an example of:', a: ['A carry-out with no overflow', 'Overflow', 'Underflow', 'A correct result'], c: 1, why: 'Two positive numbers (sign bits 0) produced a result with sign bit 1 — that is the definition of overflow: 127 + 1 cannot be held in a signed byte. Note there is no carry <i>out</i> of the word here, which is exactly why carry-out and overflow must not be confused.' }
                        ]
                    })}
            `},
            {
                id: 'boolean',
                title: '5. Boolean Algebra & Truth Tables',
                keywords: 'boolean algebra de morgan truth table logic gate sop pos karnaugh map venn nand nor xor',
                body: () => head('boolean') + `
                    <p>The syllabus pairs "Boolean algebra, truth tables, Venn diagrams" together. Questions are either
                       simplification of an expression or reading a truth table.</p>

                    ${U.formula('Boolean laws',
                        `A + 0 = A &nbsp;·&nbsp; A + 1 = 1 &nbsp;·&nbsp; A·0 = 0 &nbsp;·&nbsp; A·1 = A<br>
                         A + A = A &nbsp;·&nbsp; A·A = A &nbsp;&nbsp;(idempotent)<br>
                         A + A′ = 1 &nbsp;·&nbsp; A·A′ = 0 &nbsp;&nbsp;(complement)<br>
                         A + AB = A &nbsp;·&nbsp; A(A + B) = A &nbsp;&nbsp;(absorption)<br>
                         A + A′B = A + B &nbsp;&nbsp;(redundancy)`,
                        ['Distributive: A(B + C) = AB + AC and A + BC = (A + B)(A + C).',
                         'The second distributive law has no arithmetic analogue — it is a common source of error.'])}

                    ${U.formula('De Morgan\'s theorems',
                        `(A + B)′ = A′ · B′ &nbsp;&nbsp;·&nbsp;&nbsp; (A · B)′ = A′ + B′`,
                        ['Break the bar and change the operator — NOR is the complement of OR, NAND of AND.'])}

                    <h3>Logic gates</h3>

                    ${gateWidget()}

                    ${U.table(['Gate', 'Symbol expression', 'Output is 1 when'], [
                        ['AND', 'A · B', 'Both inputs are 1'],
                        ['OR', 'A + B', 'At least one input is 1'],
                        ['NOT', 'A′', 'The input is 0'],
                        ['NAND', '(A·B)′', 'NOT both inputs are 1'],
                        ['NOR', '(A+B)′', 'Both inputs are 0'],
                        ['XOR', 'A ⊕ B', 'The inputs differ'],
                        ['XNOR', '(A ⊕ B)′', 'The inputs are the same']
                    ])}

                    ${U.callout('Universal gates',
                        `<b>NAND and NOR are each functionally complete</b> — any Boolean function whatsoever can be built
                         using only NAND gates, or only NOR gates. This fact is asked directly almost every year.`, 'exam')}

                    ${U.worked('Simplify A + A′B', [
                        'Apply the distributive law: <span class="m">A + A′B = (A + A′)(A + B)</span>.',
                        '<span class="m">A + A′ = 1</span>, so the expression becomes <span class="m">1 · (A + B)</span>.'
                    ], 'A + A′B = A + B')}

                    ${U.formula('Truth table size',
                        `n input variables → 2ⁿ rows`,
                        ['3 variables → 8 rows; 4 variables → 16 rows.',
                         'XOR properties worth knowing: A ⊕ A = 0, A ⊕ 0 = A, A ⊕ 1 = A′.'])}

                    <h3>Half adder and full adder</h3>
                    <p>The one circuit NIMCET expects you to recognise. It is simply the binary addition rules turned into gates.</p>
                    ${U.table(['Circuit', 'Inputs', 'Sum output', 'Carry output'], [
                        ['Half adder', 'A, B', 'A ⊕ B', 'A · B'],
                        ['Full adder', 'A, B, C<sub>in</sub>', 'A ⊕ B ⊕ C<sub>in</sub>', 'AB + C<sub>in</sub>(A ⊕ B)']
                    ])}
                    ${U.tip(`The sum bit is always XOR and the carry bit is always AND — which is exactly what you saw
                             in the addition animation. A full adder is two half adders plus one OR gate.`)}

                    <h3>Standard forms — SOP and POS</h3>
                    <p>Every Boolean function can be written in two canonical ways. Questions usually ask you to read one
                       off a truth table, or to count minterms.</p>
                    ${U.table(['Form', 'Built from', 'Read off the truth table rows where'], [
                        ['Sum of Products (SOP)', 'OR of AND terms — e.g. AB′ + A′BC', 'Output = <b>1</b>. Each such row gives one <b>minterm</b>'],
                        ['Product of Sums (POS)', 'AND of OR terms — e.g. (A + B′)(A′ + B + C)', 'Output = <b>0</b>. Each such row gives one <b>maxterm</b>']
                    ])}
                    ${U.callout('Writing the terms',
                        `<b>Minterm (SOP):</b> in a row where the output is 1, write each variable plain if its value is 1 and
                         complemented if 0, then AND them. Row A=1, B=0, C=1 gives <span class="m">AB′C</span>.<br>
                         <b>Maxterm (POS):</b> the rule inverts — in a row where the output is 0, write each variable plain if its
                         value is <b>0</b> and complemented if 1, then OR them. Row A=1, B=0, C=1 gives <span class="m">(A′ + B + C′)</span>.`, 'info')}
                    ${U.formula('Minterm and maxterm counts',
                        `For n variables there are 2ⁿ rows, so &nbsp;(number of minterms) + (number of maxterms) = 2ⁿ`,
                        ['If a 3-variable function has 5 minterms, it must have 8 − 5 = 3 maxterms.',
                         'Minterm mᵢ and maxterm Mᵢ for the same row are complements: Mᵢ = (mᵢ)′, by De Morgan.'])}

                    <h3>Karnaugh maps</h3>
                    <p>A visual shortcut for simplification. NIMCET only expects the basics — two and three variables.</p>
                    ${U.callout('The four rules of K-map grouping',
                        `<b>1.</b> Label the axes in <b>Gray code</b> order — 00, 01, <b>11</b>, 10 — not binary counting order.
                         That ordering is the entire point: adjacent cells then differ in exactly one variable.<br>
                         <b>2.</b> Group 1s in blocks whose size is a power of two: 1, 2, 4, 8. Never 3, never 6.<br>
                         <b>3.</b> Make each group as <b>large</b> as possible, and use as <b>few</b> groups as possible. Groups may overlap.<br>
                         <b>4.</b> The map wraps around — left edge is adjacent to right edge, top to bottom.`, 'info')}
                    ${U.worked('Simplify F(A,B) = Σm(0, 1, 2) using a K-map', [
                        'Cells: <span class="m">m0 = A′B′, m1 = A′B, m2 = AB′</span> are 1; <span class="m">m3 = AB</span> is 0.',
                        'Group m0 and m1 — B changes while A stays 0, so B is eliminated: this pair is <span class="m">A′</span>.',
                        'Group m0 and m2 — A changes while B stays 0, so A is eliminated: this pair is <span class="m">B′</span>.',
                        'OR the groups.'
                    ], 'F = A′ + B′, which is (AB)′ — a NAND gate')}
                    ${U.trap(`Writing the K-map column headings as 00, 01, 10, 11. They must be 00, 01, <b>11</b>, 10 so that
                              neighbouring cells differ in one variable only. Get this wrong and every group you form is invalid.`)}

                    ${IX.drill({
                        title: 'Boolean algebra — simplify first, then evaluate',
                        note: 'Three questions per paper. Simplification questions are faster than truth tables, but a truth table is a guaranteed fallback if you are stuck.',
                        questions: [
                            { tag: 'De Morgan', q: 'The expression (A + B)′ · (A′ · B′)′ simplifies to:', a: ['0', '1', 'A + B', "A′B′"], c: 0, why: 'By De Morgan, (A′·B′)′ = A + B, and (A + B)′ is its complement. Any expression AND-ed with its own complement is 0. Recognising the complement pair saves building a four-row table.' },
                            { tag: 'Absorption', q: 'Simplify AB + AB′ + A′B:', a: ['A', 'B', 'A + B', 'AB'], c: 2, why: 'AB + AB′ = A(B + B′) = A. Then A + A′B = A + B by the redundancy law. Option A is what you get if you stop after the first step — the classic half-finished answer.' },
                            { tag: 'XOR', q: 'If A ⊕ B = 1 and A = 0, then B equals:', a: ['0', '1', "A′", 'Cannot be determined'], c: 1, why: 'XOR outputs 1 only when the inputs differ, so if A = 0 then B must be 1. Useful identities: A ⊕ 0 = A, A ⊕ 1 = A′, A ⊕ A = 0.' },
                            { tag: 'Universal gates', q: 'What is the minimum number of two-input NAND gates required to implement a NOT gate?', a: ['1', '2', '3', '4'], c: 0, why: 'Tie both NAND inputs together: (A·A)′ = A′. One gate. This is the first construction in any proof that NAND is universal, and NOR behaves the same way.' },
                            { tag: 'Adder', q: 'In a half adder, the carry output is generated by which gate?', a: ['XOR', 'OR', 'AND', 'NAND'], c: 2, why: 'Carry = A·B, an AND gate; sum = A ⊕ B, an XOR gate. Swapping the two is the standard distractor, so anchor it to the addition rule: 1 + 1 gives sum 0 (XOR) and carry 1 (AND).' }
                        ]
                    })}

                    ${U.exam(`Three questions per paper, and all of them are solvable in under a minute with the laws above.
                              If a simplification refuses to fall out, build the truth table — with two or three variables
                              that is four or eight rows and still faster than guessing.`)}
            `}
        ],

        quiz: [
            { q: 'The binary equivalent of the decimal number 25 is:', a: ['11001', '10011', '11010', '10101'], c: 0, why: '25 = 16 + 8 + 1 = 11001₂. Verify: 1(16) + 1(8) + 0(4) + 0(2) + 1(1) = 25.' },
            { q: 'The hexadecimal equivalent of 1111 1010₂ is:', a: ['FA', 'AF', 'F5', '5F'], c: 0, why: 'Group into 4 bits: 1111 = F and 1010 = A, giving FA.' },
            { q: 'The 2\'s complement of 0101 in 4 bits is:', a: ['1010', '1011', '0101', '1101'], c: 1, why: 'Invert 0101 to get 1010, then add 1 to get 1011.' },
            { q: 'The range of an 8-bit signed integer in two\'s complement is:', a: ['−127 to +127', '0 to 255', '−128 to +127', '−128 to +128'], c: 2, why: 'Signed range is −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1, i.e. −128 to +127. There is one more negative value than positive.' },
            { q: 'Which register holds the address of the next instruction to be executed?', a: ['Instruction Register', 'Accumulator', 'Program Counter', 'Memory Buffer Register'], c: 2, why: 'The Program Counter holds the address of the next instruction. The Instruction Register holds the current one.' },
            { q: 'According to De Morgan\'s theorem, (A · B)′ equals:', a: ['A′ · B′', 'A′ + B′', 'A + B', 'A · B'], c: 1, why: 'Break the bar and change the operator: the complement of AND becomes OR of the complements.' },
            { q: 'Which gates are functionally complete (universal)?', a: ['AND and OR', 'NAND and NOR', 'XOR and XNOR', 'NOT and AND'], c: 1, why: 'Any Boolean function can be implemented using only NAND gates, or only NOR gates.' },
            { q: 'How many address lines are required to address 1 KB of byte-addressable memory?', a: ['8', '10', '12', '16'], c: 1, why: '1 KB = 2¹⁰ bytes, so log₂(2¹⁰) = 10 address lines.' },
            { q: 'Standard ASCII uses how many bits per character?', a: ['7', '8', '16', '32'], c: 0, why: 'Standard ASCII is a 7-bit code representing 128 characters. Extended ASCII uses 8 bits.' },
            { q: 'A single precision IEEE 754 float allocates how many bits to the exponent?', a: ['1', '8', '11', '23'], c: 1, why: 'Single precision is 1 sign + 8 exponent + 23 mantissa = 32 bits.' },
            { q: 'The expression A + AB simplifies to:', a: ['A', 'B', 'AB', 'A + B'], c: 0, why: 'By the absorption law, A + AB = A(1 + B) = A · 1 = A.' },
            { q: 'Which memory type requires periodic refreshing?', a: ['SRAM', 'DRAM', 'ROM', 'Flash'], c: 1, why: 'DRAM stores bits as charge on capacitors, which leaks and must be refreshed. SRAM uses flip-flops and does not.' },
            { q: 'A truth table for 4 input variables has how many rows?', a: ['4', '8', '16', '32'], c: 2, why: '2ⁿ rows for n variables: 2⁴ = 16.' },
            { q: 'Which bus is unidirectional?', a: ['Data bus', 'Address bus', 'Control bus', 'All are bidirectional'], c: 1, why: 'The address bus carries addresses from the CPU to memory only. The data bus is bidirectional.' },
            { q: 'The octal equivalent of 101 110 011₂ is:', a: ['563', '536', '653', '365'], c: 0, why: 'Each group of 3 bits maps to one octal digit: 101 = 5, 110 = 6, 011 = 3, giving 563.' },
            { q: 'Third generation computers were built using:', a: ['Vacuum tubes', 'Transistors', 'Integrated circuits', 'Microprocessors'], c: 2, why: 'First = vacuum tubes, second = transistors, third = ICs, fourth = microprocessors.' },
            { q: 'In the memory hierarchy, which has the highest cost per bit?', a: ['Hard disk', 'Main memory', 'Cache', 'Registers'], c: 3, why: 'Registers are the fastest and smallest, and therefore the most expensive per bit.' },
            { q: 'A ⊕ A evaluates to:', a: ['A', 'A′', '1', '0'], c: 3, why: 'XOR outputs 1 only when the inputs differ. Identical inputs always give 0.' },
            { q: 'In an instruction with a 4-bit opcode, how many distinct operations can be encoded?', a: ['4', '8', '16', '32'], c: 2, why: 'An n-bit opcode encodes 2ⁿ operations: 2⁴ = 16.' },
            { q: 'Which addressing mode has the operand value contained within the instruction itself?', a: ['Direct', 'Indirect', 'Immediate', 'Indexed'], c: 2, why: 'Immediate addressing embeds the actual operand in the instruction, requiring no memory access.' }
        ]
    });
})();
