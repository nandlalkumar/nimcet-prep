/* ===========================================================
   NIMCET Prep 2027 — Chapter test: Seating Arrangement & Puzzles
   100 original pattern-based questions covering every topic
   the official syllabus lists for this unit.
   =========================================================== */
(function () {
    const App = window.NIMCET;
    const Q = (topic, q, a, c, why) => ({ section: 'reasoning', topic, q, a, c, why });

    App.registerChapterTest({
        section: 'reasoning',
        unit: 'puzzles',
        durationMin: 100,
        blurb: 'Linear rows, circles, floors, scheduling and ranking across 100 questions — the highest-yield reasoning unit, usually set as 4–5 questions from a single puzzle.',
        questions: [

            /* ---------- Position and ranking arithmetic (1-22) ---------- */

            Q('Seating Arrangement & Puzzles', 'In a row of 40 students, Amit is 12th from the left. His position from the right is:',
                ['29th', '28th', '30th', '27th'], 0,
                '40 − 12 + 1 = 29.'),

            Q('Seating Arrangement & Puzzles', 'In a row of 45 students all facing north, Ravi is 18th from the right end. What is his position from the left end?',
                ['28th', '27th', '29th', '26th'], 0,
                'Position from left = 45 − 18 + 1 = 28th.'),

            Q('Seating Arrangement & Puzzles', 'In a class, Sunil ranks 9th from the top and 32nd from the bottom. How many students are there in the class?',
                ['40', '41', '39', '42'], 0,
                'Total = 9 + 32 − 1 = 40, because Sunil is counted in both ranks.'),

            Q('Seating Arrangement & Puzzles', 'In a row of students, A is 7th from the left end and B is 9th from the right end. When A and B interchange their places, A becomes 22nd from the left end. How many students are there in the row?',
                ['30', '28', '31', '29'], 0,
                'After the swap A occupies the seat that was B, so that seat is 22nd from the left and 9th from the right. Total = 22 + 9 − 1 = 30.'),

            Q('Seating Arrangement & Puzzles', 'In a row of 25 boys, Rohit shifted 4 places to the right of his original position and then became 12th from the left end. What was his original position from the right end?',
                ['18th', '17th', '19th', '14th'], 0,
                'Original position from the left = 12 − 4 = 8, so from the right = 25 − 8 + 1 = 18th.'),

            Q('Seating Arrangement & Puzzles', 'In a row of 30 persons, P is 10th from the left end and Q is 15th from the right end. How many persons sit between P and Q?',
                ['5', '6', '4', '7'], 0,
                'Q from the left = 30 − 15 + 1 = 16th. Persons between = 16 − 10 − 1 = 5.'),

            Q('Seating Arrangement & Puzzles', 'In a row of 21 girls, Meena is 6th from the left end and Reena is 7th from the right end. How many girls stand between them?',
                ['8', '7', '9', '6'], 0,
                'Reena from the left = 21 − 7 + 1 = 15th. Girls between = 15 − 6 − 1 = 8.'),

            Q('Seating Arrangement & Puzzles', 'In a class of 60 students, a boy ranks 17th from the top. What is his rank from the bottom?',
                ['44th', '43rd', '45th', '42nd'], 0,
                'Rank from bottom = 60 − 17 + 1 = 44th.'),

            Q('Seating Arrangement & Puzzles', 'Sita is 11th from the front and 15th from the back in a queue. How many people are standing in the queue?',
                ['25', '26', '24', '27'], 0,
                'Total = 11 + 15 − 1 = 25.'),

            Q('Seating Arrangement & Puzzles', 'In a row of children, Kiran is 15th from the left end and Naveen is 20th from the right end. They interchange their positions and Kiran now becomes 25th from the left end. How many children are in the row?',
                ['44', '45', '43', '46'], 0,
                'Kiran now occupies the seat that was Naveen, which is 25th from the left and 20th from the right. Total = 25 + 20 − 1 = 44.'),

            Q('Seating Arrangement & Puzzles', 'In a row of 35 students, which position from the left end is exactly the middle position of the row?',
                ['18th', '17th', '19th', '20th'], 0,
                'For an odd total n, the middle place is (n + 1)/2 = (35 + 1)/2 = 18th from either end.'),

            Q('Seating Arrangement & Puzzles', 'In a class of 39 students, Bina is 20th from the bottom and Anu is 7 ranks above Bina. What is the rank of Anu from the top?',
                ['13th', '14th', '12th', '15th'], 0,
                'Bina from the top = 39 − 20 + 1 = 20th. Anu is 7 ranks above, so 20 − 7 = 13th from the top.'),

            Q('Seating Arrangement & Puzzles', 'In a row of 20 students, the position of Vinod from the left end is 5 more than his position from the right end. What is his position from the left end?',
                ['13th', '12th', '14th', '15th'], 0,
                'Left + right = 20 + 1 = 21 and left − right = 5, so left = 13 and right = 8.'),

            Q('Seating Arrangement & Puzzles', 'In a row of boys, the 8th boy from the left end is the same as the 9th boy from the right end. How many boys are there in the row?',
                ['16', '17', '15', '18'], 0,
                'Total = 8 + 9 − 1 = 16.'),

            Q('Seating Arrangement & Puzzles', 'In a row of 50 people, one person stands 20th from the left end and another stands 20th from the right end. How many people stand between them?',
                ['10', '9', '11', '12'], 0,
                'The second person is 50 − 20 + 1 = 31st from the left. People between = 31 − 20 − 1 = 10.'),

            Q('Seating Arrangement & Puzzles', 'In a row of students, Ramesh is 17th from the left end and also 8th from the right end. How many students are there in the row?',
                ['24', '25', '23', '26'], 0,
                'Total = 17 + 8 − 1 = 24.'),

            Q('Seating Arrangement & Puzzles', 'In a row of 24 girls, Preeti is 10th from the left end. If she shifts 3 places to the left, what will be her new position from the right end?',
                ['18th', '17th', '19th', '16th'], 0,
                'New position from the left = 10 − 3 = 7, so from the right = 24 − 7 + 1 = 18th.'),

            Q('Seating Arrangement & Puzzles', 'Nita is 12th from the front in a queue of 32 persons. If 4 persons standing ahead of her leave the queue, what becomes her position from the front?',
                ['8th', '9th', '7th', '10th'], 0,
                'Only the people ahead of her matter: 12 − 4 = 8th from the front.'),

            Q('Seating Arrangement & Puzzles', 'In a column of students, Anil is 20th from the top and Sunil stands 5 places below Anil. If Sunil is 26th from the bottom, how many students are in the column?',
                ['50', '51', '49', '52'], 0,
                'Sunil is 20 + 5 = 25th from the top, so total = 25 + 26 − 1 = 50.'),

            Q('Seating Arrangement & Puzzles', 'In a row of 30 students, Sonu is 12th from the left end. If 3 new students join the row at the left end, what will be the new position of Sonu from the left end?',
                ['15th', '14th', '16th', '12th'], 0,
                'Three extra students ahead of him push him back by 3 places: 12 + 3 = 15th.'),

            Q('Seating Arrangement & Puzzles', 'In an examination, Rekha ranked 16th from the top and 29th from the bottom among the students who passed. If 6 students failed, how many students appeared in the examination?',
                ['50', '51', '44', '45'], 0,
                'Students who passed = 16 + 29 − 1 = 44. Total appeared = 44 + 6 = 50.'),

            Q('Seating Arrangement & Puzzles', 'In a row of 40 children, R is 11th from the left end and T is 31st from the right end. How many children sit between R and T?',
                ['0', '1', '2', '3'], 0,
                'T from the left = 40 − 31 + 1 = 10th. R is 11th, so R and T are next to each other and nobody sits between them.'),

            /* ---------- Single row linear arrangement (23-38) ---------- */

            Q('Seating Arrangement & Puzzles', 'Five boys P, Q, R, S and T sit in a row facing north.<br>Q sits at the extreme right end. P sits second to the left of Q. R sits at the extreme left end. S is not an immediate neighbour of R.<br>Who sits between R and P?',
                ['T', 'S', 'Q', 'None of these'], 0,
                'Q is 5th and P is 3rd, R is 1st. S cannot be 2nd, so S is 4th and T is 2nd, i.e. between R and P.'),

            Q('Seating Arrangement & Puzzles', 'Six friends A, B, C, D, E and F sit in a row facing north.<br>A sits at the extreme left end. B sits third to the right of A. D sits immediately to the left of B. E sits at the extreme right end. C sits immediately to the right of A.<br>Who sits second from the right end?',
                ['F', 'D', 'B', 'C'], 0,
                'Left to right: A, C, D, B, F, E. So F is second from the right end.'),

            Q('Seating Arrangement & Puzzles', 'Seven persons P, Q, R, S, T, U and V sit in a row facing north.<br>S sits exactly in the middle. P sits at the extreme left end and V at the extreme right end. Q sits second to the right of P. T sits immediately to the right of S. R sits immediately to the left of Q.<br>Who sits between T and V?',
                ['U', 'R', 'Q', 'S'], 0,
                'Left to right: P, R, Q, S, T, U, V. U sits between T and V.'),

            Q('Seating Arrangement & Puzzles', 'Six students A, B, C, D, E and F sit in a row facing south, arranged from west to east.<br>C sits at the west end and F at the east end. A sits third to the east of C. B sits immediately to the west of A. D sits immediately to the east of C.<br>Who sits at the extreme left end of the row?',
                ['F', 'C', 'E', 'A'], 0,
                'West to east: C, D, B, A, E, F. Facing south the left hand points east, so the extreme left end is the east end, where F sits.'),

            Q('Seating Arrangement & Puzzles', 'Eight friends A, B, C, D, E, F, G and H sit in a row facing north. A sits fourth from the left end and B sits third from the right end. How many persons sit between A and B?',
                ['1', '2', '0', '3'], 0,
                'A is at seat 4 and B is at seat 8 − 3 + 1 = 6, so exactly one person sits between them.'),

            Q('Seating Arrangement & Puzzles', 'Six friends L, M, N, O, P and Q sit in a row facing north.<br>M sits at the extreme left end and Q at the extreme right end. N sits second to the right of M. O sits immediately to the left of N. P sits immediately to the left of Q.<br>Who sits exactly between N and P?',
                ['L', 'O', 'M', 'Q'], 0,
                'Left to right: M, O, N, L, P, Q. L sits between N and P.'),

            Q('Seating Arrangement & Puzzles', 'Five friends A, B, C, D and E sit in a row facing north.<br>C sits at the extreme left end and D at the extreme right end. E sits immediately to the right of C. B sits immediately to the right of A.<br>Who sits second to the left of B?',
                ['E', 'A', 'C', 'D'], 0,
                'Left to right: C, E, A, B, D. Two places to the left of B is E.'),

            Q('Seating Arrangement & Puzzles', 'Four friends W, X, Y and Z sit in a row of four seats facing north. Y sits at the extreme right end and W sits somewhere to the left of X.<br>Who sits at the extreme left end?',
                ['Cannot be determined', 'W', 'X', 'Z'], 0,
                'With Y fixed at seat 4, the orders W X Z, W Z X and Z W X are all possible, so the leftmost person may be W or Z.'),

            Q('Seating Arrangement & Puzzles', 'Seven friends A, B, C, D, E, F and G sit in a row facing north.<br>D sits exactly in the middle. A sits third to the left of D. G sits second to the right of D. B sits at the extreme right end.<br>Who sits at the extreme left end?',
                ['A', 'C', 'E', 'F'], 0,
                'D is at seat 4, so A is at seat 1, which is the extreme left end.'),

            Q('Seating Arrangement & Puzzles', 'Six persons P, Q, R, S, T and U sit in a row facing north.<br>P sits at the extreme left end and U at the extreme right end. Exactly two persons sit between P and R. T sits immediately to the right of R. S sits immediately to the right of P.<br>How many persons sit between Q and T?',
                ['1', '2', '0', '3'], 0,
                'Left to right: P, S, Q, R, T, U. Only R sits between Q and T.'),

            Q('Seating Arrangement & Puzzles', 'Six friends A, B, C, D, E and F sit in a row facing north.<br>E sits at the extreme right end and D at the extreme left end. C sits third to the left of E. A sits immediately to the left of C. F sits immediately to the right of C.<br>Who are the immediate neighbours of C?',
                ['A and F', 'D and F', 'A and B', 'B and F'], 0,
                'Left to right: D, A, C, F, B, E. The neighbours of C are A and F.'),

            Q('Seating Arrangement & Puzzles', 'Five friends P, Q, R, S and T sit in a row facing south, arranged from west to east.<br>Q sits at the western end and T at the eastern end. R sits immediately to the west of T. P sits second to the east of Q.<br>Who sits at the extreme right end of the row?',
                ['Q', 'T', 'S', 'R'], 0,
                'West to east: Q, S, P, R, T. Facing south the right hand points west, so the extreme right end is the west end, where Q sits.'),

            Q('Seating Arrangement & Puzzles', 'Six friends A, B, C, D, E and F sit in a row facing north.<br>A sits at the extreme left end. B sits second from the left end. F sits second from the right end. C sits immediately to the right of B.<br>Who sits third from the left end?',
                ['C', 'D', 'E', 'F'], 0,
                'B is at seat 2 and C is immediately to his right, so C occupies seat 3.'),

            Q('Seating Arrangement & Puzzles', 'Seven friends A, B, C, D, E, F and G sit in a row facing north.<br>C sits at the extreme left end and B at the extreme right end. Exactly one person sits between C and D. G sits immediately to the right of D. Exactly one person sits between F and B. E sits immediately to the right of C.<br>Who sits between F and B?',
                ['A', 'G', 'D', 'E'], 0,
                'Left to right: C, E, D, G, F, A, B. A sits between F and B.'),

            Q('Seating Arrangement & Puzzles', 'Six friends M, N, O, P, Q and R sit in a row facing north.<br>O sits at the extreme right end and M at the extreme left end. P sits fourth to the left of O. N sits immediately to the right of P. Q sits immediately to the left of O.<br>Who sits second to the right of N?',
                ['Q', 'R', 'O', 'P'], 0,
                'Left to right: M, P, N, R, Q, O. Two seats to the right of N is Q.'),

            Q('Seating Arrangement & Puzzles', 'Eight friends A, B, C, D, E, F, G and H sit in a row facing north.<br>A sits at the extreme left end and H at the extreme right end. D sits third to the right of A. C sits immediately to the right of A. E sits immediately to the left of D. B sits immediately to the right of D. F sits immediately to the left of H.<br>Who sits between B and F?',
                ['G', 'E', 'C', 'D'], 0,
                'Left to right: A, C, E, D, B, G, F, H. G sits between B and F.'),

            /* ---------- Double row linear arrangement (39-46) ---------- */

            Q('Seating Arrangement & Puzzles', 'A, B, C and D sit in row 1 facing south while P, Q, R and S sit in row 2 facing north, so that each person of row 1 faces exactly one person of row 2. Both rows are numbered from west to east.<br>A sits at the western end of row 1 and C sits immediately to the east of A. Q faces A. S sits at the eastern end of row 2 and R sits immediately to the west of S.<br>Who faces C?',
                ['P', 'R', 'S', 'Q'], 0,
                'Row 2 west to east is Q, P, R, S. C is second from the west in row 1, so the person opposite him is P.'),

            Q('Seating Arrangement & Puzzles', 'L, M and N sit in row 1 facing south while X, Y and Z sit in row 2 facing north, each person of row 1 facing exactly one person of row 2. Both rows are numbered from west to east.<br>M sits in the middle of row 1 and X faces M. Z sits at the western end of row 2. L sits to the west of M.<br>Who faces N?',
                ['Y', 'Z', 'X', 'Cannot be determined'], 0,
                'Row 1 west to east is L, M, N and row 2 is Z, X, Y. N is at the east end, so Y faces him.'),

            Q('Seating Arrangement & Puzzles', 'A, B, C and D sit in row 1 facing south while P, Q, R and S sit in row 2 facing north, each person of row 1 facing exactly one person of row 2. Both rows are numbered from west to east.<br>B sits at the eastern end of row 1. R sits second from the western end of row 2 and A faces R. C sits to the west of A. P sits at the western end of row 2. Q sits immediately to the east of R.<br>Who faces D?',
                ['Q', 'S', 'P', 'R'], 0,
                'Row 1 is C, A, D, B and row 2 is P, R, Q, S from west to east. D is third from the west, so Q faces him.'),

            Q('Seating Arrangement & Puzzles', 'P, Q and R sit in row 1 facing south while X, Y and Z sit in row 2 facing north, each person of row 1 facing exactly one person of row 2. Both rows are numbered from west to east.<br>P sits at the western end of row 1 and Y faces P. Z sits at the eastern end of row 2. Q does not face X.<br>Who faces X?',
                ['R', 'Q', 'P', 'Cannot be determined'], 0,
                'Row 2 is Y, X, Z from west to east, so X is in the middle. Q does not face X, so Q is at the east end and R sits in the middle facing X.'),

            Q('Seating Arrangement & Puzzles', 'A, B, C and D sit in row 1 facing south while W, X, Y and Z sit in row 2 facing north, each person of row 1 facing exactly one person of row 2. Both rows are numbered from west to east.<br>D sits at the western end of row 1 and C sits immediately to the east of D. W faces C. Z sits at the eastern end of row 2 and A sits at the eastern end of row 1. X sits to the west of W.<br>Who faces B?',
                ['Y', 'X', 'W', 'Z'], 0,
                'Row 1 is D, C, B, A and row 2 is X, W, Y, Z from west to east, so Y faces B.'),

            Q('Seating Arrangement & Puzzles', 'E, F, G and H sit in row 1 facing south while J, K, L and M sit in row 2 facing north, each person of row 1 facing exactly one person of row 2. Both rows are numbered from west to east.<br>H sits at the eastern end of row 1 and G sits third from the eastern end of row 1. J sits at the western end of row 2 and K sits immediately to the east of J. L faces H. E sits to the west of G.<br>Who sits at the western end of row 1?',
                ['E', 'F', 'G', 'J'], 0,
                'Row 1 is E, G, F, H and row 2 is J, K, M, L from west to east, so E sits at the western end of row 1.'),

            Q('Seating Arrangement & Puzzles', 'A, B and C sit in row 1 facing south while P, Q and R sit in row 2 facing north, each person of row 1 facing exactly one person of row 2. Both rows are numbered from west to east.<br>A sits at the western end of row 1 and B faces Q.<br>Who faces C?',
                ['Cannot be determined', 'P', 'R', 'Q'], 0,
                'B may sit in the middle or at the east end, and P and R may be placed in either of the two remaining seats of row 2, so the person facing C is not fixed.'),

            Q('Seating Arrangement & Puzzles', 'P, Q, R and S sit in row 1 facing south while A, B, C and D sit in row 2 facing north, each person of row 1 facing exactly one person of row 2. Both rows are numbered from west to east.<br>P sits at the western end of row 1 and Q sits second from the western end of row 1. A sits at the eastern end of row 2 and S faces A. C sits immediately to the west of A. D faces Q.<br>Who faces P?',
                ['B', 'C', 'D', 'A'], 0,
                'Row 1 is P, Q, R, S and row 2 is B, D, C, A from west to east, so B faces P.'),

            /* ---------- Circular arrangement (47-62) ---------- */

            Q('Seating Arrangement & Puzzles', 'Six friends A, B, C, D, E and F sit around a circular table facing the centre.<br>B sits to the immediate left of A. D sits second to the left of B. F sits to the immediate right of A. E sits between D and F.<br>Who sits third to the right of C?',
                ['F', 'D', 'B', 'E'], 0,
                'Facing the centre, the left side is the clockwise side. Clockwise the order is A, B, C, D, E, F, and third to the right of C (three steps anticlockwise) is F.'),

            Q('Seating Arrangement & Puzzles', 'Eight persons P, Q, R, S, T, U, V and W sit around a circular table facing the centre.<br>Q sits to the immediate left of P and S sits third to the left of P. T sits to the immediate left of S. W sits to the immediate right of P. R sits between Q and S. U sits exactly opposite Q.<br>Who sits second to the right of T?',
                ['R', 'Q', 'U', 'V'], 0,
                'Clockwise the order is P, Q, R, S, T, U, V, W. Two steps to the right of T (anticlockwise) gives S and then R.'),

            Q('Seating Arrangement & Puzzles', 'Six friends A, B, C, D, E and F sit around a circular table facing outward.<br>B sits to the immediate right of A. D sits exactly opposite A. F sits to the immediate left of A. E sits between D and F.<br>Who sits second to the left of C?',
                ['A', 'D', 'B', 'F'], 0,
                'Facing outward, the right side is the clockwise side. Clockwise the order is A, B, C, D, E, F, and two steps to the left of C (anticlockwise) gives B and then A.'),

            Q('Seating Arrangement & Puzzles', 'Five persons A, B, C, D and E sit around a circular table facing the centre.<br>B sits to the immediate left of A. E sits to the immediate right of A. D sits to the immediate right of E.<br>Who sits second to the left of A?',
                ['C', 'D', 'B', 'E'], 0,
                'Clockwise the order is A, B, C, D, E. Two steps to the left of A (clockwise) is C.'),

            Q('Seating Arrangement & Puzzles', 'Eight friends sit around a circular table facing the centre at equal distances. A sits third to the left of B. How many persons sit between B and A when counted clockwise starting from B?',
                ['2', '3', '4', '1'], 0,
                'Facing the centre, the left side is the clockwise side, so A is the third seat clockwise from B and two people lie in between.'),

            Q('Seating Arrangement & Puzzles', 'Ten persons sit around a circular table facing the centre. If P sits fourth to the right of Q, then Q sits at which position to the right of P?',
                ['6th', '4th', '5th', '7th'], 0,
                'Counting to the right always moves in the same direction, so the two gaps add up to 10: Q is the 10 − 4 = 6th to the right of P.'),

            Q('Seating Arrangement & Puzzles', 'Eight persons sit around a circular table facing the centre at equal distances. If R sits fourth to the right of S, which of the following is definitely true?',
                ['R sits exactly opposite S', 'R is an immediate neighbour of S', 'R sits third to the left of S', 'S sits fifth to the left of R'], 0,
                'In a circle of eight, the fourth seat in either direction is the diametrically opposite seat.'),

            Q('Seating Arrangement & Puzzles', 'Six persons P, Q, R, S, T and U sit around a circular table facing the centre.<br>Q sits to the immediate left of P. S sits exactly opposite P. U sits to the immediate right of P. T sits between S and U.<br>Who sits exactly opposite R?',
                ['U', 'T', 'Q', 'S'], 0,
                'Clockwise the order is P, Q, R, S, T, U. R and U are three seats apart, so they are opposite each other.'),

            Q('Seating Arrangement & Puzzles', 'Seven friends A, B, C, D, E, F and G sit around a circular table facing the centre.<br>B sits to the immediate left of A and D sits third to the left of A. E sits to the immediate left of D. G sits to the immediate right of A. C sits between B and D.<br>Who sits fourth to the right of C?',
                ['F', 'G', 'E', 'A'], 0,
                'Clockwise the order is A, B, C, D, E, F, G. Four steps to the right of C (anticlockwise) gives B, A, G and then F.'),

            Q('Seating Arrangement & Puzzles', 'Six persons A, B, C, D, E and F sit around a circular table facing the centre.<br>A sits exactly opposite D. B sits to the immediate left of A. C sits to the immediate right of A.<br>Who sits exactly opposite B?',
                ['Cannot be determined', 'E', 'F', 'C'], 0,
                'The seat opposite B is one of the two seats left for E and F, and no clue fixes which of them takes it.'),

            Q('Seating Arrangement & Puzzles', 'Six persons M, N, O, P, Q and R sit around a circular table facing outward.<br>N sits to the immediate right of M. P sits exactly opposite M. R sits to the immediate left of M. Q sits between P and R.<br>Who sits third to the right of N?',
                ['Q', 'R', 'P', 'O'], 0,
                'Facing outward, the right side is the clockwise side. Clockwise the order is M, N, O, P, Q, R, so three steps clockwise from N gives O, P and then Q.'),

            Q('Seating Arrangement & Puzzles', 'Twenty persons stand evenly spaced around a circle and are numbered 1 to 20 in order. Which number stands exactly opposite number 7?',
                ['17', '13', '14', '18'], 0,
                'The opposite seat is half the circle away: 7 + 10 = 17.'),

            Q('Seating Arrangement & Puzzles', 'Eight persons sit around a circular table facing the centre. A sits second to the left of B and C sits second to the right of B. How many persons sit between A and C when counted clockwise starting from A?',
                ['3', '2', '4', '5'], 0,
                'Taking B as the reference, A is two seats clockwise and C is two seats anticlockwise from B, so going clockwise from A to C passes three seats.'),

            Q('Seating Arrangement & Puzzles', 'Eight persons sit around a circular table with alternate persons facing the centre and facing outward. A faces the centre. Which of the following is definitely true?',
                ['The person sitting exactly opposite A also faces the centre', 'The person sitting exactly opposite A faces outward', 'Both immediate neighbours of A face the centre', 'Exactly one immediate neighbour of A faces outward'], 0,
                'The opposite seat is four places away and four is even, so it has the same facing direction as A, while both neighbours face outward.'),

            Q('Seating Arrangement & Puzzles', 'Six persons sit around a circular table facing outward. If A sits second to the left of B, then A sits at which position to the right of B?',
                ['4th', '2nd', '3rd', '5th'], 0,
                'The two counts around a circle of six must add to 6, so A is the 6 − 2 = 4th to the right of B.'),

            Q('Seating Arrangement & Puzzles', 'Six friends A, B, C, D, E and F sit around a circular table facing the centre.<br>C sits second to the left of A. E sits exactly opposite B. F sits to the immediate right of A. D sits between C and E.<br>Which two persons are the immediate neighbours of D?',
                ['C and E', 'B and E', 'C and F', 'A and E'], 0,
                'Clockwise the order is A, B, C, D, E, F, so the neighbours of D are C and E.'),

            /* ---------- Rectangular and square table (63-66) ---------- */

            Q('Seating Arrangement & Puzzles', 'Four friends P, Q, R and S sit around a square table, one on each side, all facing the centre. Q sits to the immediate left of P and R sits exactly opposite P.<br>Who sits to the immediate right of P?',
                ['S', 'Q', 'R', 'Cannot be determined'], 0,
                'Facing the centre, the order P, Q, R, S runs clockwise, so the person on the anticlockwise side of P, that is S, is to his immediate right.'),

            Q('Seating Arrangement & Puzzles', 'Eight persons A, B, C, D, E, F, G and H sit around a rectangular table facing the centre, two on each side.<br>B sits to the immediate left of A. E sits exactly opposite A. H sits to the immediate right of A. D sits to the immediate right of E. G sits to the immediate right of H. C sits between B and D.<br>Who sits third to the left of F?',
                ['A', 'B', 'H', 'E'], 0,
                'Clockwise the order is A, B, C, D, E, F, G, H, so three steps clockwise from F gives G, H and then A.'),

            Q('Seating Arrangement & Puzzles', 'Eight persons sit around a square table: four sit at the four corners facing the centre and four sit at the middle of the four sides facing outward. Which of the following is definitely true?',
                ['Both immediate neighbours of a corner person face outward', 'Both immediate neighbours of a corner person face the centre', 'A corner person and the person opposite him face in opposite directions', 'All four corner persons face outward'], 0,
                'The seats alternate corner, middle, corner, middle, so the two neighbours of any corner person are middle-of-side persons, who all face outward.'),

            Q('Seating Arrangement & Puzzles', 'Four friends W, X, Y and Z sit around a square table, one on each side. W and Y face the centre while X and Z face outward. X sits to the immediate right of W and Y sits exactly opposite W.<br>Who sits to the immediate right of X?',
                ['W', 'Y', 'Z', 'Cannot be determined'], 0,
                'W faces the centre, so his right is the anticlockwise side and X sits there; X faces outward, so his right is the clockwise side, which brings us back to W.'),

            /* ---------- Floor based puzzles (67-78) ---------- */

            Q('Seating Arrangement & Puzzles', 'Five persons A, B, C, D and E live on five different floors of a building numbered 1 (lowest) to 5 (topmost).<br>A lives on the topmost floor. C lives immediately below A. B lives on the lowest floor. D lives immediately above B.<br>Who lives on the third floor?',
                ['E', 'D', 'C', 'B'], 0,
                'A is on 5, C on 4, B on 1 and D on 2, so only floor 3 is left for E.'),

            Q('Seating Arrangement & Puzzles', 'Six persons P, Q, R, S, T and U live on six different floors of a building numbered 1 (lowest) to 6 (topmost).<br>P lives on the fourth floor and Q lives immediately above P. R lives on the lowest floor and T lives immediately above R. S lives on the topmost floor.<br>How many persons live between U and Q?',
                ['1', '2', '0', '3'], 0,
                'The order from floor 1 upward is R, T, U, P, Q, S. U is on 3 and Q is on 5, so only P lives between them.'),

            Q('Seating Arrangement & Puzzles', 'Seven persons A, B, C, D, E, F and G live on seven different floors numbered 1 (lowest) to 7 (topmost).<br>A lives on the topmost floor and B lives immediately below A. Exactly three persons live between B and C. D lives on the lowest floor. E lives immediately above C and F lives immediately above E.<br>Who lives on the fifth floor?',
                ['G', 'F', 'E', 'B'], 0,
                'B is on 6, so C is on 2, E on 3, F on 4 and D on 1, leaving floor 5 for G.'),

            Q('Seating Arrangement & Puzzles', 'Five persons A, B, C, D and E live on five different floors numbered 1 (lowest) to 5 (topmost). A lives on a floor above B and C lives on the third floor.<br>Who lives on the lowest floor?',
                ['Cannot be determined', 'B', 'D', 'E'], 0,
                'Only C is fixed; the lowest floor could be taken by B, D or E, so the answer is not determinate.'),

            Q('Seating Arrangement & Puzzles', 'Five friends P, Q, R, S and T live on five different floors numbered 1 (lowest) to 5 (topmost).<br>S lives on the topmost floor and T lives on the lowest floor. R lives immediately above P and Q lives immediately below P.<br>Who lives on the fourth floor?',
                ['R', 'P', 'Q', 'S'], 0,
                'T is on 1 and S on 5, so the block Q, P, R must fill floors 2, 3 and 4 in that order, putting R on the fourth floor.'),

            Q('Seating Arrangement & Puzzles', 'Six persons A, B, C, D, E and F live on six different floors numbered 1 (lowest) to 6 (topmost).<br>F lives on the topmost floor and C lives on the lowest floor. D lives immediately above C. Exactly one person lives between A and B, and A lives above B.<br>Who lives on the fourth floor?',
                ['E', 'A', 'B', 'D'], 0,
                'C is on 1, D on 2 and F on 6, so B must be on 3 and A on 5, leaving floor 4 for E.'),

            Q('Seating Arrangement & Puzzles', 'Five persons V, W, X, Y and Z live on five different floors numbered 1 (lowest) to 5 (topmost).<br>Y lives on the first floor and Z lives on the second floor. W lives immediately above V and X lives immediately above W.<br>Who lives on the topmost floor?',
                ['X', 'W', 'V', 'Z'], 0,
                'Floors 1 and 2 are taken, so V, W and X occupy floors 3, 4 and 5 in that order and X is on top.'),

            Q('Seating Arrangement & Puzzles', 'Seven persons A, B, C, D, E, F and G live on seven different floors numbered 1 (lowest) to 7 (topmost).<br>G lives on the topmost floor and A lives immediately below G. E lives on the third floor and B lives on the lowest floor. C lives immediately above E and D lives immediately above C.<br>How many persons live between F and D?',
                ['2', '1', '3', '0'], 0,
                'The order from floor 1 upward is B, F, E, C, D, A, G. F is on 2 and D is on 5, so E and C live between them.'),

            Q('Seating Arrangement & Puzzles', 'Four persons W, X, Y and Z live on four different floors numbered 1 (lowest) to 4 (topmost).<br>W lives neither on the lowest nor on the topmost floor. X lives on a floor above W. Y lives on the first floor and Z lives immediately below W.<br>Who lives on the topmost floor?',
                ['X', 'W', 'Z', 'Y'], 0,
                'W must be on 2 or 3; if W were on 2 then Z would need floor 1, which is taken by Y, so W is on 3, Z on 2 and X on 4.'),

            Q('Seating Arrangement & Puzzles', 'Six persons R, S, T, U, V and W live on six different floors numbered 1 (lowest) to 6 (topmost).<br>R lives on the lowest floor and U lives on the topmost floor. W lives on the fourth floor. T lives on an even-numbered floor and S lives immediately above T.<br>Who lives immediately below U?',
                ['V', 'S', 'T', 'W'], 0,
                'Floors 4 and 6 are taken, so T must be on 2 and S on 3, leaving floor 5 for V, directly below U on floor 6.'),

            Q('Seating Arrangement & Puzzles', 'Five persons A, B, C, D and E live on five different floors numbered 1 (lowest) to 5 (topmost).<br>A lives on the second floor and B lives immediately above A. C lives on the topmost floor and D lives on the lowest floor.<br>How many persons live above B?',
                ['2', '1', '3', '0'], 0,
                'The order from floor 1 upward is D, A, B, E, C, so E and C live above B.'),

            Q('Seating Arrangement & Puzzles', 'Seven persons A, B, C, D, E, F and G live on seven different floors numbered 1 (lowest) to 7 (topmost).<br>C lives on the topmost floor and exactly three persons live between C and D. E lives immediately below D and B lives immediately above D. F lives on the sixth floor and G lives on the fifth floor.<br>Who lives on the lowest floor?',
                ['A', 'E', 'B', 'D'], 0,
                'Three persons between C (floor 7) and D puts D on floor 3, so E is on 2 and B on 4, leaving floor 1 for A.'),

            /* ---------- Scheduling puzzles (79-86) ---------- */

            Q('Seating Arrangement & Puzzles', 'A meeting is scheduled on one of the days from Monday to Friday. It is neither on Monday nor on Friday. It is not on Thursday. It is not on the day immediately after Tuesday. On which day is the meeting scheduled?',
                ['Tuesday', 'Wednesday', 'Thursday', 'Monday'], 0,
                'Monday, Friday and Thursday are ruled out, and the day immediately after Tuesday is Wednesday, so only Tuesday remains.'),

            Q('Seating Arrangement & Puzzles', 'If the day before yesterday was Thursday, what will be the day after tomorrow?',
                ['Monday', 'Sunday', 'Tuesday', 'Saturday'], 0,
                'Day before yesterday was Thursday, so today is Saturday and the day after tomorrow is Monday.'),

            Q('Seating Arrangement & Puzzles', 'The birthday of Ravi falls on Wednesday, 20 May. On which day of the week will 5 June of the same year fall?',
                ['Friday', 'Thursday', 'Saturday', 'Wednesday'], 0,
                'May has 31 days, so 27 May and 3 June are also Wednesdays; 5 June is therefore a Friday.'),

            Q('Seating Arrangement & Puzzles', 'Five persons A, B, C, D and E visit a shop on five different days from Monday to Friday.<br>A visits on Monday and D visits on Friday. B visits immediately after C, and E visits immediately before C.<br>Who visits the shop on Thursday?',
                ['B', 'C', 'E', 'D'], 0,
                'E, C and B must occupy Tuesday, Wednesday and Thursday in that order, so B visits on Thursday.'),

            Q('Seating Arrangement & Puzzles', 'Five persons P, Q, R, S and T were born in five different months of the same year: January, March, May, July and September.<br>S was born in January and T was born in September. P was born after R but before Q.<br>In which month was P born?',
                ['May', 'March', 'July', 'January'], 0,
                'R, P and Q take March, May and July in that order, so P was born in May.'),

            Q('Seating Arrangement & Puzzles', 'An examination is held on the 15th of a certain month, which is a Tuesday. What day of the week will the 30th of the same month be?',
                ['Wednesday', 'Tuesday', 'Thursday', 'Monday'], 0,
                'The 22nd and the 29th are also Tuesdays, so the 30th is a Wednesday.'),

            Q('Seating Arrangement & Puzzles', 'If 1 January 2024 was a Monday, what day of the week was 1 January 2025?',
                ['Wednesday', 'Tuesday', 'Thursday', 'Monday'], 0,
                '2024 is a leap year with 366 days, which is 2 odd days, so the date moves forward by two days to Wednesday.'),

            Q('Seating Arrangement & Puzzles', 'Six lectures — Maths, Physics, Chemistry, Biology, English and Hindi — are held on six different days from Monday to Saturday.<br>Maths is on Monday, English is on Wednesday and Biology is on Saturday. Physics is held on the day immediately after Chemistry.<br>On which day is the Hindi lecture held?',
                ['Tuesday', 'Thursday', 'Friday', 'Wednesday'], 0,
                'Only Tuesday, Thursday and Friday are left, and the only consecutive pair among them is Thursday and Friday, so Chemistry is on Thursday, Physics on Friday and Hindi on Tuesday.'),

            /* ---------- Categorisation and matrix puzzles (87-94) ---------- */

            Q('Seating Arrangement & Puzzles', 'A, B and C like three different colours — red, blue and green — and live in three different cities — Delhi, Pune and Chennai.<br>B lives in Delhi and likes green. A does not like red.<br>Which colour does A like?',
                ['Blue', 'Red', 'Green', 'Cannot be determined'], 0,
                'Green is taken by B and A does not like red, so A likes blue and C likes red.'),

            Q('Seating Arrangement & Puzzles', 'P, Q, R and S like four different fruits — apple, banana, cherry and date.<br>Q likes cherry and R likes banana. P likes neither apple nor banana.<br>Which fruit does S like?',
                ['Apple', 'Date', 'Cherry', 'Banana'], 0,
                'P cannot take apple, banana or cherry, so P likes date and the remaining apple goes to S.'),

            Q('Seating Arrangement & Puzzles', 'A, B, C and D play four different games — cricket, hockey, tennis and football.<br>B plays football and C plays hockey. A plays neither cricket nor hockey.<br>Which game does D play?',
                ['Cricket', 'Tennis', 'Hockey', 'Football'], 0,
                'A is left with tennis only, so cricket goes to D.'),

            Q('Seating Arrangement & Puzzles', 'L, M, N, O and P have five different professions — doctor, engineer, teacher, lawyer and banker.<br>L is a doctor, N is a lawyer and O is a teacher. M is neither an engineer nor a teacher.<br>What is the profession of M?',
                ['Banker', 'Engineer', 'Doctor', 'Lawyer'], 0,
                'Doctor, lawyer and teacher are taken and M is not an engineer, so M is the banker and P is the engineer.'),

            Q('Seating Arrangement & Puzzles', 'X, Y and Z live on three different floors of a three-storey building and own cars of three different colours — red, white and black.<br>Y lives on the second floor. The person living on the first floor owns the black car. X does not own the black car.<br>Which colour car does Z own?',
                ['Black', 'Red', 'White', 'Cannot be determined'], 0,
                'X cannot be on the first floor because that person owns the black car, so X is on the third floor, Z is on the first floor and owns the black car.'),

            Q('Seating Arrangement & Puzzles', 'A, B, C and D study in four different classes — 6th, 7th, 8th and 9th — and like four different subjects — Maths, Science, English and Hindi.<br>A studies in the 8th and likes Maths. B studies in the 6th. C likes English. D does not like Science.<br>Which subject does B like?',
                ['Science', 'Hindi', 'English', 'Maths'], 0,
                'Maths and English are taken, and D does not like Science, so D likes Hindi and Science is left for B.'),

            Q('Seating Arrangement & Puzzles', 'P, Q, R and S belong to four different states — Bihar, Kerala, Punjab and Gujarat.<br>Q is from Punjab. P is from neither Bihar nor Kerala. R is not from Kerala.<br>Who is from Kerala?',
                ['S', 'P', 'R', 'Q'], 0,
                'P must be from Gujarat, and since R is not from Kerala, R is from Bihar and S is from Kerala.'),

            Q('Seating Arrangement & Puzzles', 'A, B, C, D and E like five different colours — red, blue, green, yellow and white — and were born in five different months: January, February, March, April and May.<br>A likes red and was born in March. B was born in January and likes blue. C likes yellow. D was born in February. The one who likes green was born in May.<br>Which colour does E like?',
                ['Green', 'White', 'Yellow', 'Blue'], 0,
                'Only C and E can be born in April or May; C likes yellow so C cannot be the May-born green lover, hence C is born in April and E in May, making E the one who likes green.'),

            /* ---------- Ordering by height, age, marks (95-100) ---------- */

            Q('Seating Arrangement & Puzzles', 'A is taller than B but shorter than C. D is taller than C. Who is the tallest among them?',
                ['D', 'C', 'A', 'B'], 0,
                'The order is D > C > A > B, so D is the tallest.'),

            Q('Seating Arrangement & Puzzles', 'Among five friends P, Q, R, S and T: P is taller than Q but shorter than R. S is taller than R. T is the shortest. Who is the third tallest?',
                ['P', 'R', 'Q', 'S'], 0,
                'The order is S > R > P > Q > T, so P is the third tallest.'),

            Q('Seating Arrangement & Puzzles', 'In an examination A scored more marks than B but fewer than C. D scored more than A but fewer than C. Who scored the highest?',
                ['C', 'D', 'A', 'B'], 0,
                'C is above both A and D, and A is above B, so C tops the list.'),

            Q('Seating Arrangement & Puzzles', 'A is older than B. C is younger than B. D is older than A. Who is the youngest among the four?',
                ['C', 'B', 'A', 'D'], 0,
                'The order is D > A > B > C in age, so C is the youngest.'),

            Q('Seating Arrangement & Puzzles', 'Among five boys M, N, O, P and Q: M is heavier than N but lighter than O. P is heavier than O. Q is lighter than N. Who is the second heaviest?',
                ['O', 'P', 'M', 'N'], 0,
                'The order is P > O > M > N > Q, so O is the second heaviest.'),

            Q('Seating Arrangement & Puzzles', 'Among five students R, S, T, U and V: R is taller than S and also taller than T, but shorter than U. V is shorter than S. Who is the shortest?',
                ['Cannot be determined', 'V', 'T', 'S'], 0,
                'The height of T is never compared with V, so either of them could be the shortest.')
        ]
    });
})();
