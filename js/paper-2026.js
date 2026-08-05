/* ===========================================================
   NIMCET Prep 2027 — Full-length paper, 2026 pattern

   IMPORTANT — WHAT THIS IS AND IS NOT
   -----------------------------------
   NIMCET does not release its question papers publicly; only
   answer keys and challenge reports are published. This paper is
   therefore ORIGINAL and PATTERN-BASED: each question is written
   to match the topic mix, difficulty spread and phrasing style of
   the 2026 cycle. It is NOT a reproduction of the actual paper,
   and no source claiming to have one is authoritative either.
   =========================================================== */
(function () {
    const App = window.NIMCET;

    const Q = (section, topic, q, a, c, why) => ({ section, topic, q, a, c, why });

    App.registerPaper({
        id: 'p2026',
        kind: 'full',
        title: 'Full-Length Paper 1 — 2026 Pattern',
        durationMin: 120,
        blurb: 'Complete 120-question paper matching the 2026 topic distribution: 50 Mathematics, 40 Reasoning, 20 Computer Awareness, 10 English.',
        questions: [
            /* ================= MATHEMATICS (50) ================= */
            /* Calculus — 10 */
            Q('math', 'Calculus', 'The value of lim<sub>x→0</sub> (sin 3x)/(sin 5x) is:', ['3/5', '5/3', '1', '0'], 0,
                'Divide numerator and denominator by x: (sin3x/x)/(sin5x/x) → (3·1)/(5·1) = 3/5.'),
            Q('math', 'Calculus', 'If y = x² ln x, then dy/dx equals:', ['2x ln x', '2x ln x + x', 'x + ln x', '2x + 1/x'], 1,
                'Product rule: (2x)(ln x) + (x²)(1/x) = 2x ln x + x.'),
            Q('math', 'Calculus', 'The value of ∫₀^(π/2) sin x dx is:', ['0', '1', '2', 'π/2'], 1,
                '∫sin x dx = −cos x. Evaluating: −cos(π/2) + cos(0) = 0 + 1 = 1.'),
            Q('math', 'Calculus', 'If y = e^(2x), then d²y/dx² equals:', ['2e^(2x)', '4e^(2x)', 'e^(2x)', '8e^(2x)'], 1,
                'First derivative 2e^(2x); differentiating again gives 4e^(2x).'),
            Q('math', 'Calculus', 'The value of lim<sub>x→0</sub> (e^(3x) − 1)/x is:', ['1', '3', '1/3', '0'], 1,
                'Using lim(e^(kx)−1)/x = k, the limit is 3.'),
            Q('math', 'Calculus', 'The slope of the tangent to y = x² − 4x + 3 at x = 1 is:', ['−2', '2', '0', '−4'], 0,
                'dy/dx = 2x − 4. At x = 1 this equals 2 − 4 = −2.'),
            Q('math', 'Calculus', 'The function f(x) = x³ − 6x² + 9x has a local maximum at:', ['x = 0', 'x = 1', 'x = 3', 'x = 2'], 1,
                'f′(x) = 3(x−1)(x−3) = 0 at x = 1, 3. f″(x) = 6x − 12; f″(1) = −6 < 0, so x = 1 is a local maximum.'),
            Q('math', 'Calculus', '∫ x e^x dx equals:', ['e^x(x + 1) + C', 'e^x(x − 1) + C', 'x e^x + C', 'e^x/x + C'], 1,
                'By parts with u = x: x·e^x − ∫e^x dx = xe^x − e^x = e^x(x − 1) + C.'),
            Q('math', 'Calculus', 'The area bounded by y = x², the x-axis and the lines x = 0 and x = 3 is:', ['9', '27', '3', '6'], 0,
                '∫₀³ x² dx = [x³/3]₀³ = 27/3 = 9 square units.'),
            Q('math', 'Calculus', 'At x = 2, the function f(x) = |x − 2| is:', ['Discontinuous', 'Continuous and differentiable', 'Continuous but not differentiable', 'Neither continuous nor differentiable'], 2,
                'The modulus function is continuous everywhere, but at the corner the left derivative is −1 and the right derivative is +1, so it is not differentiable there.'),

            /* Algebra — 9 */
            Q('math', 'Algebra', 'If α and β are the roots of x² − 6x + 8 = 0, then 1/α + 1/β equals:', ['3/4', '4/3', '6', '8'], 0,
                '1/α + 1/β = (α+β)/(αβ) = 6/8 = 3/4.'),
            Q('math', 'Algebra', 'The sum of the first 15 terms of the AP 2, 5, 8, … is:', ['335', '345', '350', '330'], 1,
                'a = 2, d = 3. S₁₅ = 15/2 [2(2) + 14(3)] = 15/2 (46) = 345.'),
            Q('math', 'Algebra', 'The 7th term of the GP 3, 6, 12, … is:', ['96', '192', '384', '128'], 1,
                'a = 3, r = 2. a₇ = 3 × 2⁶ = 3 × 64 = 192.'),
            Q('math', 'Algebra', 'The value of log₃ 81 is:', ['3', '4', '9', '27'], 1,
                '3⁴ = 81, so log₃81 = 4.'),
            Q('math', 'Algebra', 'If A is a 2×2 matrix with |A| = 2, then |3A| equals:', ['6', '9', '18', '12'], 2,
                '|kA| = kⁿ|A| for an n×n matrix. Here 3² × 2 = 9 × 2 = 18.'),
            Q('math', 'Algebra', 'If A is a 3×3 matrix with |A| = −2, then |A⁻¹| equals:', ['−2', '2', '−1/2', '1/2'], 2,
                '|A⁻¹| = 1/|A| = 1/(−2) = −1/2.'),
            Q('math', 'Algebra', 'If 2^(x+1) = 32, then x equals:', ['3', '4', '5', '6'], 1,
                '32 = 2⁵, so x + 1 = 5 giving x = 4.'),
            Q('math', 'Algebra', 'The geometric mean of 5 and 20 is:', ['10', '12.5', '100', '15'], 0,
                'GM = √(5 × 20) = √100 = 10. (12.5 is the arithmetic mean — a deliberate distractor.)'),
            Q('math', 'Algebra', 'If α and β are the roots of x² + px + q = 0, then α² + β² equals:', ['p² − 2q', 'p² + 2q', '2q − p²', 'p² − q'], 0,
                'α + β = −p and αβ = q. Then α² + β² = (α+β)² − 2αβ = p² − 2q.'),

            /* Coordinate Geometry — 8 */
            Q('math', 'Coordinate Geometry', 'The distance between the points (1, 2) and (4, 6) is:', ['5', '7', '25', '√7'], 0,
                '√[(4−1)² + (6−2)²] = √(9 + 16) = √25 = 5.'),
            Q('math', 'Coordinate Geometry', 'The midpoint of the segment joining (2, 3) and (6, 7) is:', ['(4, 5)', '(8, 10)', '(2, 2)', '(3, 4)'], 0,
                'Midpoint = ((2+6)/2, (3+7)/2) = (4, 5).'),
            Q('math', 'Coordinate Geometry', 'The slope of the line passing through (1, 2) and (3, 8) is:', ['2', '3', '4', '1/3'], 1,
                'm = (8 − 2)/(3 − 1) = 6/2 = 3.'),
            Q('math', 'Coordinate Geometry', 'The perpendicular distance of the origin from the line 3x + 4y − 12 = 0 is:', ['12/5', '5/12', '12', '3'], 0,
                '|3(0) + 4(0) − 12| / √(9 + 16) = 12/5.'),
            Q('math', 'Coordinate Geometry', 'The radius of the circle x² + y² − 4x + 6y − 12 = 0 is:', ['5', '4', '25', '12'], 0,
                'g = −2, f = 3, c = −12. r = √(g² + f² − c) = √(4 + 9 + 12) = √25 = 5.'),
            Q('math', 'Coordinate Geometry', 'The focus of the parabola y² = 8x is:', ['(0, 2)', '(2, 0)', '(4, 0)', '(0, 4)'], 1,
                'Comparing with y² = 4ax gives 4a = 8, so a = 2 and the focus is (a, 0) = (2, 0).'),
            Q('math', 'Coordinate Geometry', 'The eccentricity of the ellipse x²/25 + y²/16 = 1 is:', ['3/5', '4/5', '5/3', '9/25'], 0,
                'e = √(1 − b²/a²) = √(1 − 16/25) = √(9/25) = 3/5.'),
            Q('math', 'Coordinate Geometry', 'The centroid of the triangle with vertices (0,0), (3,0) and (0,6) is:', ['(1, 2)', '(1.5, 3)', '(3, 6)', '(2, 1)'], 0,
                'Centroid = ((0+3+0)/3, (0+0+6)/3) = (1, 2).'),

            /* Probability & Statistics — 7 */
            Q('math', 'Probability', 'A fair die is rolled once. The probability of getting an even number is:', ['1/3', '1/2', '2/3', '1/6'], 1,
                'Favourable outcomes 2, 4, 6 out of 6 total: 3/6 = 1/2.'),
            Q('math', 'Probability', 'Two fair coins are tossed. The probability of getting exactly one head is:', ['1/4', '1/2', '3/4', '1'], 1,
                'Sample space {HH, HT, TH, TT}. Exactly one head occurs in HT and TH: 2/4 = 1/2.'),
            Q('math', 'Probability', 'A card is drawn from a standard pack of 52. The probability that it is a king is:', ['1/52', '1/13', '1/4', '4/13'], 1,
                'There are 4 kings: 4/52 = 1/13.'),
            Q('math', 'Statistics', 'The mean of 2, 4, 6, 8 and 10 is:', ['5', '6', '7', '30'], 1,
                'Sum = 30, count = 5, mean = 6.'),
            Q('math', 'Statistics', 'The median of 3, 1, 4, 1, 5, 9, 2 is:', ['3', '4', '1', '5'], 0,
                'Sorted: 1, 1, 2, 3, 4, 5, 9. The middle (4th) value is 3.'),
            Q('math', 'Statistics', 'The variance of 1, 2, 3, 4, 5 is:', ['2', '2.5', '10', '√2'], 0,
                'Mean = 3. Squared deviations: 4, 1, 0, 1, 4 → sum 10. Variance = 10/5 = 2.'),
            Q('math', 'Probability', 'A bag contains 3 white and 2 black balls. One ball is drawn at random. P(white) is:', ['2/5', '3/5', '1/2', '3/2'], 1,
                '3 white out of 5 total = 3/5.'),

            /* Trigonometry — 6 */
            Q('math', 'Trigonometry', 'The value of sin 30° + cos 60° is:', ['1/2', '1', '√3/2', '0'], 1,
                'sin30° = 1/2 and cos60° = 1/2, so the sum is 1.'),
            Q('math', 'Trigonometry', 'The value of tan 45° × cot 45° is:', ['0', '1', '2', '1/2'], 1,
                'tan45° = 1 and cot45° = 1, so the product is 1.'),
            Q('math', 'Trigonometry', 'If sin θ = 4/5 and θ is acute, then cos θ equals:', ['3/5', '5/4', '4/3', '5/3'], 0,
                'cos θ = √(1 − 16/25) = √(9/25) = 3/5, positive because θ is acute.'),
            Q('math', 'Trigonometry', 'The value of sin 2θ when sin θ = 3/5 and θ is acute is:', ['24/25', '12/25', '6/5', '7/25'], 0,
                'cos θ = 4/5. sin2θ = 2 sinθ cosθ = 2(3/5)(4/5) = 24/25.'),
            Q('math', 'Trigonometry', 'In a triangle with a = 3, b = 4 and C = 90°, the side c equals:', ['5', '7', '√7', '6'], 0,
                'By the cosine rule with cos90° = 0: c² = 9 + 16 = 25, so c = 5.'),
            Q('math', 'Trigonometry', 'The general solution of sin θ = 0 is:', ['θ = nπ', 'θ = 2nπ', 'θ = nπ/2', 'θ = (2n+1)π/2'], 0,
                'sin θ vanishes at every integer multiple of π, so θ = nπ for integer n.'),

            /* Vectors — 5 */
            Q('math', 'Vectors', 'The magnitude of the vector 3î + 4ĵ is:', ['5', '7', '25', '12'], 0,
                '|a| = √(9 + 16) = √25 = 5.'),
            Q('math', 'Vectors', 'The dot product (î + ĵ)·(î − ĵ) equals:', ['2', '0', '1', '−2'], 1,
                '(1)(1) + (1)(−1) = 1 − 1 = 0, so the vectors are perpendicular.'),
            Q('math', 'Vectors', 'The cross product î × ĵ equals:', ['k̂', '−k̂', '0', 'î'], 0,
                'By the right-hand rule in a right-handed system, î × ĵ = k̂.'),
            Q('math', 'Vectors', 'The unit vector along 6î + 8ĵ is:', ['(3/5)î + (4/5)ĵ', '(6/10)î + (8/10)ĵ only in 3D', '6î + 8ĵ', '(1/14)(6î + 8ĵ)'], 0,
                'Magnitude = √(36 + 64) = 10. Dividing gives (0.6)î + (0.8)ĵ = (3/5)î + (4/5)ĵ.'),
            Q('math', 'Vectors', 'If [a b c] = 0 for three non-zero vectors, then the vectors are:', ['Mutually perpendicular', 'Coplanar', 'Parallel', 'Unit vectors'], 1,
                'A vanishing scalar triple product means the parallelepiped has zero volume, so the vectors lie in one plane.'),

            /* Set Theory & Counting — 5 */
            Q('math', 'Set Theory', 'If n(A) = 20, n(B) = 15 and n(A ∩ B) = 5, then n(A ∪ B) equals:', ['30', '35', '40', '25'], 0,
                'n(A ∪ B) = 20 + 15 − 5 = 30.'),
            Q('math', 'Set Theory', 'The number of subsets of the set {1, 2, 3, 4} is:', ['8', '15', '16', '4'], 2,
                '2ⁿ = 2⁴ = 16, including the empty set and the set itself.'),
            Q('math', 'Counting', 'The value of ⁵P₂ is:', ['10', '20', '25', '120'], 1,
                '⁵P₂ = 5!/3! = 5 × 4 = 20.'),
            Q('math', 'Counting', 'The value of ⁶C₂ is:', ['12', '15', '30', '36'], 1,
                '⁶C₂ = (6 × 5)/(2 × 1) = 15.'),
            Q('math', 'Counting', 'The number of distinct arrangements of the letters of BANANA is:', ['720', '120', '60', '360'], 2,
                '6 letters with A three times and N twice: 6!/(3! × 2!) = 720/12 = 60.'),

            /* ================= REASONING (40) ================= */
            /* Series — 5 */
            Q('reasoning', 'Series', 'Find the next term: 4, 9, 16, 25, ?', ['30', '36', '35', '49'], 1,
                'The terms are 2², 3², 4², 5², so the next is 6² = 36.'),
            Q('reasoning', 'Series', 'Find the next term: 2, 6, 18, 54, ?', ['108', '162', '216', '150'], 1,
                'Each term is multiplied by 3: 54 × 3 = 162.'),
            Q('reasoning', 'Series', 'Find the missing term: 5, 11, 23, 47, ?', ['95', '94', '96', '93'], 0,
                'Each term follows 2n + 1: 47 × 2 + 1 = 95.'),
            Q('reasoning', 'Series', 'Find the next letter: C, F, I, L, ?', ['N', 'O', 'P', 'M'], 1,
                'Positions 3, 6, 9, 12 increase by 3, so the next is position 15 = O.'),
            Q('reasoning', 'Series', 'Find the odd one out: 8, 27, 64, 100, 125', ['27', '64', '100', '125'], 2,
                '8, 27, 64 and 125 are perfect cubes; 100 is a perfect square but not a cube.'),

            /* Puzzles / arrangement — 6 */
            Q('reasoning', 'Arrangement', 'Five friends sit in a row. B is immediately right of A, C is at the extreme left, and D is at the extreme right. If E is between B and D, the order is:', ['C A B E D', 'C B A E D', 'A C B E D', 'C A E B D'], 0,
                'C is fixed at the left and D at the right. A then B adjacent with B on the right, and E between B and D gives C A B E D.'),
            Q('reasoning', 'Arrangement', 'Six people sit around a circular table facing the centre. If P is second to the left of Q, how many people sit between them going clockwise from Q?', ['1', '2', '3', '4'], 0,
                'Facing the centre, left is clockwise. P being second to Q\'s left means exactly one person sits between them in that direction.'),
            Q('reasoning', 'Arrangement', 'In a row of 40 students, Rahul is 12th from the left. What is his position from the right?', ['28th', '29th', '27th', '30th'], 1,
                'Position from right = total − position from left + 1 = 40 − 12 + 1 = 29.'),
            Q('reasoning', 'Arrangement', 'A is taller than B but shorter than C. D is taller than C. Who is the tallest?', ['A', 'B', 'C', 'D'], 3,
                'Order: B < A < C < D, so D is the tallest.'),
            Q('reasoning', 'Arrangement', 'In a five-floor building (floor 1 at the bottom), R lives on floor 3, Q lives immediately above R, and P lives above Q. On which floor does P live?', ['Floor 2', 'Floor 4', 'Floor 5', 'Cannot be determined'], 2,
                'R is on floor 3, so Q is on floor 4. The only floor above 4 is floor 5, so P lives on floor 5.'),
            Q('reasoning', 'Arrangement', 'Of five boxes stacked vertically, box M is at the bottom and box N is immediately above M. Box O is at the top. How many boxes lie between N and O?', ['1', '2', '3', '0'], 1,
                'Positions from the bottom: M(1), N(2), O(5). Boxes at positions 3 and 4 lie between them, so 2.'),

            /* Syllogism — 5 */
            Q('reasoning', 'Syllogism', 'Statements: All cats are animals. All animals are living. Conclusion: All cats are living.', ['Follows', 'Does not follow', 'Cannot be determined', 'Partially follows'], 0,
                'Two universal affirmatives chain cleanly: cats ⊂ animals ⊂ living, so all cats are living.'),
            Q('reasoning', 'Syllogism', 'Statements: Some pens are books. All books are papers. Which follows?', ['All pens are papers', 'Some pens are papers', 'No pen is paper', 'All papers are pens'], 1,
                'The pens that are books are necessarily papers, so some pens are papers. Nothing forces ALL pens to be papers.'),
            Q('reasoning', 'Syllogism', 'Statements: No dog is a cat. All cats are pets. Which follows?', ['No dog is a pet', 'Some pets are not dogs', 'All pets are cats', 'All dogs are pets'], 1,
                'Cats are pets and no cat is a dog, so at least those pets are not dogs.'),
            Q('reasoning', 'Syllogism', 'Two premises both of the form "Some A are B" can yield:', ['A universal conclusion', 'A particular conclusion', 'No definite conclusion', 'A negative conclusion'], 2,
                'Two particular premises never establish a definite relationship between the end terms.'),
            Q('reasoning', 'Syllogism', 'Statements: All roses are flowers. Some flowers fade. Conclusion: Some roses fade.', ['Follows', 'Does not follow', 'Always true', 'Follows only if all flowers fade'], 1,
                'The fading flowers may lie entirely outside the roses region, so the conclusion is possible but not necessary.'),

            /* Data Interpretation — 5 */
            Q('reasoning', 'Data Interpretation', 'A company sold 200, 250, 300 and 250 units over four quarters. What was the total for the year?', ['950', '1000', '1050', '900'], 1,
                '200 + 250 + 300 + 250 = 1000 units.'),
            Q('reasoning', 'Data Interpretation', 'Using the same data (200, 250, 300, 250), the average quarterly sale was:', ['200', '250', '300', '275'], 1,
                '1000 / 4 = 250 units.'),
            Q('reasoning', 'Data Interpretation', 'Sales rose from 200 in Q1 to 250 in Q2. The percentage increase is:', ['20%', '25%', '50%', '12.5%'], 1,
                'Change/Old × 100 = 50/200 × 100 = 25%. Dividing by the new value gives the trap answer 20%.'),
            Q('reasoning', 'Data Interpretation', 'In a pie chart, a sector representing 25% of the total subtends an angle of:', ['25°', '90°', '120°', '180°'], 1,
                'Degrees = 25% of 360° = 90°.'),
            Q('reasoning', 'Data Interpretation', 'If Q3 sales were 300 out of a yearly total of 1000, Q3 accounted for:', ['30%', '33.3%', '25%', '35%'], 0,
                '300/1000 × 100 = 30%.'),

            /* Blood relations & direction — 4 */
            Q('reasoning', 'Blood Relations', 'A is B\'s father. B is C\'s sister. How is A related to C?', ['Brother', 'Father', 'Uncle', 'Grandfather'], 1,
                'B and C are siblings, so B\'s father is also C\'s father.'),
            Q('reasoning', 'Blood Relations', 'Pointing to a man, a woman said, "His mother is the only daughter of my father." How is the woman related to the man?', ['Sister', 'Mother', 'Aunt', 'Daughter'], 1,
                'The only daughter of her father is the woman herself. So she is the man\'s mother.'),
            Q('reasoning', 'Direction Sense', 'A man walks 4 km east, then 3 km north. How far is he from the starting point?', ['5 km', '7 km', '1 km', '12 km'], 0,
                'The legs are perpendicular: √(16 + 9) = 5 km.'),
            Q('reasoning', 'Direction Sense', 'Facing north, a person turns 90° clockwise, then 180°. Which direction is he now facing?', ['East', 'West', 'North', 'South'], 1,
                '90° clockwise from north is east; a further 180° gives west.'),

            /* Analogy & classification — 4 */
            Q('reasoning', 'Analogy', 'Doctor : Hospital :: Teacher : ?', ['Book', 'School', 'Student', 'Lesson'], 1,
                'A doctor works in a hospital; a teacher works in a school — the relationship is professional to workplace.'),
            Q('reasoning', 'Analogy', 'Pen : Write :: Knife : ?', ['Sharp', 'Cut', 'Metal', 'Kitchen'], 1,
                'The relationship is tool to its function.'),
            Q('reasoning', 'Classification', 'Odd one out: Rose, Lily, Lotus, Mango', ['Rose', 'Lily', 'Lotus', 'Mango'], 3,
                'Rose, lily and lotus are flowers; mango is a fruit.'),
            Q('reasoning', 'Analogy', '5 : 25 :: 7 : ?', ['35', '42', '49', '56'], 2,
                'The relationship is n to n², so 7² = 49.'),

            /* Coding — 3 */
            Q('reasoning', 'Coding', 'If CAT is coded as DBU, then DOG is coded as:', ['EPH', 'EPI', 'FPH', 'EOH'], 0,
                'Each letter advances by one: D→E, O→P, G→H.'),
            Q('reasoning', 'Coding', 'If RAM is coded as 18-1-13, then SIT is coded as:', ['19-9-20', '19-8-20', '18-9-20', '19-9-19'], 0,
                'Letters are replaced by their alphabet positions: S = 19, I = 9, T = 20.'),
            Q('reasoning', 'Coding', 'If in a code MOTHER is written as ROHTOM, then the code reverses:', ['Alternate letters', 'The whole word', 'Vowels only', 'Consonants only'], 1,
                'ROHTOM is MOTHER spelt backwards, so the rule is a straight reversal.'),

            /* Data sufficiency — 3 */
            Q('reasoning', 'Data Sufficiency', 'What is the value of x? I. x + 3 = 7. II. x is even. Which is sufficient?', ['I alone', 'II alone', 'Both together only', 'Neither'], 0,
                'I gives x = 4 uniquely. II alone permits infinitely many even values.'),
            Q('reasoning', 'Data Sufficiency', 'Is n an integer? I. n² = 9. II. n > 0. Which is sufficient?', ['I alone', 'II alone', 'Both together only', 'Neither'], 0,
                'From I, n = ±3 and both are integers, so I alone answers the question asked (which is only whether n is an integer, not its value).'),
            Q('reasoning', 'Data Sufficiency', 'A statement that leads to two different possible answers is:', ['Sufficient', 'Not sufficient', 'Sufficient with the other statement', 'Always sufficient'], 1,
                'Sufficiency requires a single unique answer; two possibilities means insufficient.'),

            /* Clocks, calendars, cubes — 3 */
            Q('reasoning', 'Clocks', 'The angle between the hands of a clock at 3:00 is:', ['0°', '30°', '90°', '180°'], 2,
                '|30(3) − 5.5(0)| = 90°.'),
            Q('reasoning', 'Calendars', 'If 1 January 2027 is a Friday, what day is 1 February 2027?', ['Sunday', 'Monday', 'Saturday', 'Tuesday'], 1,
                'January has 31 days = 3 odd days. Friday + 3 = Monday.'),
            Q('reasoning', 'Cubes', 'A cube of side 3 cm painted on all faces is cut into 1 cm cubes. How many have no face painted?', ['0', '1', '6', '8'], 1,
                'Interior cubes = (n − 2)³ = 1³ = 1.'),

            /* Logical Venn — 2 */
            Q('reasoning', 'Logical Venn', 'In a group of 100, 60 like tea, 50 like coffee and 30 like both. How many like only coffee?', ['20', '30', '50', '80'], 0,
                'Only coffee = 50 − 30 = 20.'),
            Q('reasoning', 'Logical Venn', 'Which best represents the relationship between Doctors, Men and Human beings?', ['Three separate circles', 'Doctors and Men overlapping, both inside Human beings', 'Three concentric circles', 'Doctors inside Men inside Human beings'], 1,
                'Not all doctors are men and not all men are doctors, so those two overlap; both groups lie entirely within human beings.'),

            /* ================= COMPUTER AWARENESS (20) ================= */
            Q('computer', 'Number Systems', 'The decimal equivalent of 1101₂ is:', ['11', '13', '15', '14'], 1,
                '8 + 4 + 0 + 1 = 13.'),
            Q('computer', 'Number Systems', 'The binary equivalent of 37₁₀ is:', ['100101', '101001', '100111', '110101'], 0,
                '32 + 4 + 1 = 37, giving 100101.'),
            Q('computer', 'Number Systems', 'The hexadecimal equivalent of 1100 1010₂ is:', ['CA', 'AC', 'C1', '1A'], 0,
                '1100 = C and 1010 = A, giving CA.'),
            Q('computer', 'Number Systems', 'The octal equivalent of 111 010₂ is:', ['62', '72', '26', '52'], 0,
                'Groups of three bits: 111 = 7 and 010 = 2, giving 72. Careful — reading the groups in the wrong order gives 27.'),
            Q('computer', 'Data Representation', 'The 2\'s complement of 1100 in 4 bits is:', ['0011', '0100', '1101', '0101'], 1,
                'Invert 1100 to get 0011, then add 1 to get 0100.'),
            Q('computer', 'Data Representation', 'How many characters can standard 7-bit ASCII represent?', ['64', '128', '256', '512'], 1,
                '2⁷ = 128 characters.'),
            Q('computer', 'Data Representation', 'IEEE 754 single precision uses how many bits in total?', ['16', '32', '64', '128'], 1,
                '1 sign + 8 exponent + 23 mantissa = 32 bits.'),
            Q('computer', 'Organisation', 'Which unit performs arithmetic and logical operations?', ['Control Unit', 'ALU', 'Memory Unit', 'Input Unit'], 1,
                'The Arithmetic Logic Unit carries out all arithmetic and logic operations.'),
            Q('computer', 'Organisation', 'The register that holds the address of the next instruction is the:', ['Accumulator', 'Instruction Register', 'Program Counter', 'Stack Pointer'], 2,
                'The Program Counter always points to the next instruction to be fetched.'),
            Q('computer', 'Organisation', 'The correct order of the instruction cycle is:', ['Decode, Fetch, Execute', 'Fetch, Decode, Execute', 'Execute, Fetch, Decode', 'Fetch, Execute, Decode'], 1,
                'An instruction must be fetched before it can be decoded, and decoded before it can be executed.'),
            Q('computer', 'Organisation', 'Which bus carries addresses in one direction only?', ['Data bus', 'Control bus', 'Address bus', 'System bus'], 2,
                'The address bus is unidirectional, running from the CPU to memory.'),
            Q('computer', 'Organisation', 'Third generation computers used:', ['Vacuum tubes', 'Transistors', 'Integrated circuits', 'Microprocessors'], 2,
                'First = vacuum tubes, second = transistors, third = ICs, fourth = microprocessors.'),
            Q('computer', 'Organisation', 'In immediate addressing mode, the operand is:', ['In memory', 'In a register', 'In the instruction itself', 'On the stack'], 2,
                'Immediate addressing embeds the operand value directly in the instruction.'),
            Q('computer', 'Memory', 'Which memory is the fastest?', ['Cache', 'Registers', 'RAM', 'Hard disk'], 1,
                'Registers sit inside the CPU and are the fastest storage in the hierarchy.'),
            Q('computer', 'Memory', 'Which memory needs periodic refreshing?', ['SRAM', 'DRAM', 'ROM', 'EPROM'], 1,
                'DRAM stores charge on capacitors that leaks and must be refreshed.'),
            Q('computer', 'Memory', 'How many address lines are needed to address 2 KB of byte-addressable memory?', ['10', '11', '12', '8'], 1,
                '2 KB = 2 × 2¹⁰ = 2¹¹ bytes, so 11 address lines.'),
            Q('computer', 'Binary Arithmetic', 'The result of 1011₂ + 0110₂ is:', ['10001', '10010', '1111', '10101'], 0,
                '11 + 6 = 17 in decimal, and 17 = 10001₂.'),
            Q('computer', 'Boolean Algebra', 'According to De Morgan\'s theorem, (A + B)′ equals:', ['A′ + B′', 'A′ · B′', 'A · B', 'A + B'], 1,
                'Break the bar and change the operator: the complement of OR becomes AND of complements.'),
            Q('computer', 'Boolean Algebra', 'The expression A + A′B simplifies to:', ['A', 'B', 'A + B', 'AB'], 2,
                'A + A′B = (A + A′)(A + B) = 1 · (A + B) = A + B.'),
            Q('computer', 'Boolean Algebra', 'Which gate outputs 1 only when its inputs differ?', ['AND', 'OR', 'XOR', 'NAND'], 2,
                'XOR (exclusive OR) outputs 1 exactly when the inputs are unequal.'),

            /* ================= GENERAL ENGLISH (10) ================= */
            Q('english', 'Synonyms', 'Choose the synonym of ABUNDANT:', ['Scarce', 'Plentiful', 'Tiny', 'Hidden'], 1,
                'Abundant means existing in large quantities, i.e. plentiful.'),
            Q('english', 'Antonyms', 'Choose the antonym of TRANSPARENT:', ['Clear', 'Opaque', 'Visible', 'Bright'], 1,
                'Transparent allows light through; opaque does not.'),
            Q('english', 'Vocabulary', 'A person who cannot be corrected is:', ['Incurable', 'Incorrigible', 'Invincible', 'Inevitable'], 1,
                'Incorrigible describes a person whose bad habits cannot be corrected.'),
            Q('english', 'Grammar', 'The list of participants ___ on the notice board.', ['are', 'is', 'were', 'have'], 1,
                'The subject is the singular noun "list", not "participants".'),
            Q('english', 'Grammar', 'He has been living here ___ ten years.', ['since', 'for', 'from', 'by'], 1,
                '"For" is used with a duration; "since" is used with a point in time.'),
            Q('english', 'Grammar', 'Choose the correct article: He is ___ university student.', ['a', 'an', 'the', 'no article'], 0,
                '"University" begins with a "yu" consonant sound, so it takes "a".'),
            Q('english', 'Sentence Correction', 'Identify the error: "She is superior than him in mathematics."', ['She is', 'superior than', 'him', 'in mathematics'], 1,
                'Superior, inferior, senior and junior take "to", never "than".'),
            Q('english', 'Sentence Correction', 'Identify the redundant expression:', ['Return home', 'Repeat again', 'Come back', 'Go ahead'], 1,
                '"Repeat" already means to do again, so "repeat again" is redundant.'),
            Q('english', 'Idioms', 'The idiom "hit the nail on the head" means:', ['To injure someone', 'To be exactly right', 'To work hard', 'To finish quickly'], 1,
                'It means to describe or identify something precisely and correctly.'),
            Q('english', 'Comprehension', 'In a comprehension question, the best answer is one that:', ['Is factually true in the real world', 'Is stated or directly implied in the passage', 'Sounds most sophisticated', 'Uses absolute words like "always"'], 1,
                'Comprehension tests only what the passage states or implies. Real-world truth is the classic distractor.')
        ]
    });
})();
