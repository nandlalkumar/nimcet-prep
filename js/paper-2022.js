/* ===========================================================
   NIMCET Prep 2027 — Full-length paper, 2022 pattern

   PATTERN-BASED, NOT VERBATIM. NIMCET publishes answer keys and
   challenge reports but never the question paper. Every question
   here is original, written to the 2022 cycle's topic mix and
   difficulty spread.

   The mock engine shuffles option order on every attempt, so the
   position of the correct choice below carries no signal.
   =========================================================== */
(function () {
    const App = window.NIMCET;

    const Q = (section, topic, q, a, c, why) => ({ section, topic, q, a, c, why });

    App.registerPaper({
        id: 'p2022',
        kind: 'full',
        title: 'Full-Length Paper 5 — 2022 Pattern',
        durationMin: 120,
        blurb: 'The fifth complete 120-question paper. Slightly gentler overall than Papers 1-4, which makes it a good first attempt to establish your baseline score.',
        questions: [
            /* ================= MATHEMATICS (50) ================= */

            /* ---- Calculus — 10 ---- */
            Q('math', 'Calculus', 'If y = 5x² + 3x, then dy/dx equals:', ['10x + 3', '5x + 3', '10x', '10x² + 3'], 0,
                'Differentiate term by term: 10x + 3.'),
            Q('math', 'Calculus', 'lim<sub>x→3</sub> (x² − 9)/(x − 3) equals:', ['6', '0', '3', '9'], 0,
                'Factor and cancel to get x + 3 → 6.'),
            Q('math', 'Calculus', '∫ x³ dx equals:', ['x⁴/4 + C', '3x² + C', 'x⁴ + C', '4x⁴ + C'], 0,
                'Raise the power by one and divide by the new power.'),
            Q('math', 'Calculus', 'The derivative of a constant is:', ['0', '1', 'The constant itself', 'Undefined'], 0,
                'A constant function has zero rate of change.'),
            Q('math', 'Calculus', 'If y = e^x, then dy/dx equals:', ['e^x', 'x e^(x−1)', 'e', 'ln x'], 0,
                'The exponential function is its own derivative.'),
            Q('math', 'Calculus', 'The stationary point of f(x) = x² − 6x + 5 is at:', ['x = 3', 'x = 6', 'x = 5', 'x = −3'], 0,
                'f′(x) = 2x − 6 = 0 gives x = 3.'),
            Q('math', 'Calculus', '∫₀¹ 2x dx equals:', ['1', '2', '1/2', '0'], 0,
                '[x²]₀¹ = 1.'),
            Q('math', 'Calculus', 'The derivative of sin x is:', ['cos x', '−cos x', '−sin x', 'tan x'], 0,
                'A standard derivative.'),
            Q('math', 'Calculus', 'If f(x) = 1/x, then f is discontinuous at:', ['x = 0', 'x = 1', 'x = −1', 'Nowhere'], 0,
                'The function is undefined where the denominator vanishes.'),
            Q('math', 'Calculus', 'The area under y = 4 from x = 0 to x = 3 is:', ['12', '7', '4', '3'], 0,
                'A rectangle of height 4 and width 3 has area 12.'),

            /* ---- Algebra — 9 ---- */
            Q('math', 'Algebra', 'The roots of x² − 4 = 0 are:', ['2 and −2', '4 and −4', '2 only', '0 and 4'], 0,
                'x² = 4 gives x = ±2.'),
            Q('math', 'Algebra', 'The sum of the first 10 terms of the AP 1, 3, 5, … is:', ['100', '90', '110', '55'], 0,
                'The sum of the first n odd numbers is n² = 100.'),
            Q('math', 'Algebra', 'If log₂ x = 5, then x equals:', ['32', '25', '10', '16'], 0,
                '2⁵ = 32.'),
            Q('math', 'Algebra', 'The value of 3⁰ is:', ['1', '0', '3', 'Undefined'], 0,
                'Any non-zero number raised to the power zero is 1.'),
            Q('math', 'Algebra', 'The 4th term of the GP 5, 10, 20, … is:', ['40', '30', '80', '25'], 0,
                'a₄ = 5 × 2³ = 40.'),
            Q('math', 'Algebra', 'For the equation ax² + bx + c = 0, the sum of the roots is:', ['−b/a', 'b/a', 'c/a', '−c/a'], 0,
                'A standard relation between roots and coefficients.'),
            Q('math', 'Algebra', 'The determinant | 1 2 ; 3 4 | equals:', ['−2', '2', '10', '−10'], 0,
                '(1)(4) − (2)(3) = 4 − 6 = −2.'),
            Q('math', 'Algebra', 'If A + B = A for all matrices A, then B is the:', ['Zero matrix', 'Identity matrix', 'Inverse of A', 'Transpose of A'], 0,
                'The additive identity for matrices is the zero matrix.'),
            Q('math', 'Algebra', 'The value of √64 + √36 is:', ['14', '10', '100', '8'], 0,
                '8 + 6 = 14.'),

            /* ---- Coordinate Geometry — 8 ---- */
            Q('math', 'Coordinate Geometry', 'The distance between (1, 1) and (4, 5) is:', ['5', '4', '3', '7'], 0,
                '√(3² + 4²) = 5.'),
            Q('math', 'Coordinate Geometry', 'The equation of the y-axis is:', ['x = 0', 'y = 0', 'x = y', 'y = 1'], 0,
                'Every point on the y-axis has zero x-coordinate.'),
            Q('math', 'Coordinate Geometry', 'The midpoint of (0, 0) and (8, 6) is:', ['(4, 3)', '(8, 6)', '(3, 4)', '(2, 3)'], 0,
                'Average the coordinates.'),
            Q('math', 'Coordinate Geometry', 'The radius of x² + y² = 100 is:', ['10', '100', '50', '20'], 0,
                'r² = 100 gives r = 10.'),
            Q('math', 'Coordinate Geometry', 'The slope of the line y = 5 is:', ['0', '5', 'Undefined', '1'], 0,
                'A horizontal line has zero slope.'),
            Q('math', 'Coordinate Geometry', 'The slope of a vertical line is:', ['Undefined', '0', '1', '−1'], 0,
                'The run is zero, so the slope is not defined.'),
            Q('math', 'Coordinate Geometry', 'The focus of the parabola y² = 4x is:', ['(1, 0)', '(0, 1)', '(4, 0)', '(2, 0)'], 0,
                '4a = 4 gives a = 1, so the focus is (1, 0).'),
            Q('math', 'Coordinate Geometry', 'The centre of the circle (x − 3)² + (y − 4)² = 25 is:', ['(3, 4)', '(−3, −4)', '(5, 5)', '(25, 25)'], 0,
                'Read the centre directly from the standard form.'),

            /* ---- Probability & Statistics — 7 ---- */
            Q('math', 'Probability & Statistics', 'A coin is tossed once. P(head) is:', ['1/2', '1', '1/4', '0'], 0,
                'Two equally likely outcomes.'),
            Q('math', 'Probability & Statistics', 'The probability of a certain event is:', ['1', '0', '0.5', 'Undefined'], 0,
                'An event certain to occur has probability 1.'),
            Q('math', 'Probability & Statistics', 'The mean of 3, 5, 7 is:', ['5', '4', '6', '15'], 0,
                '15/3 = 5.'),
            Q('math', 'Probability & Statistics', 'A die is thrown. P(getting 6) is:', ['1/6', '1/3', '1/2', '6'], 0,
                'One favourable outcome out of six.'),
            Q('math', 'Probability & Statistics', 'The mode of 1, 2, 2, 3, 4 is:', ['2', '3', '1', '4'], 0,
                'The value 2 appears most often.'),
            Q('math', 'Probability & Statistics', 'If all values in a data set are identical, the standard deviation is:', ['0', '1', 'The value itself', 'Undefined'], 0,
                'With no spread, every deviation from the mean is zero.'),
            Q('math', 'Probability & Statistics', 'Two cards are drawn with replacement. P(both aces) is:', ['1/169', '1/13', '1/26', '2/13'], 0,
                'With replacement the draws are independent: (1/13)² = 1/169.'),

            /* ---- Trigonometry — 6 ---- */
            Q('math', 'Trigonometry', 'The value of tan 0° is:', ['0', '1', 'Undefined', '∞'], 0,
                'tan0° = sin0°/cos0° = 0/1 = 0.'),
            Q('math', 'Trigonometry', 'The value of cos 60° is:', ['1/2', '√3/2', '1', '0'], 0,
                'A standard angle value.'),
            Q('math', 'Trigonometry', 'The value of sin 45° is:', ['1/√2', '√3/2', '1/2', '1'], 0,
                'sin45° = 1/√2, equivalently √2/2.'),
            Q('math', 'Trigonometry', '1 + cot²θ equals:', ['cosec²θ', 'sec²θ', 'tan²θ', 'sin²θ'], 0,
                'A standard Pythagorean identity.'),
            Q('math', 'Trigonometry', 'The value of sin 0° + cos 0° is:', ['1', '0', '2', '1/2'], 0,
                '0 + 1 = 1.'),
            Q('math', 'Trigonometry', 'The period of tan x is:', ['π', '2π', 'π/2', '4π'], 0,
                'The tangent curve repeats every π radians.'),

            /* ---- Vectors — 5 ---- */
            Q('math', 'Vectors', 'If a = 4i + 3j, then |a| equals:', ['5', '7', '12', '25'], 0,
                '√(16 + 9) = 5.'),
            Q('math', 'Vectors', 'The dot product i · i equals:', ['1', '0', 'i', '−1'], 0,
                'A unit vector dotted with itself gives 1.'),
            Q('math', 'Vectors', 'The cross product a × a equals:', ['0', '1', '|a|²', 'a'], 0,
                'The angle is zero, so the sine factor vanishes.'),
            Q('math', 'Vectors', 'k × i equals:', ['j', '−j', 'i', '0'], 0,
                'The cyclic order i → j → k → i gives k × i = j.'),
            Q('math', 'Vectors', 'If a = 2i and b = 3j, then a · b equals:', ['0', '6', '5', '6i j'], 0,
                'The vectors are perpendicular, so the scalar product is zero.'),

            /* ---- Set Theory & Counting — 5 ---- */
            Q('math', 'Set Theory & Counting', 'The number of subsets of a set with 3 elements is:', ['8', '6', '3', '9'], 0,
                '2³ = 8.'),
            Q('math', 'Set Theory & Counting', 'A ∩ ∅ equals:', ['∅', 'A', 'The universal set', "A′"], 0,
                'Nothing is common with the empty set.'),
            Q('math', 'Set Theory & Counting', 'The value of 5! is:', ['120', '25', '60', '20'], 0,
                '5 × 4 × 3 × 2 × 1 = 120.'),
            Q('math', 'Set Theory & Counting', 'The value of ⁵C₁ is:', ['5', '1', '25', '10'], 0,
                'There are five ways to choose one item from five.'),
            Q('math', 'Set Theory & Counting', 'The number of ways to arrange 3 distinct items is:', ['6', '3', '9', '27'], 0,
                '3! = 6.'),

            /* ================= REASONING (40) ================= */

            /* ---- Seating Arrangement & Puzzles — 6 ---- */
            Q('reasoning', 'Seating Arrangement & Puzzles', 'In a row of 20, a boy is 6th from the left. What is his position from the right?', ['15th', '14th', '16th', '13th'], 0,
                '20 − 6 + 1 = 15.'),
            Q('reasoning', 'Seating Arrangement & Puzzles', 'A is taller than B but shorter than C. Who is the tallest?', ['C', 'A', 'B', 'Cannot be determined'], 0,
                'The order is C > A > B.'),
            Q('reasoning', 'Seating Arrangement & Puzzles', 'Five people sit in a row. If P is exactly in the middle, what is P\'s position from the left?', ['3rd', '2nd', '4th', '1st'], 0,
                'The middle of five positions is the third.'),
            Q('reasoning', 'Seating Arrangement & Puzzles', 'In a queue a girl is 4th from the front and 6th from the back. How many are in the queue?', ['9', '10', '8', '11'], 0,
                '4 + 6 − 1 = 9.'),
            Q('reasoning', 'Seating Arrangement & Puzzles', 'Four people sit around a square table, one per side. How many people sit directly opposite any given person?', ['1', '2', '3', '0'], 0,
                'With four sides, each person faces exactly one other.'),
            Q('reasoning', 'Seating Arrangement & Puzzles', 'Books are stacked: History on top, then Maths, then Science. Which is at the bottom?', ['Science', 'History', 'Maths', 'Cannot be determined'], 0,
                'The listed order runs from top to bottom.'),

            /* ---- Number & Letter Series — 5 ---- */
            Q('reasoning', 'Number & Letter Series', 'Find the next term: 2, 4, 6, 8, ?', ['10', '12', '9', '16'], 0,
                'Consecutive even numbers.'),
            Q('reasoning', 'Number & Letter Series', 'Find the next term: 3, 9, 27, ?', ['81', '54', '36', '72'], 0,
                'Each term is three times the previous one.'),
            Q('reasoning', 'Number & Letter Series', 'Find the missing letter: A, B, D, G, ?', ['K', 'J', 'I', 'H'], 0,
                'Gaps grow 1, 2, 3 then 4. G is the 7th letter; 7 + 4 = 11, which is K.'),
            Q('reasoning', 'Number & Letter Series', 'Find the next term: 10, 20, 40, 80, ?', ['160', '120', '100', '200'], 0,
                'Each term doubles.'),
            Q('reasoning', 'Number & Letter Series', 'Find the odd one out: 2, 4, 6, 9, 10', ['9', '2', '6', '10'], 0,
                'All the others are even.'),

            /* ---- Syllogisms — 5 ---- */
            Q('reasoning', 'Syllogisms & Logical Deduction', 'Statements: All dogs are animals. Tommy is a dog. Conclusion I: Tommy is an animal. Conclusion II: All animals are dogs.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 0,
                'I is a direct application; II reverses the statement.'),
            Q('reasoning', 'Syllogisms & Logical Deduction', 'Statements: All pens are blue. Some blue things are costly. Conclusion I: Some pens are costly. Conclusion II: All blue things are pens.', ['Neither follows', 'Only I follows', 'Only II follows', 'Both follow'], 0,
                'The costly blue items need not be pens, and II inverts the first statement.'),
            Q('reasoning', 'Syllogisms & Logical Deduction', 'Statements: No fish can fly. All sharks are fish. Conclusion I: No shark can fly. Conclusion II: Some sharks can fly.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 0,
                'Sharks are a subset of fish, which are wholly excluded from flying things.'),
            Q('reasoning', 'Syllogisms & Logical Deduction', 'Statements: All students carry bags. Ravi carries a bag. Conclusion I: Ravi is a student. Conclusion II: Some bag carriers are students.', ['Only II follows', 'Only I follows', 'Both follow', 'Neither follows'], 0,
                'Carrying a bag does not make Ravi a student, but students do carry bags, so II holds.'),
            Q('reasoning', 'Syllogisms & Logical Deduction', 'Statements: Some roses are red. All red things are bright. Conclusion I: Some roses are bright. Conclusion II: All roses are red.', ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 0,
                'The red roses must be bright; nothing forces every rose to be red.'),

            /* ---- Data Interpretation — 5 ---- */
            Q('reasoning', 'Data Interpretation', 'Marks scored were 60, 70, 80, 90. What is the average?', ['75', '70', '80', '72'], 0,
                '300 ÷ 4 = 75.'),
            Q('reasoning', 'Data Interpretation', 'From the same data, the range is:', ['30', '20', '40', '25'], 0,
                '90 − 60 = 30.'),
            Q('reasoning', 'Data Interpretation', 'If 20% of 500 students failed, how many passed?', ['400', '100', '450', '300'], 0,
                '80% of 500 = 400.'),
            Q('reasoning', 'Data Interpretation', 'A pie chart sector of 180° represents what fraction?', ['1/2', '1/3', '1/4', '2/3'], 0,
                '180/360 = 1/2.'),
            Q('reasoning', 'Data Interpretation', 'If a value rises from 50 to 75, the percentage increase is:', ['50%', '25%', '33%', '75%'], 0,
                'Increase 25 on a base of 50 is 50%.'),

            /* ---- Blood Relations & Direction Sense — 4 ---- */
            Q('reasoning', 'Blood Relations & Direction Sense', 'A is the father of B. B is the father of C. How is A related to C?', ['Grandfather', 'Father', 'Uncle', 'Brother'], 0,
                'Two generations up makes A the grandfather.'),
            Q('reasoning', 'Blood Relations & Direction Sense', 'P is the sister of Q. Q is the son of R. How is R related to P?', ['Parent', 'Brother', 'Sister', 'Son'], 0,
                'P and Q are siblings, so R is parent to both. R\'s gender is not specified.'),
            Q('reasoning', 'Blood Relations & Direction Sense', 'Facing north, you turn right. Which direction do you face?', ['East', 'West', 'South', 'North'], 0,
                'A right turn from north gives east.'),
            Q('reasoning', 'Blood Relations & Direction Sense', 'A man walks 10 m north, then 10 m south. His displacement is:', ['0 m', '20 m', '10 m', '14 m'], 0,
                'He returns to his starting point, so displacement is zero.'),

            /* ---- Analogy & Classification — 4 ---- */
            Q('reasoning', 'Analogy & Classification', 'Teacher : Student :: Doctor : ?', ['Patient', 'Nurse', 'Hospital', 'Medicine'], 0,
                'The relation is professional to the person served.'),
            Q('reasoning', 'Analogy & Classification', 'Hot : Cold :: Up : ?', ['Down', 'High', 'Above', 'Top'], 0,
                'The relation is a pair of opposites.'),
            Q('reasoning', 'Analogy & Classification', 'Find the odd one out: Apple, Banana, Carrot, Mango', ['Carrot', 'Apple', 'Banana', 'Mango'], 0,
                'The others are fruits; the carrot is a vegetable.'),
            Q('reasoning', 'Analogy & Classification', '4 : 16 :: 6 : ?', ['36', '12', '24', '30'], 0,
                'The relation is a number to its square.'),

            /* ---- Coding–Decoding — 3 ---- */
            Q('reasoning', 'Coding–Decoding', 'If CAB is coded as DBC, then FED is coded as:', ['GFE', 'EDC', 'GFD', 'HGF'], 0,
                'Each letter advances by one.'),
            Q('reasoning', 'Coding–Decoding', 'If STAR is written as RATS, the rule is:', ['Reverse the letters', 'Shift forward', 'Shift backward', 'Alphabetical order'], 0,
                'RATS is STAR backwards.'),
            Q('reasoning', 'Coding–Decoding', 'Using A = 1 … Z = 26, the value of B + C is:', ['5', '4', '6', '3'], 0,
                '2 + 3 = 5.'),

            /* ---- Data Sufficiency — 3 ---- */
            Q('reasoning', 'Data Sufficiency', 'What is x? (I) x is even  (II) x is between 3 and 5', ['Both statements together are needed', 'Only I is sufficient', 'Only II is sufficient', 'Even together they are insufficient'], 0,
                'Statement II alone allows only 4 if x is an integer, but that is not stated; combining with "even" fixes x = 4.'),
            Q('reasoning', 'Data Sufficiency', 'What is the area of a square? (I) Its side is 5 cm  (II) Its perimeter is 20 cm', ['Either statement alone is sufficient', 'Only I is sufficient', 'Only II is sufficient', 'Both together are needed'], 0,
                'Side 5 gives area 25; perimeter 20 also gives side 5. Either works.'),
            Q('reasoning', 'Data Sufficiency', 'Is n positive? (I) n > −5  (II) n > 2', ['Statement II alone is sufficient', 'Statement I alone is sufficient', 'Both together are needed', 'Even together they are insufficient'], 0,
                'n > −5 permits negatives, but n > 2 guarantees positivity.'),

            /* ---- Clocks, Calendars & Cubes — 3 ---- */
            Q('reasoning', 'Clocks, Calendars & Cubes', 'The angle between the hands at 12:00 is:', ['0°', '90°', '180°', '360°'], 0,
                'Both hands point at 12, so they coincide.'),
            Q('reasoning', 'Clocks, Calendars & Cubes', 'How many days are there in a leap year?', ['366', '365', '364', '367'], 0,
                'A leap year adds an extra day in February.'),
            Q('reasoning', 'Clocks, Calendars & Cubes', 'A cube has how many faces?', ['6', '8', '12', '4'], 0,
                'A cube has six square faces, eight vertices and twelve edges.'),

            /* ---- Logical Venn — 2 ---- */
            Q('reasoning', 'Logical Venn & Set Reasoning', 'Which best represents Vehicles, Cars and Buses?', ['One large circle containing two separate smaller circles', 'Three overlapping circles', 'Three disjoint circles', 'Two circles inside one another'], 0,
                'Cars and buses are distinct kinds of vehicle, so both nest inside vehicles without overlapping each other.'),
            Q('reasoning', 'Logical Venn & Set Reasoning', 'Of 50 students, 30 play chess, 25 play carrom and 10 play both. How many play at least one?', ['45', '55', '40', '35'], 0,
                '30 + 25 − 10 = 45.'),

            /* ================= COMPUTER AWARENESS (20) ================= */

            /* ---- Computer Basics & Organisation — 6 ---- */
            Q('computer', 'Computer Basics & Organisation', 'The full form of ALU is:', ['Arithmetic Logic Unit', 'Advanced Logic Unit', 'Arithmetic Local Unit', 'Automatic Logic Unit'], 0,
                'The ALU performs arithmetic and logical operations inside the CPU.'),
            Q('computer', 'Computer Basics & Organisation', 'Which is NOT a programming language?', ['HTTP', 'Python', 'Java', 'C'], 0,
                'HTTP is a network protocol, not a programming language.'),
            Q('computer', 'Computer Basics & Organisation', 'First-generation computers used:', ['Vacuum tubes', 'Transistors', 'Integrated circuits', 'Microprocessors'], 0,
                'Vacuum tubes characterised the first generation.'),
            Q('computer', 'Computer Basics & Organisation', 'The program that starts when a computer is switched on is stored in:', ['ROM', 'RAM', 'Hard disk cache', 'Registers'], 0,
                'The boot firmware must be non-volatile, so it lives in ROM.'),
            Q('computer', 'Computer Basics & Organisation', 'GUI stands for:', ['Graphical User Interface', 'General User Input', 'Graphical Unit Interface', 'Global User Interface'], 0,
                'A GUI presents windows, icons and pointers rather than a text prompt.'),
            Q('computer', 'Computer Basics & Organisation', 'Which is an example of open-source software?', ['Linux', 'Windows', 'macOS', 'MS Office'], 0,
                'Linux is distributed with its source code under an open licence.'),

            /* ---- Number Systems & Data Representation — 5 ---- */
            Q('computer', 'Number Systems & Data Representation', 'The binary equivalent of decimal 8 is:', ['1000', '100', '111', '1001'], 0,
                '8 = 2³, a single bit in the fourth position.'),
            Q('computer', 'Number Systems & Data Representation', 'The base of the binary number system is:', ['2', '8', '10', '16'], 0,
                'Binary uses only the digits 0 and 1.'),
            Q('computer', 'Number Systems & Data Representation', 'The decimal equivalent of binary 111 is:', ['7', '6', '8', '5'], 0,
                '4 + 2 + 1 = 7.'),
            Q('computer', 'Number Systems & Data Representation', 'The hexadecimal digit F equals which decimal value?', ['15', '16', '14', '10'], 0,
                'Hex runs 0–9 then A=10 through F=15.'),
            Q('computer', 'Number Systems & Data Representation', 'How many values can 3 bits represent?', ['8', '6', '3', '9'], 0,
                '2³ = 8.'),

            /* ---- Memory & I/O — 3 ---- */
            Q('computer', 'Memory & I/O Devices', 'Which is the fastest of these?', ['Cache', 'RAM', 'Hard disk', 'Optical disc'], 0,
                'Cache sits closest to the CPU and is the fastest of the four.'),
            Q('computer', 'Memory & I/O Devices', 'A keyboard is:', ['An input device', 'An output device', 'A storage device', 'A processing device'], 0,
                'It sends data into the computer.'),
            Q('computer', 'Memory & I/O Devices', 'Which storage medium uses a laser to read data?', ['CD-ROM', 'Hard disk', 'RAM', 'Flash memory'], 0,
                'Optical discs are read by a laser beam.'),

            /* ---- Binary Arithmetic — 3 ---- */
            Q('computer', 'Binary Arithmetic', 'Binary 101 + 010 equals:', ['111', '110', '100', '1000'], 0,
                '5 + 2 = 7, which is 111.'),
            Q('computer', 'Binary Arithmetic', 'Binary 100 − 001 equals:', ['011', '101', '010', '110'], 0,
                '4 − 1 = 3, which is 011.'),
            Q('computer', 'Binary Arithmetic', "The 1's complement of 0000 is:", ['1111', '0000', '1000', '0001'], 0,
                'Every bit is inverted.'),

            /* ---- Boolean Algebra — 3 ---- */
            Q('computer', 'Boolean Algebra & Truth Tables', 'A · 0 equals:', ['0', 'A', '1', "A′"], 0,
                'ANDing anything with 0 yields 0.'),
            Q('computer', 'Boolean Algebra & Truth Tables', 'A + 1 equals:', ['1', 'A', '0', "A′"], 0,
                'ORing anything with 1 yields 1.'),
            Q('computer', 'Boolean Algebra & Truth Tables', 'The NOT gate output for input 1 is:', ['0', '1', 'Undefined', 'Both'], 0,
                'A NOT gate inverts its input.'),

            /* ================= GENERAL ENGLISH (10) ================= */

            /* ---- Vocabulary — 3 ---- */
            Q('english', 'Vocabulary & Word Power', 'Choose the synonym of RAPID:', ['Swift', 'Slow', 'Steady', 'Heavy'], 0,
                'Rapid and swift both mean fast.'),
            Q('english', 'Vocabulary & Word Power', 'Choose the antonym of ANCIENT:', ['Modern', 'Old', 'Historic', 'Aged'], 0,
                'Modern is the opposite of ancient.'),
            Q('english', 'Vocabulary & Word Power', 'The word FEASIBLE most nearly means:', ['Possible', 'Impossible', 'Expensive', 'Difficult'], 0,
                'Feasible describes something that can practically be done.'),

            /* ---- Reading Comprehension — 3 ---- */
            Q('english', 'Reading Comprehension', 'Read the passage: "A good test suite is not one that catches every possible bug. It is one that fails loudly when something important breaks and stays quiet otherwise. A suite that cries wolf is soon ignored, and an ignored suite protects nothing." <br><br>According to the passage, a good test suite:', ['Fails loudly on important breakages and stays quiet otherwise', 'Catches every possible bug', 'Runs as fast as possible', 'Requires no maintenance'], 0,
                'The second sentence states this definition directly.'),
            Q('english', 'Reading Comprehension', 'From the same passage, "cries wolf" means the suite:', ['Raises false alarms', 'Detects real bugs', 'Runs too slowly', 'Is well maintained'], 0,
                'The idiom refers to repeated false warnings that erode trust.'),
            Q('english', 'Reading Comprehension', 'The passage implies that an ignored test suite is:', ['Useless', 'Efficient', 'Expensive', 'Comprehensive'], 0,
                'The final clause says it "protects nothing".'),

            /* ---- Grammar — 2 ---- */
            Q('english', 'Basic English Grammar', 'Fill in the blank: She ____ to college every day.', ['goes', 'go', 'going', 'gone'], 0,
                'A third-person singular subject in the simple present takes "goes".'),
            Q('english', 'Basic English Grammar', 'Choose the correct sentence:', ['There are many books on the shelf.', 'There is many books on the shelf.', 'There are many book on the shelf.', 'There be many books on the shelf.'], 0,
                'The plural subject "books" requires "are".'),

            /* ---- Usage — 2 ---- */
            Q('english', 'Sentence Correction & Technical Writing', 'Identify the error: "He returned back from the office."', ['back is redundant', 'returned should be return', 'from should be to', 'No error'], 0,
                '"Return" already contains the sense of coming back, so "back" is redundant.'),
            Q('english', 'Sentence Correction & Technical Writing', 'Choose the clearest sentence:', ['Press Enter to save the file.', 'The saving of the file is effected by pressing Enter.', 'Enter should be pressed for file saving.', 'For the purpose of saving, Enter is to be pressed.'], 0,
                'A direct imperative in the active voice is clearest for instructions.')
        ]
    });
})();
