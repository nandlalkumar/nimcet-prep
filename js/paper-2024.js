/* ===========================================================
   NIMCET Prep 2027 — Full-length paper, 2024 pattern

   PATTERN-BASED, NOT VERBATIM. NIMCET releases answer keys and
   challenge reports but never the paper itself. Every question
   here is original, written to match the 2024 cycle's topic mix,
   difficulty spread and phrasing.

   Note: the mock engine shuffles option order on every attempt,
   so the position of the correct choice below carries no signal.
   =========================================================== */
(function () {
    const App = window.NIMCET;

    const Q = (section, topic, q, a, c, why) => ({ section, topic, q, a, c, why });

    App.registerPaper({
        id: 'p2024',
        kind: 'full',
        title: 'Full-Length Paper 3 — 2024 Pattern',
        durationMin: 120,
        blurb: 'A third complete 120-question paper on the 2024 distribution. Denser algebra and probability, with a heavier data-interpretation block than Papers 1 and 2.',
        questions: [
            /* ================= MATHEMATICS (50) ================= */

            /* ---- Calculus — 10 ---- */
            Q('math', 'Calculus', 'The value of lim<sub>x→0</sub> (sin 5x)/(3x) is:', ['5/3', '3/5', '1', '15'], 0,
                'Write as (5/3)·(sin5x)/(5x). The bracket tends to 1, leaving 5/3.'),
            Q('math', 'Calculus', 'If y = x³ − 3x² + 2, then the value of dy/dx at x = 2 is:', ['0', '2', '−2', '6'], 0,
                'dy/dx = 3x² − 6x. At x = 2 this is 12 − 12 = 0.'),
            Q('math', 'Calculus', '∫ sec²x dx equals:', ['tan x + C', 'sec x + C', 'cot x + C', 'sec x tan x + C'], 0,
                'The derivative of tan x is sec²x, so the integral reverses it.'),
            Q('math', 'Calculus', 'The value of ∫₁² (1/x) dx is:', ['ln 2', '1/2', 'ln 3', '2'], 0,
                '∫(1/x)dx = ln|x|, so the value is ln2 − ln1 = ln2.'),
            Q('math', 'Calculus', 'If y = e^x sin x, then dy/dx equals:', ['e^x(sin x + cos x)', 'e^x cos x', 'e^x(sin x − cos x)', 'e^x sin x'], 0,
                'Product rule: e^x·sin x + e^x·cos x = e^x(sin x + cos x).'),
            Q('math', 'Calculus', 'The function f(x) = x² − 4x + 7 attains its minimum value at:', ['x = 2', 'x = 4', 'x = 0', 'x = −2'], 0,
                'f′(x) = 2x − 4 = 0 gives x = 2, and f″ = 2 > 0 confirms a minimum.'),
            Q('math', 'Calculus', 'lim<sub>x→2</sub> (x² − 4)/(x − 2) equals:', ['4', '0', '2', 'Does not exist'], 0,
                'Factor the numerator as (x−2)(x+2) and cancel, leaving x + 2 → 4.'),
            Q('math', 'Calculus', 'The derivative of tan⁻¹x is:', ['1/(1 + x²)', '1/(1 − x²)', '1/√(1 − x²)', '−1/(1 + x²)'], 0,
                'This is the standard derivative of the inverse tangent.'),
            Q('math', 'Calculus', '∫₀^π sin x dx equals:', ['2', '0', '1', 'π'], 0,
                '[−cos x]₀^π = −(−1) − (−1) = 2.'),
            Q('math', 'Calculus', 'If f(x) = 3x⁴, then f″(x) equals:', ['36x²', '12x³', '36x³', '12x²'], 0,
                'f′ = 12x³ and differentiating again gives 36x².'),

            /* ---- Algebra — 9 ---- */
            Q('math', 'Algebra', 'The roots of x² − 7x + 12 = 0 are:', ['3 and 4', '2 and 6', '−3 and −4', '1 and 12'], 0,
                'The factors are (x − 3)(x − 4), giving roots 3 and 4.'),
            Q('math', 'Algebra', 'The discriminant of 2x² + 3x + 5 = 0 indicates the roots are:', ['Complex and unequal', 'Real and equal', 'Real and unequal', 'Real and rational'], 0,
                'D = 9 − 40 = −31 < 0, so the roots are a complex conjugate pair.'),
            Q('math', 'Algebra', 'The sum of the first 20 natural numbers is:', ['210', '200', '190', '400'], 0,
                'n(n + 1)/2 = 20 × 21/2 = 210.'),
            Q('math', 'Algebra', 'If log x = 2 (base 10), then x equals:', ['100', '20', '10', '1000'], 0,
                '10² = 100.'),
            Q('math', 'Algebra', 'The value of the determinant | 2 3 ; 4 5 | is:', ['−2', '2', '22', '−22'], 0,
                'For a 2×2 determinant, ad − bc = (2)(5) − (3)(4) = 10 − 12 = −2.'),
            Q('math', 'Algebra', 'If A is a square matrix such that A² = A, then A is called:', ['Idempotent', 'Nilpotent', 'Orthogonal', 'Singular'], 0,
                'A matrix equal to its own square is idempotent by definition.'),
            Q('math', 'Algebra', 'The arithmetic mean of 8 and 18 is:', ['13', '12', '26', '144'], 0,
                'AM = (8 + 18)/2 = 13.'),
            Q('math', 'Algebra', 'The 5th term of the GP 2, 6, 18, … is:', ['162', '54', '486', '108'], 0,
                'a = 2, r = 3. a₅ = 2 × 3⁴ = 2 × 81 = 162.'),
            Q('math', 'Algebra', 'If x + 1/x = 3, then x² + 1/x² equals:', ['7', '9', '11', '6'], 0,
                'Squaring gives x² + 2 + 1/x² = 9, so x² + 1/x² = 7.'),

            /* ---- Coordinate Geometry — 8 ---- */
            Q('math', 'Coordinate Geometry', 'The equation of the line with slope 3 passing through (2, 1) is:', ['3x − y − 5 = 0', '3x + y − 7 = 0', 'x − 3y + 1 = 0', '3x − y + 5 = 0'], 0,
                'y − 1 = 3(x − 2) gives y = 3x − 5, i.e. 3x − y − 5 = 0.'),
            Q('math', 'Coordinate Geometry', 'The centroid of a triangle with vertices (1, 2), (3, 4) and (5, 0) is:', ['(3, 2)', '(2, 3)', '(9, 6)', '(3, 3)'], 0,
                'Centroid = average of the coordinates = ((1+3+5)/3, (2+4+0)/3) = (3, 2).'),
            Q('math', 'Coordinate Geometry', 'Two lines are perpendicular if the product of their slopes is:', ['−1', '1', '0', 'Undefined'], 0,
                'Perpendicularity requires m₁m₂ = −1 (for non-vertical lines).'),
            Q('math', 'Coordinate Geometry', 'The radius of the circle x² + y² = 49 is:', ['7', '49', '14', '√7'], 0,
                'Comparing with x² + y² = r² gives r = 7.'),
            Q('math', 'Coordinate Geometry', 'The directrix of the parabola y² = 4x is:', ['x = −1', 'x = 1', 'y = −1', 'y = 1'], 0,
                'For y² = 4ax with a = 1, the directrix is x = −a = −1.'),
            Q('math', 'Coordinate Geometry', 'The distance of the point (3, 4) from the origin is:', ['5', '7', '25', '√7'], 0,
                '√(9 + 16) = 5.'),
            Q('math', 'Coordinate Geometry', 'The x-intercept of the line 4x + 5y = 20 is:', ['5', '4', '20', '−5'], 0,
                'Set y = 0: 4x = 20, so x = 5.'),
            Q('math', 'Coordinate Geometry', 'The foci of the ellipse x²/25 + y²/9 = 1 lie at:', ['(±4, 0)', '(0, ±4)', '(±5, 0)', '(±3, 0)'], 0,
                'c² = 25 − 9 = 16, so c = 4 and the foci are on the major (x) axis at (±4, 0).'),

            /* ---- Probability & Statistics — 7 ---- */
            Q('math', 'Probability & Statistics', 'A coin is tossed three times. The probability of getting exactly two heads is:', ['3/8', '1/2', '1/4', '1/8'], 0,
                'Favourable outcomes HHT, HTH, THH give 3 out of 8.'),
            Q('math', 'Probability & Statistics', 'The probability of drawing a red card from a standard pack is:', ['1/2', '1/4', '1/13', '1/26'], 0,
                '26 of the 52 cards are red, so the probability is 1/2.'),
            Q('math', 'Probability & Statistics', 'The mode of 4, 5, 5, 6, 7, 5, 8 is:', ['5', '6', '4', '7'], 0,
                'The value 5 occurs three times, more often than any other.'),
            Q('math', 'Probability & Statistics', 'If P(A) = 0.6, then P(not A) equals:', ['0.4', '0.6', '1.6', '0.36'], 0,
                'Complement rule: 1 − 0.6 = 0.4.'),
            Q('math', 'Probability & Statistics', 'The variance of 1, 2, 3, 4, 5 is:', ['2', '2.5', '3', '1.5'], 0,
                'Mean = 3. Squared deviations 4,1,0,1,4 sum to 10; 10/5 = 2.'),
            Q('math', 'Probability & Statistics', 'Two dice are rolled. The probability that both show the same number is:', ['1/6', '1/36', '1/12', '5/36'], 0,
                'Six doublets out of 36 outcomes gives 6/36 = 1/6.'),
            Q('math', 'Probability & Statistics', 'For a symmetric distribution, mean, median and mode are:', ['All equal', 'All different', 'Mean > median > mode', 'Mode > median > mean'], 0,
                'Perfect symmetry places all three measures of central tendency at the same point.'),

            /* ---- Trigonometry — 6 ---- */
            Q('math', 'Trigonometry', 'The value of cos 0° is:', ['1', '0', '1/2', '√3/2'], 0,
                'The cosine of zero is 1.'),
            Q('math', 'Trigonometry', 'The value of tan 45° + cot 45° is:', ['2', '1', '0', '√2'], 0,
                'Both tan45° and cot45° equal 1, so the sum is 2.'),
            Q('math', 'Trigonometry', 'sin²θ + cos²θ equals:', ['1', '0', '2', 'sin 2θ'], 0,
                'This is the fundamental Pythagorean identity.'),
            Q('math', 'Trigonometry', 'If cos θ = 1/2 and θ is acute, then θ equals:', ['60°', '30°', '45°', '90°'], 0,
                'cos60° = 1/2.'),
            Q('math', 'Trigonometry', 'The value of cos 2θ in terms of tan θ is:', ['(1 − tan²θ)/(1 + tan²θ)', '(1 + tan²θ)/(1 − tan²θ)', '2tanθ/(1 + tan²θ)', '2tanθ/(1 − tan²θ)'], 0,
                'This is the standard half-angle substitution; the option with 2tanθ in the numerator is sin2θ.'),
            Q('math', 'Trigonometry', 'A tower subtends an angle of 45° at a point 30 m from its base. Its height is:', ['30 m', '15 m', '30√3 m', '60 m'], 0,
                'tan45° = h/30 = 1, so h = 30 m.'),

            /* ---- Vectors — 5 ---- */
            Q('math', 'Vectors', 'If a = 3i + 4j, then |a| equals:', ['5', '7', '25', '12'], 0,
                '√(9 + 16) = 5.'),
            Q('math', 'Vectors', 'The dot product of two perpendicular vectors is:', ['0', '1', '−1', 'Their magnitude'], 0,
                'cos90° = 0, so the scalar product vanishes.'),
            Q('math', 'Vectors', 'If a and b are parallel, then a × b equals:', ['0', '1', '|a||b|', '−1'], 0,
                'sin0° = 0, so the cross product of parallel vectors is the zero vector.'),
            Q('math', 'Vectors', 'The unit vector along 3i + 4j is:', ['(3i + 4j)/5', '(3i + 4j)/7', '3i + 4j', '(3i + 4j)/25'], 0,
                'Divide the vector by its magnitude 5.'),
            Q('math', 'Vectors', 'The direction cosines of the vector i satisfy l, m, n =', ['1, 0, 0', '0, 1, 0', '1, 1, 1', '0, 0, 1'], 0,
                'The unit vector i points entirely along x, so l = 1 and m = n = 0.'),

            /* ---- Set Theory & Counting — 5 ---- */
            Q('math', 'Set Theory & Counting', 'The number of ways to choose 3 people from 8 is:', ['56', '336', '24', '112'], 0,
                '⁸C₃ = 8·7·6/(3·2·1) = 56.'),
            Q('math', 'Set Theory & Counting', 'The number of arrangements of the letters of the word MATH is:', ['24', '12', '16', '4'], 0,
                'Four distinct letters give 4! = 24.'),
            Q('math', 'Set Theory & Counting', 'If A ⊆ B, then A ∩ B equals:', ['A', 'B', '∅', 'A ∪ B'], 0,
                'Every element of A already lies in B, so the intersection is A itself.'),
            Q('math', 'Set Theory & Counting', 'The power set of {1, 2, 3} has how many elements?', ['8', '6', '3', '9'], 0,
                '2³ = 8 subsets, including the empty set and the set itself.'),
            Q('math', 'Set Theory & Counting', 'The number of 3-digit numbers formed from 1–5 without repetition is:', ['60', '125', '120', '10'], 0,
                '⁵P₃ = 5 × 4 × 3 = 60.'),

            /* ================= REASONING (40) ================= */

            /* ---- Seating Arrangement & Puzzles — 6 ---- */
            Q('reasoning', 'Seating Arrangement & Puzzles', 'A, B, C, D and E sit in a row. C is in the middle. A is at the left end. B is next to A. Where does E sit?', ['At the right end or next to C', 'Only at the right end', 'Only next to C', 'Cannot sit anywhere'], 0,
                'Positions 1 and 2 are A and B, position 3 is C, leaving D and E to fill positions 4 and 5 in either order.'),
            Q('reasoning', 'Seating Arrangement & Puzzles', 'In a queue of 25 people, Ram is 9th from the front. What is his position from the back?', ['17th', '16th', '18th', '15th'], 0,
                'Position from back = 25 − 9 + 1 = 17.'),
            Q('reasoning', 'Seating Arrangement & Puzzles', 'Five students scored differently. P scored more than Q but less than R. S scored the least. Who could be the highest scorer if T is not the highest?', ['R', 'P', 'Q', 'S'], 0,
                'R already beats P, which beats Q, and S is lowest. With T excluded, R is the highest.'),
            Q('reasoning', 'Seating Arrangement & Puzzles', 'Eight people sit around a circle facing the centre. How many people sit between any two people who are directly opposite each other, on one side?', ['3', '4', '2', '5'], 0,
                'Opposite seats are four apart, so three people sit between them along each arc.'),
            Q('reasoning', 'Seating Arrangement & Puzzles', 'A is taller than B. C is shorter than B but taller than D. Who is the shortest?', ['D', 'B', 'C', 'A'], 0,
                'The order is A > B > C > D, so D is shortest.'),
            Q('reasoning', 'Seating Arrangement & Puzzles', 'In a row of children, Ravi is 7th from the left and 11th from the right. How many children are in the row?', ['17', '18', '16', '19'], 0,
                'Total = 7 + 11 − 1 = 17, subtracting one because Ravi is counted twice.'),

            /* ---- Number & Letter Series — 5 ---- */
            Q('reasoning', 'Number & Letter Series', 'Find the next term: 5, 11, 23, 47, ?', ['95', '94', '96', '85'], 0,
                'Each term is double the previous plus one: 47 × 2 + 1 = 95.'),
            Q('reasoning', 'Number & Letter Series', 'Find the next term: 100, 81, 64, 49, ?', ['36', '25', '42', '30'], 0,
                'These are 10², 9², 8², 7², so the next is 6² = 36.'),
            Q('reasoning', 'Number & Letter Series', 'Find the missing letter: B, D, G, K, ?', ['P', 'O', 'N', 'Q'], 0,
                'Gaps grow by 2, 3, 4 then 5. K is the 11th letter; 11 + 5 = 16, which is P.'),
            Q('reasoning', 'Number & Letter Series', 'Find the next term: 1, 1, 2, 3, 5, 8, ?', ['13', '11', '12', '15'], 0,
                'This is the Fibonacci sequence: 5 + 8 = 13.'),
            Q('reasoning', 'Number & Letter Series', 'Find the odd one out: 3, 5, 7, 9, 11', ['9', '3', '5', '11'], 0,
                'All the others are prime; 9 = 3 × 3 is composite.'),

            /* ---- Syllogisms — 5 ---- */
            Q('reasoning', 'Syllogisms & Logical Deduction', 'Statements: All squares are rectangles. All rectangles are quadrilaterals. Conclusion I: All squares are quadrilaterals. Conclusion II: Some quadrilaterals are squares.', ['Both follow', 'Only I follows', 'Only II follows', 'Neither follows'], 0,
                'The chain gives I. Since squares exist and are quadrilaterals, II follows as well.'),
            Q('reasoning', 'Syllogisms & Logical Deduction', 'Statements: No bird is a mammal. All parrots are birds. Conclusion I: No parrot is a mammal. Conclusion II: Some mammals are parrots.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 0,
                'Parrots fall inside birds, which are wholly outside mammals, so I holds and II contradicts it.'),
            Q('reasoning', 'Syllogisms & Logical Deduction', 'Statements: Some teachers are writers. All writers are readers. Conclusion I: Some teachers are readers. Conclusion II: All teachers are readers.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 0,
                'Teachers who are writers must be readers, giving I. Nothing constrains the remaining teachers.'),
            Q('reasoning', 'Syllogisms & Logical Deduction', 'Statements: All metals conduct electricity. Copper is a metal. Conclusion I: Copper conducts electricity. Conclusion II: All conductors are metals.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 0,
                'I is a direct application. II inverts the statement and is not supported.'),
            Q('reasoning', 'Syllogisms & Logical Deduction', 'Statements: Some fruits are sweet. No sweet thing is bitter. Conclusion I: Some fruits are not bitter. Conclusion II: No fruit is bitter.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 0,
                'The sweet fruits cannot be bitter, so I holds. Fruits outside that overlap may still be bitter.'),

            /* ---- Data Interpretation — 5 ---- */
            Q('reasoning', 'Data Interpretation', 'A factory produced 200, 250, 300, 350 and 400 units over five months. What is the total production?', ['1500', '1450', '1550', '1400'], 0,
                '200 + 250 + 300 + 350 + 400 = 1500 units.'),
            Q('reasoning', 'Data Interpretation', 'From the same data, the average monthly production is:', ['300', '250', '350', '310'], 0,
                '1500 ÷ 5 = 300 units.'),
            Q('reasoning', 'Data Interpretation', 'From the same data, the percentage growth from month 1 to month 5 is:', ['100%', '50%', '200%', '75%'], 0,
                'Growth = (400 − 200)/200 = 1.0, i.e. 100%.'),
            Q('reasoning', 'Data Interpretation', 'In a class of 200 students, 40% study Maths. How many study Maths?', ['80', '60', '100', '120'], 0,
                '40% of 200 = 80.'),
            Q('reasoning', 'Data Interpretation', 'A pie chart shows four sectors of 90°, 120°, 60° and 90°. Which fraction of the whole does the largest sector represent?', ['1/3', '1/4', '1/6', '1/2'], 0,
                'The largest is 120°, and 120/360 = 1/3.'),

            /* ---- Blood Relations & Direction Sense — 4 ---- */
            Q('reasoning', 'Blood Relations & Direction Sense', 'Introducing a boy, a girl said, "He is the son of my father\'s only son." How is the boy related to the girl?', ['Nephew', 'Brother', 'Son', 'Cousin'], 0,
                'Her father\'s only son is her brother, so the boy is her brother\'s son — her nephew.'),
            Q('reasoning', 'Blood Relations & Direction Sense', 'P is the father of Q. Q is the sister of R. R is the son of S. How is S related to P?', ['Wife', 'Sister', 'Mother', 'Daughter'], 0,
                'R is P\'s child (Q\'s sibling), and S is R\'s mother, so S is P\'s wife.'),
            Q('reasoning', 'Blood Relations & Direction Sense', 'A man walks 4 km east, then 3 km north. How far is he from the starting point?', ['5 km', '7 km', '1 km', '12 km'], 0,
                'The legs are perpendicular, so the displacement is √(16 + 9) = 5 km.'),
            Q('reasoning', 'Blood Relations & Direction Sense', 'If you face south and turn 90° anticlockwise, which direction do you face?', ['East', 'West', 'North', 'South'], 0,
                'Anticlockwise from south goes to east.'),

            /* ---- Analogy & Classification — 4 ---- */
            Q('reasoning', 'Analogy & Classification', 'Book : Author :: Painting : ?', ['Artist', 'Canvas', 'Colour', 'Museum'], 0,
                'The relation is creation to its creator.'),
            Q('reasoning', 'Analogy & Classification', 'Hunger : Food :: Thirst : ?', ['Water', 'Drink', 'Glass', 'Dry'], 0,
                'The relation is a need to the thing that satisfies it.'),
            Q('reasoning', 'Analogy & Classification', 'Find the odd one out: Copper, Iron, Silver, Plastic', ['Plastic', 'Copper', 'Iron', 'Silver'], 0,
                'The other three are metals; plastic is a synthetic polymer.'),
            Q('reasoning', 'Analogy & Classification', '8 : 512 :: 5 : ?', ['125', '25', '100', '625'], 0,
                'The relation is a number to its cube, and 5³ = 125.'),

            /* ---- Coding–Decoding — 3 ---- */
            Q('reasoning', 'Coding–Decoding', 'If BOOK is coded as CPPL, then WORD is coded as:', ['XPSE', 'XPSD', 'WPSE', 'XQSE'], 0,
                'Each letter advances by one: W→X, O→P, R→S, D→E.'),
            Q('reasoning', 'Coding–Decoding', 'If in a code TEACHER is written as QBXZEBO, the code replaces each letter by:', ['The letter three places before it', 'The letter three places after it', 'The reverse of the alphabet', 'The next vowel'], 0,
                'T→Q, E→B, A→X (wrapping) — a shift three positions backwards.'),
            Q('reasoning', 'Coding–Decoding', 'If RED is coded as 27, using A = 1, B = 2 …, what does RED sum to?', ['27', '25', '30', '23'], 0,
                'R + E + D = 18 + 5 + 4 = 27.'),

            /* ---- Data Sufficiency — 3 ---- */
            Q('reasoning', 'Data Sufficiency', 'What is the age of the father? (I) The father is 30 years older than the son  (II) The son is 12 years old', ['Both statements together are needed', 'Statement I alone is sufficient', 'Statement II alone is sufficient', 'Even together they are insufficient'], 0,
                'Only by combining them do we get 12 + 30 = 42 years.'),
            Q('reasoning', 'Data Sufficiency', 'Is x > 0? (I) x² > 0  (II) x³ > 0', ['Statement II alone is sufficient', 'Statement I alone is sufficient', 'Both together are needed', 'Even together they are insufficient'], 0,
                'x² > 0 only rules out zero. A positive cube, however, forces x itself to be positive.'),
            Q('reasoning', 'Data Sufficiency', 'What is the perimeter of a square? (I) Its area is 36 cm²  (II) Its diagonal is 6√2 cm', ['Either statement alone is sufficient', 'Only I is sufficient', 'Only II is sufficient', 'Both together are needed'], 0,
                'Area 36 gives side 6; diagonal 6√2 also gives side 6. Either route yields a perimeter of 24 cm.'),

            /* ---- Clocks, Calendars & Cubes — 3 ---- */
            Q('reasoning', 'Clocks, Calendars & Cubes', 'The angle between the hands of a clock at 6:00 is:', ['180°', '90°', '150°', '120°'], 0,
                'The hands are six hour-marks apart: 6 × 30° = 180°.'),
            Q('reasoning', 'Clocks, Calendars & Cubes', 'A cube is painted on all faces and cut into 27 smaller cubes. How many have exactly three painted faces?', ['8', '12', '6', '1'], 0,
                'Only the eight corner cubes show three painted faces.'),
            Q('reasoning', 'Clocks, Calendars & Cubes', 'If 1 January 2024 was a Monday, what day was 1 February 2024?', ['Thursday', 'Wednesday', 'Friday', 'Tuesday'], 0,
                'January has 31 days, and 31 mod 7 = 3. Three days after Monday is Thursday.'),

            /* ---- Logical Venn — 2 ---- */
            Q('reasoning', 'Logical Venn & Set Reasoning', 'Which diagram represents Animals, Dogs and Puppies?', ['Three concentric circles, Puppies innermost', 'Three disjoint circles', 'Two overlapping circles inside a third', 'One circle overlapping two disjoint circles'], 0,
                'Every puppy is a dog and every dog is an animal, so the sets nest one inside the other.'),
            Q('reasoning', 'Logical Venn & Set Reasoning', 'In a survey of 100 people, 60 like tea, 50 like coffee and 20 like both. How many like neither?', ['10', '20', '30', '0'], 0,
                'Tea or coffee = 60 + 50 − 20 = 90, so 100 − 90 = 10 like neither.'),

            /* ================= COMPUTER AWARENESS (20) ================= */

            /* ---- Computer Basics & Organisation — 6 ---- */
            Q('computer', 'Computer Basics & Organisation', 'Which part of the CPU directs the flow of instructions and data?', ['Control unit', 'ALU', 'Cache', 'Bus'], 0,
                'The control unit decodes instructions and coordinates the other components.'),
            Q('computer', 'Computer Basics & Organisation', 'An interpreter differs from a compiler in that it:', ['Translates and executes one statement at a time', 'Produces an executable file', 'Works only on machine code', 'Is always faster'], 0,
                'An interpreter processes the program statement by statement rather than all at once.'),
            Q('computer', 'Computer Basics & Organisation', 'Which of the following is NOT an operating system?', ['Oracle', 'Linux', 'Windows', 'macOS'], 0,
                'Oracle is a database management system, not an operating system.'),
            Q('computer', 'Computer Basics & Organisation', 'The physical components of a computer are collectively called:', ['Hardware', 'Software', 'Firmware', 'Middleware'], 0,
                'Hardware refers to the tangible parts of the machine.'),
            Q('computer', 'Computer Basics & Organisation', 'The first electronic general-purpose computer is generally taken to be:', ['ENIAC', 'UNIVAC', 'EDSAC', 'IBM 360'], 0,
                'ENIAC, completed in 1945, is conventionally cited as the first general-purpose electronic computer.'),
            Q('computer', 'Computer Basics & Organisation', 'In the von Neumann architecture, instructions and data are:', ['Stored in the same memory', 'Stored in separate memories', 'Never stored', 'Stored only in registers'], 0,
                'The stored-program concept keeps instructions and data in one shared memory.'),

            /* ---- Number Systems & Data Representation — 5 ---- */
            Q('computer', 'Number Systems & Data Representation', 'The decimal equivalent of the binary number 1101 is:', ['13', '11', '14', '12'], 0,
                '8 + 4 + 0 + 1 = 13.'),
            Q('computer', 'Number Systems & Data Representation', 'The hexadecimal equivalent of the decimal number 255 is:', ['FF', 'EE', 'F0', '100'], 0,
                '255 = 15 × 16 + 15, and 15 is F in hexadecimal.'),
            Q('computer', 'Number Systems & Data Representation', 'How many distinct values can 4 bits represent?', ['16', '8', '4', '32'], 0,
                '2⁴ = 16.'),
            Q('computer', 'Number Systems & Data Representation', 'The base of the octal number system is:', ['8', '2', '16', '10'], 0,
                'Octal uses the digits 0–7, so its base is 8.'),
            Q('computer', 'Number Systems & Data Representation', 'Which code is used to represent characters in most modern systems, superseding plain ASCII?', ['Unicode', 'BCD', 'Gray code', 'EBCDIC'], 0,
                'Unicode extends character representation far beyond the 128 symbols of ASCII.'),

            /* ---- Memory & I/O — 3 ---- */
            Q('computer', 'Memory & I/O Devices', 'Cache memory sits between:', ['The CPU and main memory', 'Main memory and the hard disk', 'The keyboard and the CPU', 'Two hard disks'], 0,
                'Cache holds recently used data close to the processor to hide main-memory latency.'),
            Q('computer', 'Memory & I/O Devices', '1 GB equals how many megabytes?', ['1024', '1000', '512', '2048'], 0,
                'In the binary convention 1 GB = 2¹⁰ MB = 1024 MB.'),
            Q('computer', 'Memory & I/O Devices', 'Which of the following is both an input and an output device?', ['Touch screen', 'Printer', 'Mouse', 'Microphone'], 0,
                'A touch screen displays output and accepts touch input.'),

            /* ---- Binary Arithmetic — 3 ---- */
            Q('computer', 'Binary Arithmetic', 'The binary subtraction 1010 − 0110 gives:', ['0100', '0110', '1100', '1000'], 0,
                '10 − 6 = 4, and 4 is 0100 in binary.'),
            Q('computer', 'Binary Arithmetic', "The 1's complement of 1001 is:", ['0110', '1001', '0111', '1010'], 0,
                "The one's complement simply inverts every bit."),
            Q('computer', 'Binary Arithmetic', 'The binary addition 111 + 001 gives:', ['1000', '111', '110', '1001'], 0,
                '7 + 1 = 8, which is 1000 in binary.'),

            /* ---- Boolean Algebra — 3 ---- */
            Q('computer', 'Boolean Algebra & Truth Tables', 'The output of an AND gate is 1 only when:', ['All inputs are 1', 'Any input is 1', 'All inputs are 0', 'The inputs differ'], 0,
                'An AND gate requires every input to be high.'),
            Q('computer', 'Boolean Algebra & Truth Tables', 'The Boolean expression A + A′ equals:', ['1', '0', 'A', "A′"], 0,
                'A variable ORed with its complement covers every case, giving 1.'),
            Q('computer', 'Boolean Algebra & Truth Tables', 'A NAND gate is equivalent to:', ['An AND gate followed by a NOT gate', 'An OR gate followed by a NOT gate', 'Two AND gates', 'An XOR gate'], 0,
                'NAND is literally "NOT AND" — the inverted output of an AND gate.'),

            /* ================= GENERAL ENGLISH (10) ================= */

            /* ---- Vocabulary — 3 ---- */
            Q('english', 'Vocabulary & Word Power', 'Choose the synonym of DILIGENT:', ['Hardworking', 'Lazy', 'Careless', 'Rude'], 0,
                'Diligent describes persistent, careful effort.'),
            Q('english', 'Vocabulary & Word Power', 'Choose the antonym of AMPLE:', ['Insufficient', 'Large', 'Generous', 'Wide'], 0,
                'Ample means more than enough, so its opposite is insufficient.'),
            Q('english', 'Vocabulary & Word Power', 'The word METICULOUS most nearly means:', ['Extremely careful', 'Very fast', 'Rather dull', 'Openly hostile'], 0,
                'Meticulous describes close attention to detail.'),

            /* ---- Reading Comprehension — 3 ---- */
            Q('english', 'Reading Comprehension', 'Read the passage: "Automation has displaced routine clerical work far faster than it has displaced skilled trades. A machine can sort invoices in milliseconds, but it still struggles to rewire a building. The result is an unexpected inversion: tasks once considered lowly are now the harder ones to automate." <br><br>The passage suggests that skilled trades are:', ['Harder to automate than clerical work', 'Easier to automate than clerical work', 'Already fully automated', 'Disappearing quickly'], 0,
                'The passage contrasts millisecond invoice sorting with the difficulty of rewiring a building.'),
            Q('english', 'Reading Comprehension', 'From the same passage, the "unexpected inversion" refers to:', ['Manual tasks proving harder to automate than office tasks', 'Clerical wages rising above trade wages', 'Machines replacing all human work', 'Trades becoming less respected'], 0,
                'The final sentence defines the inversion as formerly "lowly" tasks now resisting automation.'),
            Q('english', 'Reading Comprehension', 'The author\'s attitude in the passage is best described as:', ['Observational', 'Angry', 'Despairing', 'Mocking'], 0,
                'The passage reports a pattern and draws a conclusion without emotional colouring.'),

            /* ---- Grammar — 2 ---- */
            Q('english', 'Basic English Grammar', 'Choose the correct sentence:', ['Each of the students has submitted the assignment.', 'Each of the students have submitted the assignment.', 'Each of the student have submitted the assignment.', 'Each of the students are submitting the assignment.'], 0,
                '"Each" is singular and governs the verb, so it takes "has".'),
            Q('english', 'Basic English Grammar', 'Fill in the blank: If I ____ you, I would accept the offer.', ['were', 'was', 'am', 'will be'], 0,
                'The second conditional uses the subjunctive "were" for hypothetical situations.'),

            /* ---- Usage — 2 ---- */
            Q('english', 'Sentence Correction & Technical Writing', 'Identify the error: "He is one of the best player in the team."', ['player should be players', 'is should be are', 'best should be better', 'No error'], 0,
                '"One of the best" must be followed by a plural noun — "players".'),
            Q('english', 'Sentence Correction & Technical Writing', 'Which sentence is written in the active voice?', ['The engineer tested the circuit.', 'The circuit was tested by the engineer.', 'The circuit has been tested.', 'Testing of the circuit was carried out.'], 0,
                'Only the first places the doer of the action in the subject position.')
        ]
    });
})();
