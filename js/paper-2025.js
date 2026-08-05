/* ===========================================================
   NIMCET Prep 2027 — Full-length paper, 2025 pattern

   PATTERN-BASED, NOT VERBATIM. NIMCET publishes answer keys and
   challenge reports but never the question paper itself, so every
   question below is original and written to match the observed
   topic mix, difficulty spread and phrasing of the 2025 cycle.

   Distribution mirrors syllabus.js exactly:
     Maths 50      calculus 10 · algebra 9 · coordinate 8 ·
                   probstat 7 · trigonometry 6 · vectors 5 · settheory 5
     Reasoning 40  puzzles 6 · series 5 · syllogism 5 · datainterp 5 ·
                   relations 4 · analogy 4 · coding 3 · datasuff 3 ·
                   clocks 3 · venn 2
     Computer 20   organisation 6 · datarep 5 · memory 3 · binarith 3 · boolean 3
     English 10    vocab 3 · comprehension 3 · grammar 2 · usage 2
   =========================================================== */
(function () {
    const App = window.NIMCET;

    const Q = (section, topic, q, a, c, why) => ({ section, topic, q, a, c, why });

    App.registerPaper({
        id: 'p2025',
        kind: 'full',
        title: 'Full-Length Paper 2 — 2025 Pattern',
        durationMin: 120,
        blurb: 'A second complete 120-question paper on the 2025 topic distribution. Slightly heavier on calculus manipulation and seating-arrangement puzzles than Paper 1.',
        questions: [
            /* ================= MATHEMATICS (50) ================= */

            /* ---- Calculus — 10 ---- */
            Q('math', 'Calculus', 'The value of lim<sub>x→0</sub> (1 − cos 2x)/x² is:', ['1', '2', '1/2', '0'], 1,
                'Use 1 − cos 2x = 2 sin²x. The expression becomes 2(sin x / x)² → 2 × 1 = 2.'),
            Q('math', 'Calculus', 'If y = sin²x, then dy/dx equals:', ['2 sin x', 'sin 2x', '2 cos x', 'cos 2x'], 1,
                'Chain rule gives 2 sin x · cos x, and 2 sin x cos x = sin 2x.'),
            Q('math', 'Calculus', 'The value of lim<sub>x→0</sub> (tan x − sin x)/x³ is:', ['1/2', '1', '0', '1/3'], 0,
                'tan x − sin x = sin x(1 − cos x)/cos x ≈ x · (x²/2) for small x, so the ratio tends to 1/2.'),
            Q('math', 'Calculus', 'If y = ln(sec x), then dy/dx equals:', ['tan x', 'sec x', 'cot x', 'sec x tan x'], 0,
                'dy/dx = (1/sec x)(sec x tan x) = tan x.'),
            Q('math', 'Calculus', 'The equation of the normal to y = x² at the point (1, 1) is:', ['x + 2y − 3 = 0', '2x + y − 3 = 0', 'x − 2y + 1 = 0', '2x − y − 1 = 0'], 0,
                'Tangent slope = 2, so normal slope = −1/2. y − 1 = −½(x − 1) rearranges to x + 2y − 3 = 0.'),
            Q('math', 'Calculus', 'The function f(x) = x³ − 3x has a local minimum at:', ['x = −1', 'x = 1', 'x = 0', 'x = 3'], 1,
                'f′(x) = 3x² − 3 = 0 at x = ±1. f″(x) = 6x, and f″(1) = 6 > 0, so x = 1 is a local minimum.'),
            Q('math', 'Calculus', '∫ dx/(1 + x²) equals:', ['ln(1 + x²) + C', 'sin⁻¹x + C', 'tan⁻¹x + C', 'sec⁻¹x + C'], 2,
                'This is the standard form giving the inverse tangent.'),
            Q('math', 'Calculus', 'The area enclosed between y = x and y = x² from x = 0 to x = 1 is:', ['1/6', '1/3', '1/2', '1'], 0,
                '∫₀¹ (x − x²) dx = 1/2 − 1/3 = 1/6 square units.'),
            Q('math', 'Calculus', 'lim<sub>x→∞</sub> (3x² + 2x)/(5x² − 1) equals:', ['0', '3/5', '2/5', 'Does not exist'], 1,
                'Divide numerator and denominator by x². The lower-order terms vanish, leaving 3/5.'),
            Q('math', 'Calculus', 'If f(x) = x|x|, then f′(0) is:', ['1', '−1', '0', 'Does not exist'], 2,
                'f(x) = x² for x ≥ 0 and −x² for x < 0. Both one-sided derivatives at 0 equal 0, so f′(0) = 0.'),

            /* ---- Algebra — 9 ---- */
            Q('math', 'Algebra', 'If α and β are the roots of x² − 5x + 6 = 0, then α² + β² equals:', ['13', '25', '12', '5'], 0,
                'α + β = 5, αβ = 6. α² + β² = 25 − 12 = 13.'),
            Q('math', 'Algebra', 'The 10th term of the AP 3, 7, 11, … is:', ['39', '43', '35', '40'], 0,
                'a = 3, d = 4. a₁₀ = 3 + 9(4) = 39.'),
            Q('math', 'Algebra', 'The sum to infinity of the GP 1 + 1/3 + 1/9 + … is:', ['3/2', '2', '1', '9/8'], 0,
                'S∞ = a/(1 − r) = 1/(1 − 1/3) = 3/2.'),
            Q('math', 'Algebra', 'The value of log₂ 64 is:', ['5', '6', '8', '32'], 1,
                '2⁶ = 64, so log₂64 = 6.'),
            Q('math', 'Algebra', 'If A is a 3×3 matrix with |A| = 4, then |2A| equals:', ['8', '32', '12', '64'], 1,
                '|kA| = kⁿ|A| = 2³ × 4 = 8 × 4 = 32.'),
            Q('math', 'Algebra', 'The number of terms in the AP 5, 8, 11, …, 95 is:', ['30', '31', '32', '29'], 1,
                'n = (95 − 5)/3 + 1 = 30 + 1 = 31.'),
            Q('math', 'Algebra', 'The harmonic mean of 4 and 6 is:', ['4.8', '5', '4.9', '24'], 0,
                'HM = 2ab/(a + b) = 2(24)/10 = 4.8.'),
            Q('math', 'Algebra', 'If α and β are the roots of 2x² − 3x + 1 = 0, then αβ equals:', ['3/2', '1/2', '−1/2', '2'], 1,
                'Product of roots = c/a = 1/2.'),
            Q('math', 'Algebra', 'The value of √(5 + 2√6) is:', ['√3 + √2', '√5 + 1', '√6 + 1', '2 + √3'], 0,
                '(√3 + √2)² = 3 + 2 + 2√6 = 5 + 2√6, so the square root is √3 + √2.'),

            /* ---- Coordinate Geometry — 8 ---- */
            Q('math', 'Coordinate Geometry', 'The area of the triangle with vertices (0, 0), (4, 0) and (0, 3) is:', ['6', '12', '7', '5'], 0,
                'Right triangle with legs 4 and 3: area = ½ × 4 × 3 = 6 square units.'),
            Q('math', 'Coordinate Geometry', 'The slope of the line 2x + 3y = 6 is:', ['−2/3', '2/3', '−3/2', '3/2'], 0,
                'Rewrite as y = −(2/3)x + 2, so the slope is −2/3.'),
            Q('math', 'Coordinate Geometry', 'The centre of the circle x² + y² − 6x + 8y = 0 is:', ['(3, −4)', '(−3, 4)', '(6, −8)', '(−6, 8)'], 0,
                'For x² + y² + 2gx + 2fy + c = 0 the centre is (−g, −f). Here 2g = −6 and 2f = 8, giving (3, −4).'),
            Q('math', 'Coordinate Geometry', 'The length of the latus rectum of the parabola y² = 12x is:', ['12', '3', '6', '24'], 0,
                'For y² = 4ax the latus rectum has length 4a. Here 4a = 12.'),
            Q('math', 'Coordinate Geometry', 'The eccentricity of the ellipse x²/25 + y²/16 = 1 is:', ['3/5', '4/5', '5/3', '9/25'], 0,
                'e = √(1 − b²/a²) = √(1 − 16/25) = √(9/25) = 3/5.'),
            Q('math', 'Coordinate Geometry', 'The lines 2x + 3y = 5 and 4x + 6y = 7 are:', ['Parallel', 'Perpendicular', 'Coincident', 'Intersecting at (1, 1)'], 0,
                'Both have slope −2/3 but different intercepts, so they are parallel and never meet.'),
            Q('math', 'Coordinate Geometry', 'The point dividing the join of (1, 2) and (4, 5) internally in the ratio 2 : 1 is:', ['(3, 4)', '(2, 3)', '(5, 7)', '(3, 3)'], 0,
                'Section formula: ((1·1 + 2·4)/3, (1·2 + 2·5)/3) = (9/3, 12/3) = (3, 4).'),
            Q('math', 'Coordinate Geometry', 'The asymptotes of the hyperbola x²/9 − y²/16 = 1 are:', ['y = ±(4/3)x', 'y = ±(3/4)x', 'y = ±(16/9)x', 'y = ±x'], 0,
                'For x²/a² − y²/b² = 1 the asymptotes are y = ±(b/a)x = ±(4/3)x.'),

            /* ---- Probability & Statistics — 7 ---- */
            Q('math', 'Probability & Statistics', 'Two fair dice are thrown. The probability that the sum is 7 is:', ['1/6', '1/9', '5/36', '1/12'], 0,
                'Six of the 36 outcomes sum to 7, giving 6/36 = 1/6.'),
            Q('math', 'Probability & Statistics', 'If A and B are independent with P(A) = 0.3 and P(B) = 0.4, then P(A ∩ B) is:', ['0.12', '0.70', '0.10', '0.58'], 0,
                'For independent events P(A ∩ B) = P(A)·P(B) = 0.3 × 0.4 = 0.12.'),
            Q('math', 'Probability & Statistics', 'The standard deviation of 2, 4, 4, 4, 5, 5, 7, 9 is:', ['2', '4', '√8', '1'], 0,
                'Mean = 5. Squared deviations sum to 32; variance = 32/8 = 4, so SD = 2.'),
            Q('math', 'Probability & Statistics', 'One card is drawn from a standard pack of 52. The probability it is a king is:', ['1/13', '1/4', '1/52', '4/13'], 0,
                'There are 4 kings: 4/52 = 1/13.'),
            Q('math', 'Probability & Statistics', 'The median of 3, 7, 9, 12, 15 is:', ['9', '7', '12', '9.2'], 0,
                'The data are already ordered and there are five values, so the middle one — 9 — is the median.'),
            Q('math', 'Probability & Statistics', 'A bag has 3 red and 5 blue balls. One ball is drawn. P(red) is:', ['3/8', '5/8', '3/5', '1/3'], 0,
                'Favourable 3 out of a total 8, so 3/8.'),
            Q('math', 'Probability & Statistics', 'If the mean of 5 observations is 12 and four of them are 8, 10, 14 and 16, the fifth is:', ['12', '10', '14', '16'], 0,
                'Total must be 60. The four given sum to 48, so the fifth is 12.'),

            /* ---- Trigonometry — 6 ---- */
            Q('math', 'Trigonometry', 'The value of sin 30° + cos 60° is:', ['1/2', '1', '√3/2', '0'], 1,
                'Both equal 1/2, so the sum is 1.'),
            Q('math', 'Trigonometry', 'If sin θ = 3/5 and θ is acute, then cos θ equals:', ['3/4', '5/4', '4/5', '5/3'], 2,
                'cos θ = √(1 − 9/25) = √(16/25) = 4/5, positive because θ is acute.'),
            Q('math', 'Trigonometry', 'The value of sin 75° is:', ['(√6 − √2)/4', '(√6 + √2)/4', '(√3 + 1)/2', '1/2'], 1,
                'sin 75° = sin(45° + 30°) = sin45cos30 + cos45sin30 = (√6 + √2)/4.'),
            Q('math', 'Trigonometry', 'The general solution of sin θ = 0 is:', ['θ = nπ', 'θ = 2nπ', 'θ = (2n + 1)π/2', 'θ = nπ/2'], 0,
                'The sine vanishes at every integer multiple of π.'),
            Q('math', 'Trigonometry', 'In a triangle with a = 3, b = 4 and included angle C = 90°, the side c is:', ['5', '7', '√7', '25'], 0,
                'Cosine rule: c² = 9 + 16 − 2(3)(4)cos90° = 25, so c = 5.'),
            Q('math', 'Trigonometry', 'The value of tan⁻¹1 + tan⁻¹(1/2) + tan⁻¹(1/3) is:', ['π/4', 'π/2', 'π', '3π/4'], 1,
                'tan⁻¹(1/2) + tan⁻¹(1/3) = tan⁻¹((1/2+1/3)/(1−1/6)) = tan⁻¹1 = π/4. Adding the first π/4 gives π/2.'),

            /* ---- Vectors — 5 ---- */
            Q('math', 'Vectors', 'If a = i + 2j + 3k and b = 2i − j + k, then a · b equals:', ['3', '5', '0', '7'], 0,
                '(1)(2) + (2)(−1) + (3)(1) = 2 − 2 + 3 = 3.'),
            Q('math', 'Vectors', 'The magnitude of the vector i + j + k is:', ['1', '√2', '√3', '3'], 2,
                '√(1² + 1² + 1²) = √3.'),
            Q('math', 'Vectors', 'The value of i × j is:', ['k', '−k', 'j', '0'], 0,
                'By the right-hand rule the cross product of the first two unit vectors gives the third.'),
            Q('math', 'Vectors', 'If 2i + 3j and xi − 4j are perpendicular, then x equals:', ['6', '−6', '12', '3'], 0,
                'Perpendicular means the dot product vanishes: 2x − 12 = 0, so x = 6.'),
            Q('math', 'Vectors', 'The scalar triple product of three coplanar vectors is:', ['0', '1', '−1', 'Undefined'], 0,
                'Coplanar vectors bound a parallelepiped of zero volume, so [a b c] = 0.'),

            /* ---- Set Theory & Counting — 5 ---- */
            Q('math', 'Set Theory & Counting', 'If n(A) = 20, n(B) = 15 and n(A ∩ B) = 5, then n(A ∪ B) is:', ['30', '35', '40', '25'], 0,
                'Inclusion–exclusion: 20 + 15 − 5 = 30.'),
            Q('math', 'Set Theory & Counting', 'The number of subsets of a set with 5 elements is:', ['25', '32', '10', '64'], 1,
                'A set with n elements has 2ⁿ subsets: 2⁵ = 32.'),
            Q('math', 'Set Theory & Counting', 'The number of distinct arrangements of the letters of LEVEL is:', ['60', '30', '120', '20'], 1,
                '5 letters with L twice and E twice: 5!/(2!·2!) = 120/4 = 30.'),
            Q('math', 'Set Theory & Counting', 'If ⁿC₂ = 15, then n equals:', ['5', '6', '7', '15'], 1,
                'n(n − 1)/2 = 15 gives n² − n − 30 = 0, so n = 6.'),
            Q('math', 'Set Theory & Counting', 'The number of ways 6 people can be seated around a circular table is:', ['720', '120', '24', '60'], 1,
                'Circular permutations of n objects = (n − 1)! = 5! = 120.'),

            /* ================= REASONING (40) ================= */

            /* ---- Seating Arrangement & Puzzles — 6 ---- */
            Q('reasoning', 'Seating Arrangement & Puzzles', 'Five friends P, Q, R, S and T sit in a row facing north. Q is at one extreme end. R is immediately right of S. T is between Q and S. Who sits at the other extreme end?', ['P', 'R', 'S', 'T'], 0,
                'Order from Q: Q, T, S, R leaves P at the far end — Q T S R P. So P occupies the other extreme.'),
            Q('reasoning', 'Seating Arrangement & Puzzles', 'Six people A–F sit around a circular table facing the centre. A is second to the left of B, and C is second to the right of B. Who is directly opposite B?', ['A', 'C', 'D', 'Cannot be determined'], 3,
                'Only A and C are fixed relative to B; the remaining three (D, E, F) can occupy the free seats in any order, so the seat opposite B is not determined.'),
            Q('reasoning', 'Seating Arrangement & Puzzles', 'In a row of 40 students, Rahul is 12th from the left and Amit is 15th from the right. How many students sit between them?', ['13', '12', '14', '11'], 0,
                'Amit is 40 − 15 + 1 = 26th from the left. Between positions 12 and 26 there are 26 − 12 − 1 = 13 students.'),
            Q('reasoning', 'Seating Arrangement & Puzzles', 'Four books are stacked. Maths is above Physics. Chemistry is below Physics. Biology is at the very top. Which book is third from the top?', ['Physics', 'Maths', 'Chemistry', 'Biology'], 0,
                'Stack from top: Biology, Maths, Physics, Chemistry. Physics is third.'),
            Q('reasoning', 'Seating Arrangement & Puzzles', 'Five boxes are stacked. Box C is immediately above Box A. Box B is at the bottom. Box D is immediately above Box E, and Box E is immediately above Box C. Which box is on top?', ['D', 'C', 'E', 'A'], 0,
                'From the bottom: B, A, C, E, D. Box D is on top.'),
            Q('reasoning', 'Seating Arrangement & Puzzles', 'Seven people sit in a row. M is exactly in the middle. If N is third to the left of M, what is N\'s position from the left end?', ['1st', '2nd', '3rd', '4th'], 0,
                'M is 4th in a row of seven. Three places to the left of position 4 is position 1.'),

            /* ---- Number & Letter Series — 5 ---- */
            Q('reasoning', 'Number & Letter Series', 'Find the next term: 2, 6, 12, 20, 30, ?', ['42', '40', '44', '36'], 0,
                'Differences run 4, 6, 8, 10 and the next is 12, giving 30 + 12 = 42.'),
            Q('reasoning', 'Number & Letter Series', 'Find the next term: 3, 6, 11, 18, 27, ?', ['38', '36', '40', '37'], 0,
                'Differences are the odd numbers 3, 5, 7, 9; the next is 11, so 27 + 11 = 38.'),
            Q('reasoning', 'Number & Letter Series', 'Find the missing letter: A, C, F, J, ?', ['O', 'N', 'M', 'P'], 0,
                'Gaps increase by 2, 3, 4 and then 5. J (10th letter) + 5 = 15th letter = O.'),
            Q('reasoning', 'Number & Letter Series', 'Find the next term: 1, 4, 9, 16, 25, ?', ['36', '30', '35', '49'], 0,
                'These are consecutive perfect squares; the next is 6² = 36.'),
            Q('reasoning', 'Number & Letter Series', 'Find the odd one out: 8, 27, 64, 100, 125', ['100', '27', '64', '125'], 0,
                'All the others are perfect cubes (2³, 3³, 4³, 5³). 100 is a perfect square, not a cube.'),

            /* ---- Syllogisms — 5 ---- */
            Q('reasoning', 'Syllogisms & Logical Deduction', 'Statements: All pens are books. All books are tables. Conclusion I: All pens are tables. Conclusion II: All tables are pens.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 0,
                'The chain All pens → books → tables makes I valid. II reverses the direction and does not follow.'),
            Q('reasoning', 'Syllogisms & Logical Deduction', 'Statements: Some cats are dogs. All dogs are animals. Conclusion I: Some cats are animals. Conclusion II: All cats are animals.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 0,
                'The cats that are dogs must be animals, so I holds. Nothing forces every cat to be an animal, so II fails.'),
            Q('reasoning', 'Syllogisms & Logical Deduction', 'Statements: No student is lazy. Ravi is a student. Conclusion I: Ravi is not lazy. Conclusion II: Ravi is hardworking.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 0,
                'I follows directly. "Not lazy" does not have to mean "hardworking" — that is an unwarranted extra step.'),
            Q('reasoning', 'Syllogisms & Logical Deduction', 'Statements: All roses are flowers. Some flowers fade quickly. Conclusion I: Some roses fade quickly. Conclusion II: All flowers are roses.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 3,
                'The flowers that fade need not include any rose, so I is not guaranteed. II reverses the first statement. Neither follows.'),
            Q('reasoning', 'Syllogisms & Logical Deduction', 'Statements: Some books are pens. No pen is a pencil. Conclusion I: Some books are not pencils. Conclusion II: No book is a pencil.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 0,
                'The books that are pens cannot be pencils, so I holds. Other books might still be pencils, so II fails.'),

            /* ---- Data Interpretation — 5 ---- */
            Q('reasoning', 'Data Interpretation', 'A company sold units over five years: 2019–120, 2020–150, 2021–180, 2022–210, 2023–240. What is the percentage increase from 2019 to 2023?', ['100%', '120%', '80%', '50%'], 0,
                'Increase = 240 − 120 = 120 on a base of 120, which is exactly 100%.'),
            Q('reasoning', 'Data Interpretation', 'Using the same data (2019–120, 2020–150, 2021–180, 2022–210, 2023–240), the average annual sales is:', ['180', '175', '190', '200'], 0,
                'Total = 900 across 5 years, so the mean is 180.'),
            Q('reasoning', 'Data Interpretation', 'In a pie chart of monthly expenses, Rent occupies 108°. What percentage of the budget is Rent?', ['30%', '25%', '36%', '40%'], 0,
                '108/360 = 0.30, so 30%.'),
            Q('reasoning', 'Data Interpretation', 'If total monthly income is ₹40,000 and Rent is 30% of it, the amount spent on rent is:', ['₹12,000', '₹10,800', '₹13,200', '₹9,000'], 0,
                '30% of 40,000 = ₹12,000.'),
            Q('reasoning', 'Data Interpretation', 'A bar chart shows marks: A–45, B–60, C–75, D–30. By what percentage do C\'s marks exceed D\'s?', ['150%', '100%', '45%', '250%'], 0,
                'Difference = 45 on a base of 30, and 45/30 = 1.5, i.e. 150%.'),

            /* ---- Blood Relations & Direction Sense — 4 ---- */
            Q('reasoning', 'Blood Relations & Direction Sense', 'Pointing to a man, a woman said, "His mother is the only daughter of my mother." How is the woman related to the man?', ['Mother', 'Sister', 'Aunt', 'Grandmother'], 0,
                '"The only daughter of my mother" is the woman herself, so she is the man\'s mother.'),
            Q('reasoning', 'Blood Relations & Direction Sense', 'A is B\'s brother, C is A\'s mother, D is C\'s father. How is B related to D?', ['Grandson or granddaughter', 'Son', 'Daughter', 'Nephew'], 0,
                'D is the father of B\'s mother, so D is B\'s grandfather and B is his grandchild. B\'s gender is not stated.'),
            Q('reasoning', 'Blood Relations & Direction Sense', 'A man walks 5 km north, turns right and walks 3 km, then turns right and walks 5 km. How far is he from the start?', ['3 km', '5 km', '8 km', '13 km'], 0,
                'The two 5 km legs cancel (north then south), leaving only the 3 km eastward leg.'),
            Q('reasoning', 'Blood Relations & Direction Sense', 'Facing north, you turn 90° clockwise, then 180° anticlockwise. Which direction do you now face?', ['West', 'East', 'South', 'North'], 0,
                'North → 90° clockwise gives East → 180° anticlockwise from East gives West.'),

            /* ---- Analogy & Classification — 4 ---- */
            Q('reasoning', 'Analogy & Classification', 'Doctor : Hospital :: Teacher : ?', ['School', 'Student', 'Book', 'Lesson'], 0,
                'The relationship is professional to workplace, so a teacher belongs to a school.'),
            Q('reasoning', 'Analogy & Classification', 'Pen : Write :: Knife : ?', ['Cut', 'Sharp', 'Kitchen', 'Steel'], 0,
                'The relationship is tool to its function.'),
            Q('reasoning', 'Analogy & Classification', 'Find the odd one out: Triangle, Square, Circle, Rectangle', ['Circle', 'Triangle', 'Square', 'Rectangle'], 0,
                'All the others are polygons with straight sides; a circle has none.'),
            Q('reasoning', 'Analogy & Classification', '25 : 5 :: 144 : ?', ['12', '14', '24', '72'], 0,
                'The relation is square to its square root, and √144 = 12.'),

            /* ---- Coding–Decoding — 3 ---- */
            Q('reasoning', 'Coding–Decoding', 'If CAT is coded as DBU, then DOG is coded as:', ['EPH', 'EPG', 'DPH', 'FQI'], 0,
                'Each letter shifts forward by one: D→E, O→P, G→H.'),
            Q('reasoning', 'Coding–Decoding', 'If PENCIL is written as LICNEP, then MARKER is written as:', ['REKRAM', 'REKARM', 'MERKAR', 'RAMREK'], 0,
                'The code simply reverses the letters of the word.'),
            Q('reasoning', 'Coding–Decoding', 'If in a code A = 1, B = 2 … Z = 26, the sum of the letters in CAB is:', ['6', '5', '7', '4'], 0,
                'C + A + B = 3 + 1 + 2 = 6.'),

            /* ---- Data Sufficiency — 3 ---- */
            Q('reasoning', 'Data Sufficiency', 'What is the value of x? (I) x + y = 10  (II) x − y = 4', ['Both statements together are needed', 'Statement I alone is sufficient', 'Statement II alone is sufficient', 'Even together they are insufficient'], 0,
                'Neither equation alone pins down x, but adding them gives 2x = 14, so x = 7.'),
            Q('reasoning', 'Data Sufficiency', 'Is n an even number? (I) n is divisible by 4  (II) n is divisible by 3', ['Statement I alone is sufficient', 'Statement II alone is sufficient', 'Both together are needed', 'Even together they are insufficient'], 0,
                'Anything divisible by 4 is necessarily even. Divisibility by 3 says nothing about parity.'),
            Q('reasoning', 'Data Sufficiency', 'What is the area of a rectangle? (I) Its perimeter is 20 cm  (II) Its length is 6 cm', ['Both statements together are needed', 'Statement I alone is sufficient', 'Statement II alone is sufficient', 'Even together they are insufficient'], 0,
                'From I, length + breadth = 10. With length = 6 from II, breadth = 4 and the area is 24 cm².'),

            /* ---- Clocks, Calendars & Cubes — 3 ---- */
            Q('reasoning', 'Clocks, Calendars & Cubes', 'The angle between the hands of a clock at 3:00 is:', ['90°', '60°', '120°', '30°'], 0,
                'Each hour mark is 30°, and the hands are three marks apart: 3 × 30° = 90°.'),
            Q('reasoning', 'Clocks, Calendars & Cubes', 'The angle between the hands of a clock at 4:20 is:', ['10°', '20°', '0°', '30°'], 0,
                'Hour hand = 4(30) + 20(0.5) = 130°. Minute hand = 20 × 6 = 120°. The difference is 10°.'),
            Q('reasoning', 'Clocks, Calendars & Cubes', 'If today is Monday, what day will it be after 61 days?', ['Saturday', 'Sunday', 'Friday', 'Monday'], 0,
                '61 ÷ 7 leaves a remainder of 5. Five days after Monday is Saturday.'),

            /* ---- Logical Venn — 2 ---- */
            Q('reasoning', 'Logical Venn & Set Reasoning', 'Which diagram best represents Doctors, Men and Women?', ['Two disjoint circles (Men, Women) each overlapping a third circle (Doctors)', 'Three fully overlapping circles', 'One circle inside another inside a third', 'Three disjoint circles'], 0,
                'Men and Women are mutually exclusive, but each group can contain doctors, so Doctors overlaps both.'),
            Q('reasoning', 'Logical Venn & Set Reasoning', 'In a class of 50, 30 play cricket, 25 play football and 10 play both. How many play neither?', ['5', '10', '15', '0'], 0,
                'Cricket or football = 30 + 25 − 10 = 45, so 50 − 45 = 5 play neither.'),

            /* ================= COMPUTER AWARENESS (20) ================= */

            /* ---- Computer Basics & Organisation — 6 ---- */
            Q('computer', 'Computer Basics & Organisation', 'The brain of the computer, which performs arithmetic and logical operations, is the:', ['CPU', 'RAM', 'Hard disk', 'Motherboard'], 0,
                'The Central Processing Unit executes instructions; its ALU does the arithmetic and logic.'),
            Q('computer', 'Computer Basics & Organisation', 'Which of the following is system software?', ['Operating system', 'MS Word', 'Photoshop', 'Chrome'], 0,
                'An operating system manages the hardware; the others are application software.'),
            Q('computer', 'Computer Basics & Organisation', 'The unit of the CPU that performs comparisons and calculations is the:', ['ALU', 'Control unit', 'Register', 'Cache'], 0,
                'The Arithmetic Logic Unit handles both arithmetic and logical comparison.'),
            Q('computer', 'Computer Basics & Organisation', 'Which generation of computers used integrated circuits for the first time?', ['Third', 'First', 'Second', 'Fourth'], 0,
                'First used vacuum tubes, second transistors, third integrated circuits, fourth microprocessors.'),
            Q('computer', 'Computer Basics & Organisation', 'A compiler translates:', ['The whole program at once into machine code', 'One line at a time', 'Machine code into source code', 'Only comments'], 0,
                'A compiler processes the entire source file in one pass; an interpreter goes line by line.'),
            Q('computer', 'Computer Basics & Organisation', 'Which of these is an output device?', ['Monitor', 'Keyboard', 'Mouse', 'Scanner'], 0,
                'A monitor presents information to the user; the other three feed data into the machine.'),

            /* ---- Number Systems & Data Representation — 5 ---- */
            Q('computer', 'Number Systems & Data Representation', 'The binary equivalent of the decimal number 25 is:', ['11001', '10011', '11010', '10101'], 0,
                '16 + 8 + 1 = 25, which sets the bits as 11001.'),
            Q('computer', 'Number Systems & Data Representation', 'The decimal value of the hexadecimal number 1A is:', ['26', '20', '24', '32'], 0,
                '1 × 16 + 10 = 26.'),
            Q('computer', 'Number Systems & Data Representation', 'How many bits are there in one byte?', ['8', '4', '16', '32'], 0,
                'A byte is defined as 8 bits.'),
            Q('computer', 'Number Systems & Data Representation', 'The octal equivalent of the binary number 111010 is:', ['72', '62', '78', '58'], 0,
                'Group in threes from the right: 111 = 7 and 010 = 2, giving 72.'),
            Q('computer', 'Number Systems & Data Representation', 'ASCII uses how many bits in its standard form?', ['7', '8', '16', '4'], 0,
                'Standard ASCII is a 7-bit code covering 128 characters; extended ASCII uses 8.'),

            /* ---- Memory & I/O — 3 ---- */
            Q('computer', 'Memory & I/O Devices', 'Which memory is volatile?', ['RAM', 'ROM', 'Hard disk', 'Flash drive'], 0,
                'RAM loses its contents when power is removed; the others retain data.'),
            Q('computer', 'Memory & I/O Devices', 'The fastest memory in the hierarchy is:', ['Register', 'Cache', 'RAM', 'Hard disk'], 0,
                'Registers sit inside the CPU and are the fastest, followed by cache, then main memory.'),
            Q('computer', 'Memory & I/O Devices', '1 KB equals how many bytes?', ['1024', '1000', '512', '2048'], 0,
                'In the binary convention 1 KB = 2¹⁰ = 1024 bytes.'),

            /* ---- Binary Arithmetic — 3 ---- */
            Q('computer', 'Binary Arithmetic', 'The result of the binary addition 1011 + 1101 is:', ['11000', '10110', '11010', '10100'], 0,
                '1011 is 11 and 1101 is 13; their sum 24 is 11000 in binary.'),
            Q('computer', 'Binary Arithmetic', "The 2's complement of the 4-bit number 0101 is:", ['1011', '1010', '0101', '1101'], 0,
                "Invert to get 1010, then add 1 to obtain 1011."),
            Q('computer', 'Binary Arithmetic', 'The result of the binary multiplication 101 × 11 is:', ['1111', '1101', '10101', '1011'], 0,
                '101 is 5 and 11 is 3; the product 15 is 1111 in binary.'),

            /* ---- Boolean Algebra — 3 ---- */
            Q('computer', 'Boolean Algebra & Truth Tables', 'The Boolean expression A + A·B simplifies to:', ['A', 'B', 'A·B', 'A + B'], 0,
                'By the absorption law, A + A·B = A(1 + B) = A.'),
            Q('computer', 'Boolean Algebra & Truth Tables', 'The output of an XOR gate is 1 when:', ['The inputs differ', 'Both inputs are 1', 'Both inputs are 0', 'Any input is 1'], 0,
                'Exclusive-OR outputs 1 only when its inputs are unequal.'),
            Q('computer', 'Boolean Algebra & Truth Tables', "According to De Morgan's theorem, (A·B)′ equals:", ["A′ + B′", "A′·B′", "A + B", "A·B"], 0,
                'The complement of a product is the sum of the complements.'),

            /* ================= GENERAL ENGLISH (10) ================= */

            /* ---- Vocabulary — 3 ---- */
            Q('english', 'Vocabulary & Word Power', 'Choose the synonym of ABUNDANT:', ['Plentiful', 'Scarce', 'Weak', 'Hidden'], 0,
                'Abundant means existing in large quantity, i.e. plentiful.'),
            Q('english', 'Vocabulary & Word Power', 'Choose the antonym of TRANSPARENT:', ['Opaque', 'Clear', 'Visible', 'Bright'], 0,
                'Opaque — not allowing light through — is the direct opposite of transparent.'),
            Q('english', 'Vocabulary & Word Power', 'The word BENEVOLENT most nearly means:', ['Kind', 'Cruel', 'Wealthy', 'Talkative'], 0,
                'Benevolent describes a well-meaning, kindly disposition.'),

            /* ---- Reading Comprehension — 3 ---- */
            Q('english', 'Reading Comprehension', 'Read the passage: "Renewable energy has grown rapidly because its cost has fallen faster than forecasters predicted. Solar modules today cost a fraction of their price two decades ago, and this decline — not government mandates alone — explains most of the recent expansion." <br><br>According to the passage, the main reason for the growth of renewable energy is:', ['Falling costs', 'Government mandates', 'Public awareness', 'Fossil fuel shortages'], 0,
                'The passage explicitly attributes most of the expansion to the cost decline rather than to mandates alone.'),
            Q('english', 'Reading Comprehension', 'From the same passage, the word "decline" refers to:', ['The fall in the cost of solar modules', 'A drop in energy demand', 'A reduction in mandates', 'A fall in forecasting accuracy'], 0,
                'The sentence links "this decline" back to the falling price of solar modules.'),
            Q('english', 'Reading Comprehension', 'The tone of the passage is best described as:', ['Explanatory', 'Sarcastic', 'Alarmed', 'Nostalgic'], 0,
                'The author neutrally sets out a cause and its evidence, which is an explanatory tone.'),

            /* ---- Grammar — 2 ---- */
            Q('english', 'Basic English Grammar', 'Choose the correct sentence:', ['She has been working here since 2015.', 'She is working here since 2015.', 'She works here since 2015.', 'She work here since 2015.'], 0,
                'An action continuing from a point in the past requires the present perfect continuous with "since".'),
            Q('english', 'Basic English Grammar', 'Fill in the blank: Neither the manager nor the employees ____ present.', ['were', 'was', 'is', 'has been'], 0,
                'With "neither … nor", the verb agrees with the nearer subject — "employees" is plural, so "were".'),

            /* ---- Usage — 2 ---- */
            Q('english', 'Sentence Correction & Technical Writing', 'Identify the error: "The list of items were placed on the table."', ['were should be was', 'list should be lists', 'placed should be placing', 'No error'], 0,
                'The subject is the singular "list", not "items", so the verb must be "was".'),
            Q('english', 'Sentence Correction & Technical Writing', 'Choose the most concise version:', ['We will decide tomorrow.', 'We will make a decision on the matter tomorrow.', 'A decision will be made by us tomorrow.', 'It is our intention to decide tomorrow.'], 0,
                'Technical writing prefers the active voice and the fewest words that keep the meaning intact.')
        ]
    });
})();
