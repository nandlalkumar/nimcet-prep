/* ===========================================================
   NIMCET Prep 2027 — Full-length paper, 2023 pattern

   PATTERN-BASED, NOT VERBATIM. NIMCET publishes answer keys and
   challenge reports but never the question paper. Every question
   here is original, written to the 2023 cycle's topic mix and
   difficulty spread.

   The mock engine shuffles option order on every attempt, so the
   position of the correct choice below carries no signal.
   =========================================================== */
(function () {
    const App = window.NIMCET;

    const Q = (section, topic, q, a, c, why) => ({ section, topic, q, a, c, why });

    App.registerPaper({
        id: 'p2023',
        kind: 'full',
        title: 'Full-Length Paper 4 — 2023 Pattern',
        durationMin: 120,
        blurb: 'A fourth complete 120-question paper. The 2023 shape leaned harder on coordinate geometry and Boolean simplification, and this paper reflects that.',
        questions: [
            /* ================= MATHEMATICS (50) ================= */

            /* ---- Calculus — 10 ---- */
            Q('math', 'Calculus', 'lim<sub>x→0</sub> (1 − cos x)/x equals:', ['0', '1', '1/2', 'Does not exist'], 0,
                '1 − cos x behaves like x²/2 for small x, so the ratio behaves like x/2 → 0.'),
            Q('math', 'Calculus', 'If y = √x, then dy/dx equals:', ['1/(2√x)', '2√x', '√x/2', '1/√x'], 0,
                'Write y = x^(1/2); the derivative is (1/2)x^(−1/2) = 1/(2√x).'),
            Q('math', 'Calculus', '∫ (1/x) dx equals:', ['ln|x| + C', '1/x² + C', 'x ln x + C', '−1/x² + C'], 0,
                'The natural logarithm is the antiderivative of the reciprocal.'),
            Q('math', 'Calculus', 'The slope of the tangent to y = sin x at x = 0 is:', ['1', '0', '−1', 'π'], 0,
                'dy/dx = cos x, and cos0 = 1.'),
            Q('math', 'Calculus', 'If f(x) = x³, then f is:', ['Increasing for all real x', 'Decreasing for all x', 'Increasing only for x > 0', 'Constant'], 0,
                'f′(x) = 3x² ≥ 0 everywhere and is zero only at a single point, so f is increasing throughout.'),
            Q('math', 'Calculus', '∫₀² x dx equals:', ['2', '4', '1', '8'], 0,
                '[x²/2]₀² = 4/2 = 2.'),
            Q('math', 'Calculus', 'The derivative of ln x with respect to x is:', ['1/x', 'x', 'ln x', 'e^x'], 0,
                'This is a standard derivative.'),
            Q('math', 'Calculus', 'lim<sub>x→0</sub> (sin x)/x equals:', ['1', '0', '∞', 'Undefined'], 0,
                'The fundamental trigonometric limit, valid when x is in radians.'),
            Q('math', 'Calculus', 'The point of inflection of f(x) = x³ is at:', ['x = 0', 'x = 1', 'x = −1', 'There is none'], 0,
                'f″(x) = 6x changes sign at x = 0, which is the inflection point.'),
            Q('math', 'Calculus', 'If y = cos x, then d²y/dx² equals:', ['−cos x', 'cos x', 'sin x', '−sin x'], 0,
                'First derivative −sin x, second derivative −cos x.'),

            /* ---- Algebra — 9 ---- */
            Q('math', 'Algebra', 'If the roots of x² + kx + 9 = 0 are equal, then k equals:', ['±6', '±3', '±9', '±12'], 0,
                'Equal roots need D = k² − 36 = 0, giving k = ±6.'),
            Q('math', 'Algebra', 'The 6th term of the AP 2, 5, 8, … is:', ['17', '15', '20', '14'], 0,
                'a₆ = 2 + 5(3) = 17.'),
            Q('math', 'Algebra', 'The value of log₁₀ 1000 is:', ['3', '2', '10', '100'], 0,
                '10³ = 1000.'),
            Q('math', 'Algebra', 'If A is a 3×3 identity matrix, then |A| equals:', ['1', '0', '3', '9'], 0,
                'The determinant of any identity matrix is 1.'),
            Q('math', 'Algebra', 'The sum of the GP 1 + 2 + 4 + … up to 6 terms is:', ['63', '64', '31', '127'], 0,
                'S₆ = (2⁶ − 1)/(2 − 1) = 63.'),
            Q('math', 'Algebra', 'If x² − 5x + 6 = 0, the larger root is:', ['3', '2', '6', '5'], 0,
                'The roots are 2 and 3.'),
            Q('math', 'Algebra', 'The transpose of a matrix is obtained by:', ['Interchanging rows and columns', 'Changing the sign of each element', 'Taking the reciprocal of each element', 'Multiplying by the identity'], 0,
                'Transposition reflects the matrix across its main diagonal.'),
            Q('math', 'Algebra', 'The value of (2³)² is:', ['64', '32', '128', '12'], 0,
                '(2³)² = 2⁶ = 64.'),
            Q('math', 'Algebra', 'If a matrix has determinant zero, it is called:', ['Singular', 'Identity', 'Orthogonal', 'Symmetric'], 0,
                'A singular matrix has no inverse precisely because its determinant vanishes.'),

            /* ---- Coordinate Geometry — 8 ---- */
            Q('math', 'Coordinate Geometry', 'The equation of the x-axis is:', ['y = 0', 'x = 0', 'y = x', 'x = y = 0'], 0,
                'Every point on the x-axis has zero y-coordinate.'),
            Q('math', 'Coordinate Geometry', 'The slope of a line making 45° with the positive x-axis is:', ['1', '0', '√3', '1/√3'], 0,
                'Slope = tan45° = 1.'),
            Q('math', 'Coordinate Geometry', 'The distance between (0, 0) and (6, 8) is:', ['10', '14', '48', '√14'], 0,
                '√(36 + 64) = 10.'),
            Q('math', 'Coordinate Geometry', 'The circle x² + y² + 4x − 6y + 9 = 0 has radius:', ['2', '3', '4', '5'], 0,
                'g = 2, f = −3, c = 9. r = √(4 + 9 − 9) = 2.'),
            Q('math', 'Coordinate Geometry', 'The eccentricity of a parabola is:', ['1', '0', 'Less than 1', 'Greater than 1'], 0,
                'By definition a parabola has eccentricity exactly 1.'),
            Q('math', 'Coordinate Geometry', 'The y-intercept of y = 3x + 7 is:', ['7', '3', '−7', '0'], 0,
                'Setting x = 0 gives y = 7.'),
            Q('math', 'Coordinate Geometry', 'The lines y = 2x + 1 and y = −x/2 + 4 are:', ['Perpendicular', 'Parallel', 'Coincident', 'Neither'], 0,
                'The slopes 2 and −1/2 multiply to −1.'),
            Q('math', 'Coordinate Geometry', 'The eccentricity of a hyperbola is always:', ['Greater than 1', 'Equal to 1', 'Less than 1', 'Zero'], 0,
                'A hyperbola requires e > 1; an ellipse has e < 1.'),

            /* ---- Probability & Statistics — 7 ---- */
            Q('math', 'Probability & Statistics', 'A coin is tossed twice. P(at least one head) is:', ['3/4', '1/2', '1/4', '1'], 0,
                'Only TT lacks a head, so 1 − 1/4 = 3/4.'),
            Q('math', 'Probability & Statistics', 'The probability of an impossible event is:', ['0', '1', '0.5', 'Undefined'], 0,
                'An event that cannot occur has probability zero.'),
            Q('math', 'Probability & Statistics', 'The median of 2, 4, 6, 8 is:', ['5', '4', '6', '4.5'], 0,
                'With an even count, average the two middle values: (4 + 6)/2 = 5.'),
            Q('math', 'Probability & Statistics', 'If P(A) = 0.5, P(B) = 0.3 and A, B are mutually exclusive, P(A ∪ B) is:', ['0.8', '0.15', '0.2', '0.65'], 0,
                'For mutually exclusive events the probabilities simply add.'),
            Q('math', 'Probability & Statistics', 'The standard deviation is the square root of:', ['The variance', 'The mean', 'The range', 'The mode'], 0,
                'By definition SD = √variance.'),
            Q('math', 'Probability & Statistics', 'A die is rolled. P(getting a number greater than 4) is:', ['1/3', '1/2', '1/6', '2/3'], 0,
                'Only 5 and 6 qualify: 2/6 = 1/3.'),
            Q('math', 'Probability & Statistics', 'The mean of 10, 20, 30, 40, 50 is:', ['30', '25', '35', '150'], 0,
                'The values are symmetric about 30.'),

            /* ---- Trigonometry — 6 ---- */
            Q('math', 'Trigonometry', 'The value of sin 60° is:', ['√3/2', '1/2', '√2/2', '1'], 0,
                'A standard angle value.'),
            Q('math', 'Trigonometry', 'sec²θ − tan²θ equals:', ['1', '0', '2', 'sec θ'], 0,
                'Rearranging the identity 1 + tan²θ = sec²θ.'),
            Q('math', 'Trigonometry', 'The value of cos 180° is:', ['−1', '1', '0', '1/2'], 0,
                'Cosine reaches its minimum of −1 at 180°.'),
            Q('math', 'Trigonometry', 'If sin θ = cos θ and θ is acute, then θ equals:', ['45°', '30°', '60°', '90°'], 0,
                'The sine and cosine curves cross at 45° in the first quadrant.'),
            Q('math', 'Trigonometry', 'sin 2θ equals:', ['2 sin θ cos θ', 'sin²θ − cos²θ', '2 cos²θ − 1', '1 − 2sin²θ'], 0,
                'The others are forms of cos2θ.'),
            Q('math', 'Trigonometry', 'The period of sin x is:', ['2π', 'π', 'π/2', '4π'], 0,
                'The sine curve repeats every 2π radians.'),

            /* ---- Vectors — 5 ---- */
            Q('math', 'Vectors', 'The zero vector has magnitude:', ['0', '1', 'Undefined', 'Infinite'], 0,
                'By definition its length is zero.'),
            Q('math', 'Vectors', 'If a · b = |a||b|, the angle between a and b is:', ['0°', '90°', '180°', '45°'], 0,
                'cos θ = 1 forces θ = 0°, so the vectors are parallel and same-sense.'),
            Q('math', 'Vectors', 'j × k equals:', ['i', '−i', 'k', '0'], 0,
                'The cyclic order i → j → k → i governs the cross products.'),
            Q('math', 'Vectors', 'If a = i + j and b = i − j, then |a + b| equals:', ['2', '0', '√2', '4'], 0,
                'a + b = 2i, whose magnitude is 2.'),
            Q('math', 'Vectors', 'The work done by a force F through displacement d is:', ['F · d', 'F × d', '|F||d|', 'F + d'], 0,
                'Work is the scalar product of force and displacement.'),

            /* ---- Set Theory & Counting — 5 ---- */
            Q('math', 'Set Theory & Counting', 'The number of ways to arrange 5 distinct books on a shelf is:', ['120', '25', '60', '20'], 0,
                '5! = 120.'),
            Q('math', 'Set Theory & Counting', 'A ∪ ∅ equals:', ['A', '∅', 'The universal set', "A′"], 0,
                'Union with the empty set leaves the original set unchanged.'),
            Q('math', 'Set Theory & Counting', 'The value of ⁶C₆ is:', ['1', '6', '0', '36'], 0,
                'There is exactly one way to choose all six items.'),
            Q('math', 'Set Theory & Counting', 'If n(A) = 10 and n(B) = 12 with A and B disjoint, n(A ∪ B) is:', ['22', '2', '120', '10'], 0,
                'Disjoint sets share nothing, so the counts add directly.'),
            Q('math', 'Set Theory & Counting', 'The number of ways to select 2 letters from A, B, C, D is:', ['6', '12', '4', '8'], 0,
                '⁴C₂ = 6.'),

            /* ================= REASONING (40) ================= */

            /* ---- Seating Arrangement & Puzzles — 6 ---- */
            Q('reasoning', 'Seating Arrangement & Puzzles', 'In a class of 45, Priya is 20th from the top. What is her rank from the bottom?', ['26th', '25th', '27th', '24th'], 0,
                '45 − 20 + 1 = 26.'),
            Q('reasoning', 'Seating Arrangement & Puzzles', 'Four friends sit in a row. M is not at either end. N is at the left end. O is to the right of M. Who is at the right end?', ['O or P', 'M', 'N', 'Only O'], 0,
                'N holds the left end and M sits inside; O is right of M, so either O or P can hold the right end.'),
            Q('reasoning', 'Seating Arrangement & Puzzles', 'Six books are stacked. If the 3rd from the top is also the 4th from the bottom, how many books are there?', ['6', '7', '5', '8'], 0,
                '3 + 4 − 1 = 6, consistent with the stated total.'),
            Q('reasoning', 'Seating Arrangement & Puzzles', 'A is heavier than B, C is lighter than B, D is heavier than A. Who is the heaviest?', ['D', 'A', 'B', 'C'], 0,
                'The order is D > A > B > C.'),
            Q('reasoning', 'Seating Arrangement & Puzzles', 'Ten people sit around a circle facing the centre. Who is directly opposite the person at position 1?', ['Position 6', 'Position 5', 'Position 7', 'Position 10'], 0,
                'With ten seats, the opposite seat is five positions away: 1 + 5 = 6.'),
            Q('reasoning', 'Seating Arrangement & Puzzles', 'In a queue, a person is 5th from the front and 7th from the back. How many are in the queue?', ['11', '12', '10', '13'], 0,
                '5 + 7 − 1 = 11.'),

            /* ---- Number & Letter Series — 5 ---- */
            Q('reasoning', 'Number & Letter Series', 'Find the next term: 4, 9, 16, 25, ?', ['36', '30', '35', '49'], 0,
                'Consecutive squares starting from 2².'),
            Q('reasoning', 'Number & Letter Series', 'Find the next term: 1, 8, 27, 64, ?', ['125', '100', '81', '216'], 0,
                'Consecutive cubes; the next is 5³.'),
            Q('reasoning', 'Number & Letter Series', 'Find the next term: 2, 5, 10, 17, 26, ?', ['37', '35', '36', '38'], 0,
                'Differences are 3, 5, 7, 9 and then 11: 26 + 11 = 37.'),
            Q('reasoning', 'Number & Letter Series', 'Find the missing letter: A, D, G, J, ?', ['M', 'L', 'N', 'K'], 0,
                'Each step advances three letters.'),
            Q('reasoning', 'Number & Letter Series', 'Find the odd one out: 12, 24, 36, 50, 60', ['50', '24', '36', '60'], 0,
                'All the others are multiples of 12.'),

            /* ---- Syllogisms — 5 ---- */
            Q('reasoning', 'Syllogisms & Logical Deduction', 'Statements: All apples are fruits. All fruits are healthy. Conclusion I: All apples are healthy. Conclusion II: Some healthy things are apples.', ['Both follow', 'Only I follows', 'Only II follows', 'Neither follows'], 0,
                'The chain gives I, and since apples exist, II follows too.'),
            Q('reasoning', 'Syllogisms & Logical Deduction', 'Statements: No cat is a dog. Some dogs are pets. Conclusion I: Some pets are not cats. Conclusion II: No pet is a cat.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 0,
                'The pets that are dogs cannot be cats, giving I. Other pets might be cats, so II fails.'),
            Q('reasoning', 'Syllogisms & Logical Deduction', 'Statements: All engineers are graduates. Some graduates are unemployed. Conclusion I: Some engineers are unemployed. Conclusion II: All graduates are engineers.', ['Neither follows', 'Only I follows', 'Only II follows', 'Both follow'], 0,
                'The unemployed graduates need not be engineers, and II reverses the first statement.'),
            Q('reasoning', 'Syllogisms & Logical Deduction', 'Statements: All circles are round. Nothing round has corners. Conclusion I: No circle has corners. Conclusion II: Some circles have corners.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 0,
                'Circles are round and round things lack corners, so I is forced and II is contradicted.'),
            Q('reasoning', 'Syllogisms & Logical Deduction', 'Statements: Some players are singers. All singers are artists. Conclusion I: Some players are artists. Conclusion II: All artists are players.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 0,
                'The players who sing are artists; the converse in II is unsupported.'),

            /* ---- Data Interpretation — 5 ---- */
            Q('reasoning', 'Data Interpretation', 'Sales over four quarters were 100, 150, 200 and 250. What was the total?', ['700', '650', '750', '600'], 0,
                '100 + 150 + 200 + 250 = 700.'),
            Q('reasoning', 'Data Interpretation', 'From the same data, the average quarterly sale is:', ['175', '150', '200', '160'], 0,
                '700 ÷ 4 = 175.'),
            Q('reasoning', 'Data Interpretation', 'From the same data, Q4 exceeds Q1 by what percentage?', ['150%', '100%', '250%', '50%'], 0,
                'Difference 150 on a base of 100 is 150%.'),
            Q('reasoning', 'Data Interpretation', 'If 25% of 800 students play sport, how many do not?', ['600', '200', '400', '500'], 0,
                '25% play, so 75% of 800 = 600 do not.'),
            Q('reasoning', 'Data Interpretation', 'A sector of a pie chart is 45°. What fraction of the total does it represent?', ['1/8', '1/4', '1/6', '1/45'], 0,
                '45/360 = 1/8.'),

            /* ---- Blood Relations & Direction Sense — 4 ---- */
            Q('reasoning', 'Blood Relations & Direction Sense', 'X is the brother of Y. Z is the mother of Y. How is Z related to X?', ['Mother', 'Aunt', 'Sister', 'Grandmother'], 0,
                'X and Y are siblings, so Z is mother to both.'),
            Q('reasoning', 'Blood Relations & Direction Sense', 'Pointing to a photo, a man said, "She is the daughter of my grandfather\'s only son." Who is she?', ['His sister', 'His daughter', 'His niece', 'His cousin'], 0,
                'His grandfather\'s only son is his own father, whose daughter is his sister.'),
            Q('reasoning', 'Blood Relations & Direction Sense', 'Walking north, you turn left, then left again. Which direction do you face?', ['South', 'East', 'West', 'North'], 0,
                'North → left gives West → left again gives South.'),
            Q('reasoning', 'Blood Relations & Direction Sense', 'A man goes 6 km east, then 8 km north. His distance from the start is:', ['10 km', '14 km', '2 km', '48 km'], 0,
                '√(36 + 64) = 10 km.'),

            /* ---- Analogy & Classification — 4 ---- */
            Q('reasoning', 'Analogy & Classification', 'Bird : Nest :: Bee : ?', ['Hive', 'Honey', 'Flower', 'Sting'], 0,
                'The relation is animal to its dwelling.'),
            Q('reasoning', 'Analogy & Classification', 'Light : Dark :: Day : ?', ['Night', 'Sun', 'Morning', 'Time'], 0,
                'The relation is a pair of opposites.'),
            Q('reasoning', 'Analogy & Classification', 'Find the odd one out: Mercury, Venus, Moon, Mars', ['Moon', 'Mercury', 'Venus', 'Mars'], 0,
                'The others are planets; the Moon is a satellite.'),
            Q('reasoning', 'Analogy & Classification', '9 : 81 :: 7 : ?', ['49', '14', '63', '77'], 0,
                'The relation is a number to its square.'),

            /* ---- Coding–Decoding — 3 ---- */
            Q('reasoning', 'Coding–Decoding', 'If LAMP is coded as MBNQ, then DESK is coded as:', ['EFTL', 'EFTK', 'DFTL', 'EGTL'], 0,
                'Each letter advances by one position.'),
            Q('reasoning', 'Coding–Decoding', 'If TIME is written as EMIT, the rule is:', ['Reverse the letters', 'Shift forward by one', 'Shift back by one', 'Swap adjacent pairs'], 0,
                'EMIT is TIME spelled backwards.'),
            Q('reasoning', 'Coding–Decoding', 'Using A = 1 … Z = 26, the sum of the letters in ACE is:', ['9', '8', '10', '12'], 0,
                '1 + 3 + 5 = 9.'),

            /* ---- Data Sufficiency — 3 ---- */
            Q('reasoning', 'Data Sufficiency', 'What is the value of y? (I) 2y = 8  (II) y + 3 = 7', ['Either statement alone is sufficient', 'Only I is sufficient', 'Only II is sufficient', 'Both together are needed'], 0,
                'Each statement independently gives y = 4.'),
            Q('reasoning', 'Data Sufficiency', 'Is the number n divisible by 6? (I) n is divisible by 2  (II) n is divisible by 3', ['Both statements together are needed', 'Only I is sufficient', 'Only II is sufficient', 'Even together they are insufficient'], 0,
                'Divisibility by 6 requires both 2 and 3, so neither alone suffices.'),
            Q('reasoning', 'Data Sufficiency', 'What is the speed of a car? (I) It travels 120 km  (II) It takes 2 hours', ['Both statements together are needed', 'Only I is sufficient', 'Only II is sufficient', 'Even together they are insufficient'], 0,
                'Speed needs both distance and time: 120/2 = 60 km/h.'),

            /* ---- Clocks, Calendars & Cubes — 3 ---- */
            Q('reasoning', 'Clocks, Calendars & Cubes', 'The angle between the hands of a clock at 9:00 is:', ['90°', '180°', '120°', '270°'], 0,
                'Three hour-marks apart the short way: 3 × 30° = 90°.'),
            Q('reasoning', 'Clocks, Calendars & Cubes', 'A cube painted on all faces is cut into 27 smaller cubes. How many have no painted face?', ['1', '8', '6', '12'], 0,
                'Only the single cube at the very centre is unpainted.'),
            Q('reasoning', 'Clocks, Calendars & Cubes', 'How many odd days are there in a leap year?', ['2', '1', '0', '3'], 0,
                'A leap year has 366 days, and 366 mod 7 = 2.'),

            /* ---- Logical Venn — 2 ---- */
            Q('reasoning', 'Logical Venn & Set Reasoning', 'Which best represents Furniture, Chair and Table?', ['One large circle containing two separate smaller circles', 'Three overlapping circles', 'Three separate circles', 'Two circles inside one another'], 0,
                'Chairs and tables are distinct kinds of furniture, so both sit inside furniture but not inside each other.'),
            Q('reasoning', 'Logical Venn & Set Reasoning', 'Of 80 people, 45 read newspapers, 30 read magazines and 15 read both. How many read neither?', ['20', '15', '25', '10'], 0,
                'Either = 45 + 30 − 15 = 60, so 80 − 60 = 20 read neither.'),

            /* ================= COMPUTER AWARENESS (20) ================= */

            /* ---- Computer Basics & Organisation — 6 ---- */
            Q('computer', 'Computer Basics & Organisation', 'RAM stands for:', ['Random Access Memory', 'Read Access Memory', 'Rapid Access Module', 'Runtime Allocated Memory'], 0,
                'RAM allows any location to be accessed in roughly constant time.'),
            Q('computer', 'Computer Basics & Organisation', 'Which device connects a computer to a network?', ['Network interface card', 'Sound card', 'Graphics card', 'Power supply'], 0,
                'The NIC provides the physical network connection.'),
            Q('computer', 'Computer Basics & Organisation', 'Second-generation computers used:', ['Transistors', 'Vacuum tubes', 'Integrated circuits', 'Microprocessors'], 0,
                'Transistors replaced vacuum tubes in the second generation.'),
            Q('computer', 'Computer Basics & Organisation', 'A byte can represent how many distinct values?', ['256', '128', '64', '512'], 0,
                '2⁸ = 256.'),
            Q('computer', 'Computer Basics & Organisation', 'Which language is closest to hardware?', ['Machine language', 'Python', 'Java', 'C++'], 0,
                'Machine language consists of the binary instructions the CPU executes directly.'),
            Q('computer', 'Computer Basics & Organisation', 'The main circuit board of a computer is the:', ['Motherboard', 'CPU', 'Hard disk', 'Monitor'], 0,
                'The motherboard carries the processor, memory and expansion slots.'),

            /* ---- Number Systems & Data Representation — 5 ---- */
            Q('computer', 'Number Systems & Data Representation', 'The binary equivalent of decimal 10 is:', ['1010', '1001', '1100', '1011'], 0,
                '8 + 2 = 10.'),
            Q('computer', 'Number Systems & Data Representation', 'The largest 4-bit unsigned binary number is:', ['1111', '1110', '10000', '1000'], 0,
                'All four bits set gives 15, the largest value.'),
            Q('computer', 'Number Systems & Data Representation', 'Hexadecimal uses how many distinct digits?', ['16', '10', '8', '15'], 0,
                'Digits 0–9 plus A–F make 16 symbols.'),
            Q('computer', 'Number Systems & Data Representation', 'The decimal equivalent of binary 100000 is:', ['32', '16', '64', '30'], 0,
                'A single bit in the sixth position is 2⁵ = 32.'),
            Q('computer', 'Number Systems & Data Representation', 'BCD stands for:', ['Binary Coded Decimal', 'Binary Computed Data', 'Basic Coded Digit', 'Byte Coded Decimal'], 0,
                'BCD encodes each decimal digit in its own group of four bits.'),

            /* ---- Memory & I/O — 3 ---- */
            Q('computer', 'Memory & I/O Devices', 'Which has the largest typical storage capacity?', ['Hard disk', 'Cache', 'RAM', 'Register'], 0,
                'Capacity increases and speed decreases as you move down the memory hierarchy.'),
            Q('computer', 'Memory & I/O Devices', '1 MB equals how many kilobytes?', ['1024', '1000', '512', '2048'], 0,
                '2¹⁰ KB = 1024 KB.'),
            Q('computer', 'Memory & I/O Devices', 'A plotter is:', ['An output device', 'An input device', 'A storage device', 'A processing unit'], 0,
                'A plotter draws vector graphics onto paper, producing output.'),

            /* ---- Binary Arithmetic — 3 ---- */
            Q('computer', 'Binary Arithmetic', 'Binary 1001 + 0011 equals:', ['1100', '1010', '1110', '1011'], 0,
                '9 + 3 = 12, which is 1100.'),
            Q('computer', 'Binary Arithmetic', 'Binary 110 × 10 equals:', ['1100', '110', '1010', '1000'], 0,
                'Multiplying by binary 10 (decimal 2) shifts left by one bit.'),
            Q('computer', 'Binary Arithmetic', 'Binary 1111 − 0001 equals:', ['1110', '1111', '1101', '1000'], 0,
                '15 − 1 = 14, which is 1110.'),

            /* ---- Boolean Algebra — 3 ---- */
            Q('computer', 'Boolean Algebra & Truth Tables', 'A + 0 equals:', ['A', '0', '1', "A′"], 0,
                'ORing with 0 leaves the variable unchanged.'),
            Q('computer', 'Boolean Algebra & Truth Tables', 'A · A′ equals:', ['0', '1', 'A', "A′"], 0,
                'A variable and its complement can never both be true.'),
            Q('computer', 'Boolean Algebra & Truth Tables', 'The expression A·(A + B) simplifies to:', ['A', 'B', 'A + B', 'A·B'], 0,
                'By the absorption law this reduces to A.'),

            /* ================= GENERAL ENGLISH (10) ================= */

            /* ---- Vocabulary — 3 ---- */
            Q('english', 'Vocabulary & Word Power', 'Choose the synonym of LUCID:', ['Clear', 'Confusing', 'Dark', 'Loud'], 0,
                'Lucid writing is easy to understand.'),
            Q('english', 'Vocabulary & Word Power', 'Choose the antonym of EXPAND:', ['Contract', 'Grow', 'Widen', 'Enlarge'], 0,
                'Contract is the direct opposite of expand.'),
            Q('english', 'Vocabulary & Word Power', 'The word PRAGMATIC most nearly means:', ['Practical', 'Theoretical', 'Emotional', 'Careless'], 0,
                'A pragmatic approach deals with things sensibly and realistically.'),

            /* ---- Reading Comprehension — 3 ---- */
            Q('english', 'Reading Comprehension', 'Read the passage: "Most software defects are not caused by exotic algorithms but by ordinary misunderstandings: a unit assumed, a boundary mis-set, an error silently ignored. The dramatic failures make the news, yet the mundane ones consume the budget." <br><br>According to the passage, most defects arise from:', ['Ordinary misunderstandings', 'Complex algorithms', 'Hardware faults', 'Poor management'], 0,
                'The first sentence contrasts exotic algorithms with ordinary misunderstandings and attributes most defects to the latter.'),
            Q('english', 'Reading Comprehension', 'From the same passage, "the mundane ones consume the budget" implies that routine defects are:', ['Collectively expensive', 'Cheap to fix', 'Rarely encountered', 'Newsworthy'], 0,
                'Consuming the budget indicates a large aggregate cost despite low individual drama.'),
            Q('english', 'Reading Comprehension', 'The passage is best described as:', ['Analytical', 'Humorous', 'Persuasive advertising', 'Autobiographical'], 0,
                'It breaks a problem into causes and weighs their relative impact.'),

            /* ---- Grammar — 2 ---- */
            Q('english', 'Basic English Grammar', 'Fill in the blank: The team ____ working on the project since January.', ['has been', 'have being', 'is been', 'are been'], 0,
                'A collective noun treated as a unit takes the singular present perfect continuous.'),
            Q('english', 'Basic English Grammar', 'Choose the correct sentence:', ['He does not know how to solve the problem.', 'He do not know how to solve the problem.', 'He not know how to solve the problem.', 'He does not knows how to solve the problem.'], 0,
                'The auxiliary "does" carries the tense, so the main verb stays in the base form.'),

            /* ---- Usage — 2 ---- */
            Q('english', 'Sentence Correction & Technical Writing', 'Identify the error: "Between you and I, the design is flawed."', ['I should be me', 'Between should be Among', 'is should be are', 'No error'], 0,
                'A preposition takes the objective pronoun, so it must be "between you and me".'),
            Q('english', 'Sentence Correction & Technical Writing', 'Which sentence is most precise for a technical report?', ['The process takes 12 seconds.', 'The process takes a little while.', 'The process is fairly quick.', 'The process does not take long.'], 0,
                'Technical writing requires measurable, specific statements rather than vague qualifiers.')
        ]
    });
})();
