/* ===========================================================
   NIMCET Prep 2027 — Chapter test: Number & Letter Series
   100 original pattern-based questions covering every topic
   the official syllabus lists for this unit.
   =========================================================== */
(function () {
    const App = window.NIMCET;
    const Q = (topic, q, a, c, why) => ({ section: 'reasoning', topic, q, a, c, why });

    App.registerChapterTest({
        section: 'reasoning',
        unit: 'series',
        durationMin: 90,
        blurb: 'Difference, product, square, cube, prime and alphabet patterns across 100 questions — the fastest-solved questions in the paper once the pattern library is in your head.',
        questions: [

            /* ---------- Missing term at the end (1-14) ---------- */

            Q('Number & Letter Series', 'Find the next term in the series: 3, 6, 11, 18, 27, ?',
                ['38', '36', '40', '35'], 0,
                'The differences run 3, 5, 7, 9 (odd numbers), so the next gap is 11 and 27 + 11 = 38.'),

            Q('Number & Letter Series', 'Find the next term in the series: 5, 11, 23, 47, 95, ?',
                ['191', '190', '189', '193'], 0,
                'Each term is (previous x 2) + 1: 5x2+1=11, 11x2+1=23, 23x2+1=47, 47x2+1=95, 95x2+1=191.'),

            Q('Number & Letter Series', 'Find the next term in the series: 2, 6, 12, 20, 30, ?',
                ['42', '40', '44', '36'], 0,
                'The terms are n(n+1): 1x2=2, 2x3=6, 3x4=12, 4x5=20, 5x6=30, so next is 6x7 = 42.'),

            Q('Number & Letter Series', 'Find the next term in the series: 7, 14, 28, 56, 112, ?',
                ['224', '226', '222', '228'], 0,
                'Every term is double the one before it: 7, 14, 28, 56, 112, so next is 112 x 2 = 224.'),

            Q('Number & Letter Series', 'Find the next term in the series: 120, 99, 80, 63, 48, ?',
                ['35', '34', '36', '33'], 0,
                'The terms are n<sup>2</sup> − 1 counting down: 11<sup>2</sup>−1=120, 10<sup>2</sup>−1=99, 9<sup>2</sup>−1=80, 8<sup>2</sup>−1=63, 7<sup>2</sup>−1=48, so next is 6<sup>2</sup>−1 = 35.'),

            Q('Number & Letter Series', 'Find the next term in the series: 6, 11, 21, 36, 56, ?',
                ['81', '80', '76', '86'], 0,
                'The differences are 5, 10, 15, 20 (multiples of 5), so the next gap is 25 and 56 + 25 = 81.'),

            Q('Number & Letter Series', 'Find the next term in the series: 8, 24, 12, 36, 18, ?',
                ['54', '52', '56', '48'], 0,
                'The operations alternate x3 and ÷2: 8x3=24, 24÷2=12, 12x3=36, 36÷2=18, so next is 18x3 = 54.'),

            Q('Number & Letter Series', 'Find the next term in the series: 1, 2, 6, 24, 120, ?',
                ['720', '600', '480', '840'], 0,
                'These are factorials — each term is the previous one multiplied by the next counting number: 1x2=2, 2x3=6, 6x4=24, 24x5=120, 120x6 = 720.'),

            Q('Number & Letter Series', 'Find the next term in the series: 3, 8, 15, 24, 35, ?',
                ['48', '46', '49', '47'], 0,
                'The terms are n<sup>2</sup> − 1 for n = 2, 3, 4, 5, 6: 4−1=3, 9−1=8, 16−1=15, 25−1=24, 36−1=35, so next is 49−1 = 48.'),

            Q('Number & Letter Series', 'Find the next term in the series: 1, 3, 7, 15, 31, ?',
                ['63', '62', '64', '61'], 0,
                'The terms are 2<sup>n</sup> − 1: 2−1=1, 4−1=3, 8−1=7, 16−1=15, 32−1=31, so next is 64−1 = 63.'),

            Q('Number & Letter Series', 'Find the next term in the series: 10, 21, 43, 87, 175, ?',
                ['351', '350', '349', '353'], 0,
                'Each term is (previous x 2) + 1: 10x2+1=21, 21x2+1=43, 43x2+1=87, 87x2+1=175, 175x2+1 = 351.'),

            Q('Number & Letter Series', 'Find the next term in the series: 64, 32, 48, 24, 36, ?',
                ['18', '20', '16', '24'], 0,
                'The operations alternate ÷2 and x1.5: 64÷2=32, 32x1.5=48, 48÷2=24, 24x1.5=36, so next is 36÷2 = 18.'),

            Q('Number & Letter Series', 'Find the next term in the series: 7, 9, 13, 21, 37, ?',
                ['69', '68', '70', '67'], 0,
                'The differences double each time: 2, 4, 8, 16, so the next gap is 32 and 37 + 32 = 69.'),

            Q('Number & Letter Series', 'Find the next term in the series: 4, 7, 13, 25, 49, ?',
                ['97', '96', '98', '95'], 0,
                'The differences double each time: 3, 6, 12, 24, so the next gap is 48 and 49 + 48 = 97.'),

            /* ---------- Missing term in the middle (15-18) ---------- */

            Q('Number & Letter Series', 'Find the missing term: 4, 9, ?, 25, 36, 49',
                ['16', '15', '18', '20'], 0,
                'These are the perfect squares 2<sup>2</sup>, 3<sup>2</sup>, 4<sup>2</sup>, 5<sup>2</sup>, 6<sup>2</sup>, 7<sup>2</sup>, so the missing term is 4<sup>2</sup> = 16.'),

            Q('Number & Letter Series', 'Find the missing term: 5, 8, 11, ?, 17, 20',
                ['14', '13', '15', '12'], 0,
                'The series increases by a constant 3 every step: 5, 8, 11, 14, 17, 20, so the missing term is 11 + 3 = 14.'),

            Q('Number & Letter Series', 'Find the missing term: 2, 6, 18, ?, 162, 486',
                ['54', '48', '60', '72'], 0,
                'Every term is 3 times the previous one: 2, 6, 18, 54, 162, 486, so the missing term is 18 x 3 = 54.'),

            Q('Number & Letter Series', 'Find the missing term: 3, 7, 15, ?, 63, 127',
                ['31', '30', '32', '29'], 0,
                'Each term is (previous x 2) + 1: 3x2+1=7, 7x2+1=15, 15x2+1=31, 31x2+1=63, 63x2+1=127.'),

            /* ---------- Wrong term in the series (19-26) ---------- */

            Q('Number & Letter Series', 'Which term in the series 2, 5, 10, 17, 26, 38, 50 is wrong?',
                ['38', '26', '17', '50'], 0,
                'The rule is n<sup>2</sup> + 1: 2, 5, 10, 17, 26, 37, 50. The sixth term should be 6<sup>2</sup>+1 = 37, so 38 is wrong.'),

            Q('Number & Letter Series', 'Which term in the series 1, 4, 9, 16, 24, 36, 49 is wrong?',
                ['24', '16', '36', '49'], 0,
                'The series is the perfect squares 1, 4, 9, 16, 25, 36, 49. The fifth term should be 5<sup>2</sup> = 25, so 24 is wrong.'),

            Q('Number & Letter Series', 'Which term in the series 6, 12, 24, 48, 98, 192 is wrong?',
                ['98', '24', '48', '192'], 0,
                'Each term should double: 6, 12, 24, 48, 96, 192. The fifth term should be 48 x 2 = 96, so 98 is wrong.'),

            Q('Number & Letter Series', 'Which term in the series 8, 27, 64, 125, 216, 344 is wrong?',
                ['344', '125', '216', '64'], 0,
                'These are the cubes 2<sup>3</sup>, 3<sup>3</sup>, 4<sup>3</sup>, 5<sup>3</sup>, 6<sup>3</sup>, 7<sup>3</sup>. The last term should be 7<sup>3</sup> = 343, so 344 is wrong.'),

            Q('Number & Letter Series', 'Which term in the series 2, 3, 5, 7, 11, 15, 17 is wrong?',
                ['15', '11', '7', '17'], 0,
                'The series lists consecutive primes 2, 3, 5, 7, 11, 13, 17. Since 15 = 3 x 5 is not prime, 15 is wrong (it should be 13).'),

            Q('Number & Letter Series', 'Which term in the series 4, 9, 19, 39, 79, 160, 319 is wrong?',
                ['160', '39', '79', '319'], 0,
                'The rule is (previous x 2) + 1: 4, 9, 19, 39, 79, 159, 319. The sixth term should be 79x2+1 = 159, so 160 is wrong.'),

            Q('Number & Letter Series', 'Which term in the series 1, 2, 3, 5, 8, 13, 22 is wrong?',
                ['22', '8', '13', '5'], 0,
                'Each term is the sum of the two before it: 1, 2, 3, 5, 8, 13, 21. The last term should be 8 + 13 = 21, so 22 is wrong.'),

            Q('Number & Letter Series', 'Which term in the series 10, 14, 22, 38, 70, 132, 262 is wrong?',
                ['132', '38', '70', '262'], 0,
                'The rule is (previous x 2) − 6: 10, 14, 22, 38, 70, 134, 262. The sixth term should be 70x2−6 = 134, so 132 is wrong.'),

            /* ---------- Difference-based patterns (27-34) ---------- */

            Q('Number & Letter Series', 'Find the next term in the series: 4, 5, 7, 10, 14, 19, ?',
                ['25', '24', '26', '23'], 0,
                'The differences are the counting numbers 1, 2, 3, 4, 5, so the next gap is 6 and 19 + 6 = 25.'),

            Q('Number & Letter Series', 'Find the next term in the series: 2, 4, 8, 14, 22, 32, ?',
                ['44', '42', '46', '40'], 0,
                'The differences are the even numbers 2, 4, 6, 8, 10, so the next gap is 12 and 32 + 12 = 44.'),

            Q('Number & Letter Series', 'Find the next term in the series: 3, 4, 7, 12, 19, 28, ?',
                ['39', '38', '40', '37'], 0,
                'The differences are the odd numbers 1, 3, 5, 7, 9, so the next gap is 11 and 28 + 11 = 39.'),

            Q('Number & Letter Series', 'Find the next term in the series: 12, 13, 16, 21, 28, 37, ?',
                ['48', '47', '49', '46'], 0,
                'The differences are 1, 3, 5, 7, 9 (odd numbers), so the next gap is 11 and 37 + 11 = 48.'),

            Q('Number & Letter Series', 'Find the next term in the series: 50, 47, 41, 32, 20, ?',
                ['5', '6', '4', '8'], 0,
                'The series falls by 3, 6, 9, 12 (multiples of 3), so the next drop is 15 and 20 − 15 = 5.'),

            Q('Number & Letter Series', 'Find the next term in the series: 1, 5, 14, 30, 55, ?',
                ['91', '90', '85', '86'], 0,
                'The second-order differences are perfect squares: the gaps are 4, 9, 16, 25, so the next gap is 36 and 55 + 36 = 91.'),

            Q('Number & Letter Series', 'Find the next term in the series: 6, 9, 15, 24, 36, 51, ?',
                ['69', '68', '70', '66'], 0,
                'The differences are 3, 6, 9, 12, 15 (multiples of 3), so the next gap is 18 and 51 + 18 = 69.'),

            Q('Number & Letter Series', 'Find the next term in the series: 100, 92, 84, 76, 68, ?',
                ['60', '62', '58', '64'], 0,
                'The series decreases by a constant 8 each step: 100, 92, 84, 76, 68, so next is 68 − 8 = 60.'),

            /* ---------- Product and ratio patterns (35-41) ---------- */

            Q('Number & Letter Series', 'Find the next term in the series: 3, 12, 48, 192, 768, ?',
                ['3072', '3027', '2304', '3840'], 0,
                'Each term is 4 times the previous one: 3, 12, 48, 192, 768, so next is 768 x 4 = 3072.'),

            Q('Number & Letter Series', 'Find the next term in the series: 1, 3, 12, 60, 360, ?',
                ['2520', '2160', '2880', '1800'], 0,
                'The multipliers increase by one each time: x3, x4, x5, x6, so next is 360 x 7 = 2520.'),

            Q('Number & Letter Series', 'Find the next term in the series: 5, 10, 30, 120, 600, ?',
                ['3600', '3000', '4200', '2400'], 0,
                'The multipliers increase by one each time: x2, x3, x4, x5, so next is 600 x 6 = 3600.'),

            Q('Number & Letter Series', 'Find the next term in the series: 4, 8, 24, 96, 480, ?',
                ['2880', '2400', '3360', '1920'], 0,
                'The multipliers increase by one each time: x2, x3, x4, x5, so next is 480 x 6 = 2880.'),

            Q('Number & Letter Series', 'Find the next term in the series: 1024, 512, 256, 128, 64, ?',
                ['32', '30', '48', '16'], 0,
                'Each term is half the previous one: 1024, 512, 256, 128, 64, so next is 64 ÷ 2 = 32.'),

            Q('Number & Letter Series', 'Find the next term in the series: 7, 21, 63, 189, 567, ?',
                ['1701', '1710', '1601', '1801'], 0,
                'Each term is 3 times the previous one: 7, 21, 63, 189, 567, so next is 567 x 3 = 1701.'),

            Q('Number & Letter Series', 'Find the next term in the series: 6561, 2187, 729, 243, 81, ?',
                ['27', '26', '24', '9'], 0,
                'Each term is one-third of the previous one (powers of 3 counting down), so next is 81 ÷ 3 = 27.'),

            /* ---------- Square-based patterns (42-49) ---------- */

            Q('Number & Letter Series', 'Find the next term in the series: 4, 9, 25, 49, 121, ?',
                ['169', '144', '196', '168'], 0,
                'These are squares of consecutive primes: 2<sup>2</sup>=4, 3<sup>2</sup>=9, 5<sup>2</sup>=25, 7<sup>2</sup>=49, 11<sup>2</sup>=121, so next is 13<sup>2</sup> = 169.'),

            Q('Number & Letter Series', 'Find the next term in the series: 1, 9, 25, 49, 81, ?',
                ['121', '100', '120', '144'], 0,
                'These are squares of the odd numbers 1, 3, 5, 7, 9, so the next term is 11<sup>2</sup> = 121.'),

            Q('Number & Letter Series', 'Find the next term in the series: 4, 16, 36, 64, 100, ?',
                ['144', '121', '140', '169'], 0,
                'These are squares of the even numbers 2, 4, 6, 8, 10, so the next term is 12<sup>2</sup> = 144.'),

            Q('Number & Letter Series', 'Find the next term in the series: 3, 12, 27, 48, 75, ?',
                ['108', '100', '96', '105'], 0,
                'The terms are 3n<sup>2</sup>: 3x1, 3x4, 3x9, 3x16, 3x25, so next is 3 x 36 = 108.'),

            Q('Number & Letter Series', 'Find the next term in the series: 100, 81, 64, 49, 36, ?',
                ['25', '24', '26', '16'], 0,
                'These are squares counting down: 10<sup>2</sup>, 9<sup>2</sup>, 8<sup>2</sup>, 7<sup>2</sup>, 6<sup>2</sup>, so the next term is 5<sup>2</sup> = 25.'),

            Q('Number & Letter Series', 'Find the next term in the series: 12, 20, 30, 42, 56, ?',
                ['72', '70', '64', '80'], 0,
                'The terms are n<sup>2</sup> + n = n(n+1): 3x4=12, 4x5=20, 5x6=30, 6x7=42, 7x8=56, so next is 8x9 = 72.'),

            Q('Number & Letter Series', 'Find the next term in the series: 5, 20, 45, 80, 125, ?',
                ['180', '150', '160', '175'], 0,
                'The terms are 5n<sup>2</sup>: 5x1, 5x4, 5x9, 5x16, 5x25, so next is 5 x 36 = 180.'),

            Q('Number & Letter Series', 'Find the next term in the series: 2, 8, 18, 32, 50, ?',
                ['72', '64', '68', '98'], 0,
                'The terms are 2n<sup>2</sup>: 2x1, 2x4, 2x9, 2x16, 2x25, so next is 2 x 36 = 72.'),

            /* ---------- Cube-based patterns (50-55) ---------- */

            Q('Number & Letter Series', 'Find the next term in the series: 1, 8, 27, 64, 125, ?',
                ['216', '196', '225', '243'], 0,
                'These are the perfect cubes 1<sup>3</sup>, 2<sup>3</sup>, 3<sup>3</sup>, 4<sup>3</sup>, 5<sup>3</sup>, so the next term is 6<sup>3</sup> = 216.'),

            Q('Number & Letter Series', 'Find the next term in the series: 2, 9, 28, 65, 126, ?',
                ['217', '215', '218', '216'], 0,
                'The terms are n<sup>3</sup> + 1: 1+1=2, 8+1=9, 27+1=28, 64+1=65, 125+1=126, so next is 216+1 = 217.'),

            Q('Number & Letter Series', 'Find the next term in the series: 0, 7, 26, 63, 124, ?',
                ['215', '216', '214', '217'], 0,
                'The terms are n<sup>3</sup> − 1: 1−1=0, 8−1=7, 27−1=26, 64−1=63, 125−1=124, so next is 216−1 = 215.'),

            Q('Number & Letter Series', 'Find the next term in the series: 2, 10, 30, 68, 130, ?',
                ['222', '220', '224', '216'], 0,
                'The terms are n<sup>3</sup> + n: 1+1=2, 8+2=10, 27+3=30, 64+4=68, 125+5=130, so next is 216+6 = 222.'),

            Q('Number & Letter Series', 'Find the next term in the series: 0, 6, 24, 60, 120, ?',
                ['210', '200', '216', '212'], 0,
                'The terms are n<sup>3</sup> − n: 1−1=0, 8−2=6, 27−3=24, 64−4=60, 125−5=120, so next is 216−6 = 210.'),

            Q('Number & Letter Series', 'Find the next term in the series: 1000, 729, 512, 343, 216, ?',
                ['125', '121', '144', '100'], 0,
                'These are cubes counting down: 10<sup>3</sup>, 9<sup>3</sup>, 8<sup>3</sup>, 7<sup>3</sup>, 6<sup>3</sup>, so the next term is 5<sup>3</sup> = 125.'),

            /* ---------- Prime number patterns (56-59) ---------- */

            Q('Number & Letter Series', 'Find the next term in the series: 2, 3, 5, 7, 11, ?',
                ['13', '12', '15', '9'], 0,
                'The series lists consecutive prime numbers, and the prime that follows 11 is 13.'),

            Q('Number & Letter Series', 'Find the next term in the series: 31, 37, 41, 43, 47, ?',
                ['53', '49', '51', '55'], 0,
                'These are consecutive primes; 49 = 7x7 and 51 = 3x17 are composite, so the next prime after 47 is 53.'),

            Q('Number & Letter Series', 'Find the next term in the series: 3, 4, 6, 8, 12, 14, ?',
                ['18', '16', '20', '15'], 0,
                'Each term is a prime plus 1: 2+1=3, 3+1=4, 5+1=6, 7+1=8, 11+1=12, 13+1=14, so next is 17+1 = 18.'),

            Q('Number & Letter Series', 'Find the next term in the series: 4, 6, 10, 14, 22, ?',
                ['26', '24', '28', '30'], 0,
                'Each term is twice a prime: 2x2=4, 2x3=6, 2x5=10, 2x7=14, 2x11=22, so next is 2x13 = 26.'),

            /* ---------- Fibonacci-style patterns (60-63) ---------- */

            Q('Number & Letter Series', 'Find the next term in the series: 1, 1, 2, 3, 5, 8, ?',
                ['13', '11', '12', '16'], 0,
                'This is the Fibonacci series — each term is the sum of the previous two: 5 + 8 = 13.'),

            Q('Number & Letter Series', 'Find the next term in the series: 2, 5, 7, 12, 19, 31, ?',
                ['50', '49', '51', '48'], 0,
                'Each term is the sum of the two before it: 2+5=7, 5+7=12, 7+12=19, 12+19=31, 19+31 = 50.'),

            Q('Number & Letter Series', 'Find the next term in the series: 3, 4, 7, 11, 18, 29, ?',
                ['47', '46', '48', '45'], 0,
                'Each term is the sum of the two before it: 3+4=7, 4+7=11, 7+11=18, 11+18=29, 18+29 = 47.'),

            Q('Number & Letter Series', 'Find the next term in the series: 1, 2, 4, 7, 12, 20, ?',
                ['33', '32', '34', '31'], 0,
                'Each term is the sum of the previous two plus 1: 1+2+1=4, 2+4+1=7, 4+7+1=12, 7+12+1=20, 12+20+1 = 33.'),

            /* ---------- Alternating / interleaved series (64-69) ---------- */

            Q('Number & Letter Series', 'Find the next term in the series: 2, 3, 5, 6, 8, 9, 11, ?',
                ['12', '13', '14', '10'], 0,
                'The steps alternate +1 and +2: 2+1=3, 3+2=5, 5+1=6, 6+2=8, 8+1=9, 9+2=11, so next is 11+1 = 12.'),

            Q('Number & Letter Series', 'Find the next term in the series: 1, 5, 2, 10, 3, 15, 4, ?',
                ['20', '5', '16', '25'], 0,
                'Two series are interleaved: the odd places give 1, 2, 3, 4 and the even places give 5, 10, 15, so the next term is 20.'),

            Q('Number & Letter Series', 'Find the next term in the series: 7, 2, 14, 4, 21, 6, 28, ?',
                ['8', '35', '10', '7'], 0,
                'Two series are interleaved: the odd places give 7, 14, 21, 28 (+7) and the even places give 2, 4, 6, so the next term is 8.'),

            Q('Number & Letter Series', 'Find the next term in the series: 3, 9, 6, 12, 9, 15, 12, ?',
                ['18', '9', '21', '15'], 0,
                'The steps alternate +6 and −3: 3+6=9, 9−3=6, 6+6=12, 12−3=9, 9+6=15, 15−3=12, so next is 12+6 = 18.'),

            Q('Number & Letter Series', 'Find the next term in the series: 5, 6, 10, 12, 20, 24, 40, ?',
                ['48', '45', '50', '80'], 0,
                'Two doubling series are interleaved: the odd places give 5, 10, 20, 40 and the even places give 6, 12, 24, so the next term is 48.'),

            Q('Number & Letter Series', 'Find the next term in the series: 2, 1, 4, 4, 6, 9, 8, ?',
                ['16', '10', '12', '25'], 0,
                'Two series are interleaved: the odd places give the even numbers 2, 4, 6, 8 and the even places give the squares 1, 4, 9, so the next term is 4<sup>2</sup> = 16.'),

            /* ---------- Alphabet and letter series (70-81) ---------- */

            Q('Number & Letter Series', 'Find the next letter in the series: A, C, E, G, I, ?',
                ['K', 'J', 'L', 'M'], 0,
                'A(1), C(3), E(5), G(7), I(9) — each step is +2, so the next is 9 + 2 = 11 = K.'),

            Q('Number & Letter Series', 'Find the next letter in the series: B, D, G, K, P, ?',
                ['V', 'U', 'W', 'T'], 0,
                'B(2), D(4), G(7), K(11), P(16) — the steps grow 2, 3, 4, 5, so the next is +6 = 22 = V.'),

            Q('Number & Letter Series', 'Find the next letter in the series: Z, X, V, T, R, ?',
                ['P', 'Q', 'O', 'N'], 0,
                'Z(26), X(24), V(22), T(20), R(18) — each step is −2, so the next is 18 − 2 = 16 = P.'),

            Q('Number & Letter Series', 'Find the next letter in the series: A, D, I, P, ?',
                ['Y', 'X', 'W', 'Z'], 0,
                'A(1), D(4), I(9), P(16) are the perfect squares 1<sup>2</sup>, 2<sup>2</sup>, 3<sup>2</sup>, 4<sup>2</sup>, so the next is 5<sup>2</sup> = 25 = Y.'),

            Q('Number & Letter Series', 'Find the next letter in the series: C, F, I, L, O, ?',
                ['R', 'Q', 'S', 'P'], 0,
                'C(3), F(6), I(9), L(12), O(15) — each step is +3, so the next is 15 + 3 = 18 = R.'),

            Q('Number & Letter Series', 'Find the next letter in the series: A, B, D, G, K, ?',
                ['P', 'O', 'N', 'Q'], 0,
                'A(1), B(2), D(4), G(7), K(11) — the steps grow 1, 2, 3, 4, so the next is +5 = 16 = P.'),

            Q('Number & Letter Series', 'Find the next letter in the series: Y, W, T, P, K, ?',
                ['E', 'D', 'F', 'G'], 0,
                'Y(25), W(23), T(20), P(16), K(11) — the drops grow 2, 3, 4, 5, so the next is −6 = 5 = E.'),

            Q('Number & Letter Series', 'Find the next letter in the series: B, E, J, Q, ?',
                ['Z', 'Y', 'X', 'W'], 0,
                'B(2), E(5), J(10), Q(17) follow n<sup>2</sup> + 1 for n = 1, 2, 3, 4, so the next is 5<sup>2</sup> + 1 = 26 = Z.'),

            Q('Number & Letter Series', 'Find the next letter in the series: Z, W, T, Q, N, ?',
                ['K', 'L', 'J', 'M'], 0,
                'Z(26), W(23), T(20), Q(17), N(14) — each step is −3, so the next is 14 − 3 = 11 = K.'),

            Q('Number & Letter Series', 'Find the next letter in the series: D, H, L, P, T, ?',
                ['X', 'W', 'Y', 'V'], 0,
                'D(4), H(8), L(12), P(16), T(20) — each step is +4, so the next is 20 + 4 = 24 = X.'),

            Q('Number & Letter Series', 'Find the next letter in the series: A, E, I, M, Q, ?',
                ['U', 'T', 'V', 'S'], 0,
                'A(1), E(5), I(9), M(13), Q(17) — each step is +4, so the next is 17 + 4 = 21 = U.'),

            Q('Number & Letter Series', 'Find the next letter in the series: F, H, K, O, T, ?',
                ['Z', 'Y', 'X', 'W'], 0,
                'F(6), H(8), K(11), O(15), T(20) — the steps grow 2, 3, 4, 5, so the next is +6 = 26 = Z.'),

            /* ---------- Alphanumeric series (82-86) ---------- */

            Q('Number & Letter Series', 'Find the next term in the series: A1, B4, C9, D16, E25, ?',
                ['F36', 'F35', 'G36', 'F30'], 0,
                'The letters advance one step — A, B, C, D, E, F — while the numbers are the squares 1, 4, 9, 16, 25, so the next number is 6<sup>2</sup> = 36, giving F36.'),

            Q('Number & Letter Series', 'Find the next term in the series: 2B, 4D, 6F, 8H, 10J, ?',
                ['12L', '12K', '10L', '14L'], 0,
                'The numbers rise by 2 (2, 4, 6, 8, 10, 12) and the letters match those positions: B(2), D(4), F(6), H(8), J(10), so the next is L(12) — 12L.'),

            Q('Number & Letter Series', 'Find the next term in the series: A2, D5, G8, J11, M14, ?',
                ['P17', 'O17', 'P16', 'Q17'], 0,
                'Letters move by 3: A(1), D(4), G(7), J(10), M(13), so next is P(16); the numbers also rise by 3 (2, 5, 8, 11, 14, 17), giving P17.'),

            Q('Number & Letter Series', 'Find the next term in the series: Z1, Y3, X5, W7, V9, ?',
                ['U11', 'U10', 'T11', 'U12'], 0,
                'Letters go backwards one step: Z(26), Y(25), X(24), W(23), V(22), so next is U(21); the numbers are the odd numbers 1, 3, 5, 7, 9, 11, giving U11.'),

            Q('Number & Letter Series', 'Find the next term in the series: C3, E5, G7, I9, K11, ?',
                ['M13', 'M12', 'L13', 'N13'], 0,
                'Each letter is paired with its own alphabet position and the positions rise by 2: C(3), E(5), G(7), I(9), K(11), so the next is M(13) — M13.'),

            /* ---------- Letter-pair series (87-91) ---------- */

            Q('Number & Letter Series', 'Find the next term in the series: AZ, BY, CX, DW, ?',
                ['EV', 'EU', 'FV', 'EW'], 0,
                'The first letters move forward A(1), B(2), C(3), D(4), E(5) while the second letters move backward Z(26), Y(25), X(24), W(23), V(22), giving EV.'),

            Q('Number & Letter Series', 'Find the next term in the series: AZ, CX, EV, GT, ?',
                ['IR', 'IS', 'HR', 'JR'], 0,
                'First letters step +2: A(1), C(3), E(5), G(7), I(9); second letters step −2: Z(26), X(24), V(22), T(20), R(18), giving IR.'),

            Q('Number & Letter Series', 'Find the next term in the series: AC, BD, CE, DF, ?',
                ['EG', 'EF', 'FG', 'DG'], 0,
                'Both letters move forward one step each time and the pair always has a gap of 2: A(1)C(3), B(2)D(4), C(3)E(5), D(4)F(6), so next is E(5)G(7) = EG.'),

            Q('Number & Letter Series', 'Find the next term in the series: AD, BE, CF, DG, ?',
                ['EH', 'EG', 'FH', 'DH'], 0,
                'Both letters move forward one step each time and the pair always has a gap of 3: A(1)D(4), B(2)E(5), C(3)F(6), D(4)G(7), so next is E(5)H(8) = EH.'),

            Q('Number & Letter Series', 'Find the next term in the series: ZY, XW, VU, TS, ?',
                ['RQ', 'SR', 'QP', 'RS'], 0,
                'Each pair is two consecutive letters written backwards and the pairs drop by 2: Z(26)Y(25), X(24)W(23), V(22)U(21), T(20)S(19), so next is R(18)Q(17) = RQ.'),

            /* ---------- Analogy-based series completion (92-94) ---------- */

            Q('Number & Letter Series', 'BDF : CEG :: MOQ : ?',
                ['NPR', 'NQS', 'LNP', 'NOP'], 0,
                'Each letter moves forward by 1: B(2)D(4)F(6) becomes C(3)E(5)G(7). So M(13)O(15)Q(17) becomes N(14)P(16)R(18) = NPR.'),

            Q('Number & Letter Series', '4 : 64 :: 5 : ?',
                ['125', '100', '25', '625'], 0,
                'The second number is the cube of the first: 4<sup>3</sup> = 64, so 5<sup>3</sup> = 125.'),

            Q('Number & Letter Series', 'ACE : 135 :: BDF : ?',
                ['246', '234', '245', '247'], 0,
                'The digits are the alphabet positions: A(1)C(3)E(5) gives 135, so B(2)D(4)F(6) gives 246.'),

            /* ---------- Odd one out (95-100) ---------- */

            Q('Number & Letter Series', 'Find the odd one out: 4, 9, 16, 25, 30, 36',
                ['30', '16', '25', '36'], 0,
                'Every other number is a perfect square (2<sup>2</sup>, 3<sup>2</sup>, 4<sup>2</sup>, 5<sup>2</sup>, 6<sup>2</sup>), but 30 is not a perfect square.'),

            Q('Number & Letter Series', 'Find the odd one out: 8, 27, 64, 100, 125',
                ['100', '27', '64', '125'], 0,
                'Every other number is a perfect cube (2<sup>3</sup>, 3<sup>3</sup>, 4<sup>3</sup>, 5<sup>3</sup>), but 100 = 10<sup>2</sup> is a square, not a cube.'),

            Q('Number & Letter Series', 'Find the odd one out: 2, 3, 5, 7, 9, 11',
                ['9', '5', '7', '11'], 0,
                'All the others are prime numbers, but 9 = 3 x 3 is composite.'),

            Q('Number & Letter Series', 'Find the odd one out: 12, 20, 30, 42, 55',
                ['55', '20', '42', '30'], 0,
                'The others are products of consecutive integers: 3x4=12, 4x5=20, 5x6=30, 6x7=42. The pattern needs 7x8 = 56, so 55 does not belong.'),

            Q('Number & Letter Series', 'Find the odd one out: BD, FH, JL, NP, RS',
                ['RS', 'FH', 'JL', 'NP'], 0,
                'In every other pair the two letters are 2 apart — B(2)D(4), F(6)H(8), J(10)L(12), N(14)P(16) — but R(18) and S(19) are only 1 apart.'),

            Q('Number & Letter Series', 'Find the odd one out: ACEG, BDFH, IKMO, PRTV, QSUX',
                ['QSUX', 'ACEG', 'IKMO', 'PRTV'], 0,
                'In every other group the letters step by 2 throughout — for example P(16), R(18), T(20), V(22). In QSUX the steps are Q(17), S(19), U(21), X(24), where the last step is 3.')
        ]
    });
})();
