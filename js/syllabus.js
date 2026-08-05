/* ===========================================================
   NIMCET Prep 2027 — Syllabus, weightage & priority model

   SOURCE OF TRUTH
   ---------------
   • Topic lists are taken from the official NIMCET syllabus
     published by the organising NIT (nimcet.admissions.nic.in).
   • Section-level question counts (50 / 40 / 20 / 10) are official.
   • Chapter-level question counts are NOT published by NIMCET.
     The per-unit `q` values below are a TYPICAL distribution
     derived from the observed composition of recent papers and
     are labelled as estimates everywhere they are displayed.
     Treat them as planning weights, not guarantees.
   =========================================================== */
(function () {
    const App = window.NIMCET;

    App.syllabus = [
        {
            id: 'math',
            name: 'Mathematics',
            short: 'Maths',
            icon: '∑',
            colorClass: 's-math',
            color: '#4f46e5',
            q: 50,
            course: 'math',
            blurb: 'The decisive section. Half the paper and almost every rank fight is won here.',
            units: [
                {
                    id: 'calculus', name: 'Calculus', q: 10, hours: 26, priority: 'critical',
                    note: 'Largest single block in Maths. Limits, differentiation and definite integrals repeat every year.',
                    topics: [
                        'Limit of functions — algebraic, trigonometric, exponential and logarithmic forms',
                        'Indeterminate forms, L\'Hôpital\'s rule and standard expansions',
                        'Continuity and differentiability of a function',
                        'Differentiation — product, quotient, chain rule, implicit and parametric forms',
                        'Tangents and normals to a curve',
                        'Maxima and minima (simple applications)',
                        'Integration by parts, by substitution and by partial fractions',
                        'Definite integrals and their properties',
                        'Application of definite integrals to areas under curves'
                    ]
                },
                {
                    id: 'algebra', name: 'Algebra', q: 9, hours: 24, priority: 'critical',
                    note: 'Broadest unit. Quadratics, progressions, matrices and determinants are the reliable scorers.',
                    topics: [
                        'Fundamental operations in algebra, expansions and factorisation',
                        'Simultaneous linear equations',
                        'Quadratic equations — roots, nature of roots, relation between roots and coefficients',
                        'Indices and surds',
                        'Logarithms and their properties',
                        'Arithmetic progression (AP)',
                        'Geometric progression (GP)',
                        'Harmonic progression (HP) and means (AM, GM, HM)',
                        'Determinants — properties and evaluation, Cramer\'s rule',
                        'Matrices — algebra, transpose, adjoint, inverse, rank'
                    ]
                },
                {
                    id: 'coordinate', name: 'Coordinate Geometry', q: 8, hours: 22, priority: 'critical',
                    note: 'Formula-heavy and highly predictable — the best effort-to-marks ratio in the paper.',
                    topics: [
                        'Rectangular Cartesian coordinates and distance formulae',
                        'Section formula, centroid, incentre and area of a triangle',
                        'Equation of a straight line in all standard forms',
                        'Angle between lines, intersection of lines, perpendicular distance',
                        'Pair of straight lines',
                        'Equation of a circle, tangents and normals to a circle',
                        'Parabola — standard equation, focus, directrix, latus rectum',
                        'Ellipse — standard equation, eccentricity, foci',
                        'Hyperbola — standard equation, eccentricity, asymptotes'
                    ]
                },
                {
                    id: 'probstat', name: 'Probability & Statistics', q: 7, hours: 18, priority: 'high',
                    note: 'Overlaps heavily with Set Theory and Permutations & Combinations — study them together.',
                    topics: [
                        'Basic concepts of probability, sample space and events',
                        'Addition and multiplication theorems of probability',
                        'Dependent and independent events, conditional probability',
                        'Bayes\' theorem (simple applications)',
                        'Averages — mean, median, mode',
                        'Frequency distributions',
                        'Measures of central tendency',
                        'Measures of dispersion — range, mean deviation, variance, standard deviation'
                    ]
                },
                {
                    id: 'trigonometry', name: 'Trigonometry', q: 6, hours: 16, priority: 'high',
                    note: 'Identity manipulation and properties of triangles dominate; heights & distances appear most years.',
                    topics: [
                        'Simple trigonometric identities',
                        'Trigonometric ratios of compound, multiple and sub-multiple angles',
                        'Trigonometric equations and their general solutions',
                        'Properties of triangles — sine rule, cosine rule, projection formulae',
                        'Solution of triangles, area of a triangle, in-radius and circum-radius',
                        'Inverse trigonometric functions',
                        'Heights and distances'
                    ]
                },
                {
                    id: 'vectors', name: 'Vectors', q: 5, hours: 13, priority: 'medium',
                    note: 'Small, self-contained and mechanical. High return for a short study block.',
                    topics: [
                        'Position vector, addition and subtraction of vectors',
                        'Components of a vector, direction cosines and direction ratios',
                        'Scalar (dot) product and its applications',
                        'Vector (cross) product and its applications',
                        'Scalar triple product and coplanarity',
                        'Application to simple geometrical problems',
                        'Application to mechanics — work done, moment of a force'
                    ]
                },
                {
                    id: 'settheory', name: 'Set Theory & Counting', q: 5, hours: 13, priority: 'medium',
                    note: 'Permutations & combinations questions here also unlock the probability questions.',
                    topics: [
                        'Concept of sets, subsets and power sets',
                        'Union, intersection, difference and complement',
                        'Cardinality and the inclusion–exclusion principle',
                        'Venn diagrams for two and three sets',
                        'Elementary counting — fundamental principle of counting',
                        'Permutations — with and without repetition, circular permutations',
                        'Combinations and their standard identities'
                    ]
                }
            ]
        },
        {
            id: 'reasoning',
            name: 'Analytical Ability & Logical Reasoning',
            short: 'Reasoning',
            icon: '🧩',
            colorClass: 's-reasoning',
            color: '#0a66c2',
            q: 40,
            course: 'reasoning',
            blurb: 'One third of the paper, no syllabus to "finish" — pure speed and pattern recognition.',
            units: [
                {
                    id: 'puzzles', name: 'Seating Arrangement & Puzzles', q: 6, hours: 16, priority: 'critical',
                    note: 'Usually set-based (4–5 questions from one puzzle) — cracking one set swings 60+ marks.',
                    topics: [
                        'Linear seating arrangement (single and double row)',
                        'Circular and rectangular seating arrangement',
                        'Floor and flat-based puzzles',
                        'Scheduling puzzles — days, months, years',
                        'Categorisation / matrix puzzles with multiple attributes',
                        'Ordering and ranking'
                    ]
                },
                {
                    id: 'series', name: 'Number & Letter Series', q: 5, hours: 10, priority: 'critical',
                    note: 'Fastest-solved questions in the paper. Build a mental library of difference patterns.',
                    topics: [
                        'Number series — missing term and wrong term',
                        'Difference, product, square and cube based patterns',
                        'Alphabet and letter series',
                        'Alphanumeric and mixed series',
                        'Analogy-based series completion'
                    ]
                },
                {
                    id: 'syllogism', name: 'Syllogisms & Logical Deduction', q: 5, hours: 12, priority: 'critical',
                    note: 'Fully rule-based — once Venn technique is mastered, accuracy approaches 100%.',
                    topics: [
                        'Syllogism — all / some / no statements',
                        'Venn diagram method and possibility cases',
                        'Statement and conclusion',
                        'Statement and assumption',
                        'Course of action',
                        'Cause and effect',
                        'Logical consistency of arguments'
                    ]
                },
                {
                    id: 'datainterp', name: 'Data Interpretation', q: 5, hours: 12, priority: 'high',
                    note: 'Set-based and calculation-heavy. Percentage and ratio fluency is the real skill being tested.',
                    topics: [
                        'Tabular data interpretation',
                        'Bar graphs and line charts',
                        'Pie charts and percentage distribution',
                        'Mixed and caselet data sets',
                        'Approximation and comparison techniques'
                    ]
                },
                {
                    id: 'relations', name: 'Blood Relations & Direction Sense', q: 4, hours: 8, priority: 'high',
                    note: 'Short, mechanical and near-guaranteed marks if you draw rather than reason verbally.',
                    topics: [
                        'Blood relations — direct and coded',
                        'Family tree construction',
                        'Direction and distance problems',
                        'Shadow-based direction questions',
                        'Turning and displacement problems'
                    ]
                },
                {
                    id: 'analogy', name: 'Analogy & Classification', q: 4, hours: 7, priority: 'high',
                    note: 'Vocabulary and general-awareness flavoured; quick wins under time pressure.',
                    topics: [
                        'Word analogy and relationship types',
                        'Number and letter analogy',
                        'Classification — odd one out',
                        'Semantic and symbolic relationships'
                    ]
                },
                {
                    id: 'coding', name: 'Coding–Decoding', q: 3, hours: 7, priority: 'medium',
                    note: 'Letter-shift and substitution patterns recur across years.',
                    topics: [
                        'Letter coding and shifting patterns',
                        'Number and symbol coding',
                        'Substitution coding',
                        'Conditional and matrix coding',
                        'Coded inequalities'
                    ]
                },
                {
                    id: 'datasuff', name: 'Data Sufficiency', q: 3, hours: 7, priority: 'medium',
                    note: 'Do not solve — only decide whether it is solvable. That discipline is the entire trick.',
                    topics: [
                        'Two-statement data sufficiency format',
                        'Three-statement data sufficiency format',
                        'Quantitative data sufficiency',
                        'Reasoning-based data sufficiency'
                    ]
                },
                {
                    id: 'clocks', name: 'Clocks, Calendars & Cubes', q: 3, hours: 8, priority: 'medium',
                    note: 'Formula-driven. A single afternoon of practice locks these in permanently.',
                    topics: [
                        'Clock angles and coincidence of hands',
                        'Faulty and mirror clocks',
                        'Calendar — odd days and day-of-week calculation',
                        'Cubes and cuboids — painted cube problems',
                        'Dice and spatial visualisation'
                    ]
                },
                {
                    id: 'venn', name: 'Logical Venn & Set Reasoning', q: 2, hours: 5, priority: 'low',
                    note: 'Shares its entire toolkit with Set Theory in Mathematics.',
                    topics: [
                        'Logical Venn diagrams',
                        'Set-based counting from diagrams',
                        'Maximum and minimum overlap problems'
                    ]
                }
            ]
        },
        {
            id: 'computer',
            name: 'Computer Awareness',
            short: 'Computer',
            icon: '💻',
            colorClass: 's-computer',
            color: '#12b76a',
            q: 20,
            course: 'computer',
            blurb: 'Small, tightly bounded syllabus. The highest marks-per-hour section in the whole exam.',
            units: [
                {
                    id: 'organisation', name: 'Computer Basics & Organisation', q: 6, hours: 12, priority: 'critical',
                    note: 'Officially named in the syllabus: CPU organisation and instruction structure.',
                    topics: [
                        'Organisation of a computer — von Neumann model',
                        'Central Processing Unit (CPU) — ALU, control unit, registers',
                        'Structure of instructions in the CPU, instruction cycle',
                        'Instruction formats and addressing modes',
                        'Buses — address, data and control',
                        'Generations and classification of computers',
                        'System software vs application software'
                    ]
                },
                {
                    id: 'datarep', name: 'Number Systems & Data Representation', q: 5, hours: 11, priority: 'critical',
                    note: 'Base conversion appears every single year — make it automatic.',
                    topics: [
                        'Binary, octal, decimal and hexadecimal number systems',
                        'Conversion between number systems',
                        'Representation of characters — ASCII, EBCDIC, Unicode',
                        'Representation of integers — signed magnitude, 1\'s and 2\'s complement',
                        'Representation of fractions',
                        'Floating point representation of numbers',
                        'Normalised floating point representation'
                    ]
                },
                {
                    id: 'memory', name: 'Memory & I/O Devices', q: 3, hours: 7, priority: 'high',
                    note: 'Definition-level recall. Memory hierarchy and backup devices are the usual targets.',
                    topics: [
                        'Computer memory and memory organisation',
                        'Memory hierarchy — registers, cache, primary, secondary',
                        'RAM, ROM, PROM, EPROM, EEPROM',
                        'Cache mapping basics and locality of reference',
                        'Input and output devices',
                        'Back-up devices and storage media'
                    ]
                },
                {
                    id: 'binarith', name: 'Binary Arithmetic', q: 3, hours: 7, priority: 'high',
                    note: 'Explicitly listed in the syllabus, including two\'s complement arithmetic.',
                    topics: [
                        'Binary addition and subtraction',
                        'Binary multiplication and division',
                        'Two\'s complement arithmetic',
                        'Overflow detection in signed arithmetic',
                        'Simple arithmetic in octal and hexadecimal'
                    ]
                },
                {
                    id: 'boolean', name: 'Boolean Algebra & Truth Tables', q: 3, hours: 7, priority: 'high',
                    note: 'Syllabus explicitly pairs Boolean algebra with truth tables and Venn diagrams.',
                    topics: [
                        'Boolean algebra — postulates and laws',
                        'De Morgan\'s theorems',
                        'Truth tables and logic gates',
                        'Simplification of Boolean expressions',
                        'Sum of products and product of sums',
                        'Karnaugh map basics',
                        'Venn diagrams in Boolean context'
                    ]
                }
            ]
        },
        {
            id: 'english',
            name: 'General English',
            short: 'English',
            icon: '📖',
            colorClass: 's-english',
            color: '#f79009',
            q: 10,
            course: 'english',
            blurb: 'Smallest section — but 120 marks that most aspirants leave on the table by not revising vocabulary.',
            units: [
                {
                    id: 'vocab', name: 'Vocabulary & Word Power', q: 3, hours: 12, priority: 'high',
                    note: 'Pure recall. Ten words a day from now beats any last-week cramming.',
                    topics: [
                        'Synonyms',
                        'Antonyms',
                        'Meaning of words and phrases',
                        'One-word substitution',
                        'Commonly confused word pairs',
                        'Word power — roots, prefixes and suffixes'
                    ]
                },
                {
                    id: 'comprehension', name: 'Reading Comprehension', q: 3, hours: 8, priority: 'high',
                    note: 'Usually one passage with multiple questions — read the questions first.',
                    topics: [
                        'Short passage comprehension',
                        'Identifying the main idea and tone',
                        'Inference-based questions',
                        'Vocabulary in context',
                        'Technical and scientific passages'
                    ]
                },
                {
                    id: 'grammar', name: 'Basic English Grammar', q: 2, hours: 8, priority: 'medium',
                    note: 'The syllabus names verbs, prepositions and articles specifically.',
                    topics: [
                        'Correct forms of verbs and subject–verb agreement',
                        'Tenses and their sequence',
                        'Prepositions',
                        'Articles',
                        'Pronouns, adjectives and adverbs',
                        'Active and passive voice; direct and indirect speech'
                    ]
                },
                {
                    id: 'usage', name: 'Sentence Correction & Technical Writing', q: 2, hours: 6, priority: 'medium',
                    note: 'Spot-the-error and sentence improvement formats; technical writing is named in the syllabus.',
                    topics: [
                        'Spotting errors in sentences',
                        'Sentence improvement and correction',
                        'Idioms and phrases',
                        'Sentence rearrangement (para jumbles)',
                        'Fill in the blanks — single and double',
                        'Technical writing conventions and clarity'
                    ]
                }
            ]
        }
    ];

    /* ---- Derived helpers ---- */
    App.sectionById = (id) => App.syllabus.find(s => s.id === id);

    App.allUnits = () => App.syllabus.flatMap(s => s.units.map(u => Object.assign({ section: s }, u)));

    App.topicKey = (sectionId, unitId, i) => `${sectionId}.${unitId}.${i}`;

    App.unitProgress = (sectionId, unit) => {
        const total = unit.topics.length;
        let done = 0;
        for (let i = 0; i < total; i++) if (App.isDone(App.topicKey(sectionId, unit.id, i))) done++;
        return { done, total, pct: total ? Math.round(done / total * 100) : 0 };
    };

    App.sectionProgress = (section) => {
        let done = 0, total = 0;
        section.units.forEach(u => {
            const p = App.unitProgress(section.id, u);
            done += p.done; total += p.total;
        });
        return { done, total, pct: total ? Math.round(done / total * 100) : 0 };
    };

    App.overallProgress = () => {
        let done = 0, total = 0;
        App.syllabus.forEach(s => { const p = App.sectionProgress(s); done += p.done; total += p.total; });
        return { done, total, pct: total ? Math.round(done / total * 100) : 0 };
    };

    App.totalStudyHours = () => App.allUnits().reduce((a, u) => a + u.hours, 0);

    /* Marks a unit is expected to be worth, using the official 12 marks/question. */
    App.unitMarks = (unit) => unit.q * App.exam.markCorrect;
})();
