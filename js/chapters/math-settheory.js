/* ===========================================================
   NIMCET Prep 2027 — Chapter test: Set Theory & Counting
   100 original pattern-based questions covering every topic
   the official syllabus lists for this unit.
   =========================================================== */
(function () {
    const App = window.NIMCET;
    const Q = (topic, q, a, c, why) => ({ section: 'math', topic, q, a, c, why });

    App.registerChapterTest({
        section: 'math',
        unit: 'settheory',
        durationMin: 100,
        blurb: 'Sets, Venn relations, inclusion–exclusion, permutations and combinations across 100 questions — the unit that also unlocks most of the probability section.',
        questions: [

            /* ---------- Types of sets, subsets, power sets (1-10) ---------- */

            Q('Set Theory & Counting', 'The number of subsets of a set with 5 elements is:',
                ['32', '25', '10', '31'], 0,
                'A set with n elements has 2ⁿ subsets, so 2⁵ = 32.'),

            Q('Set Theory & Counting', 'The number of proper subsets of a set containing 4 elements is:',
                ['15', '16', '8', '14'], 0,
                'Proper subsets = 2ⁿ − 1 = 2⁴ − 1 = 15 (every subset except the set itself).'),

            Q('Set Theory & Counting', 'If a set A has 3 elements, then the number of elements in P(P(A)) is:',
                ['256', '64', '16', '8'], 0,
                'P(A) has 2³ = 8 elements, so P(P(A)) has 2⁸ = 256 elements.'),

            Q('Set Theory & Counting', 'Which of the following is an empty set?',
                ['{x : x ∈ N and x < 1}', '{x : x ∈ N and x is even}', '{x : x ∈ Z and x² = 4}', '{x : x ∈ N and x is prime}'], 0,
                'Natural numbers start at 1, so no natural number is less than 1; the other three sets are non-empty.'),

            Q('Set Theory & Counting', 'The number of non-empty subsets of the set {1, 2, 3, 4, 5, 6} is:',
                ['63', '64', '62', '32'], 0,
                'Total subsets = 2⁶ = 64; removing the empty set leaves 63.'),

            Q('Set Theory & Counting', 'The number of subsets of {a, b, c, d, e} having exactly 3 elements is:',
                ['10', '20', '15', '6'], 0,
                'Choose 3 of the 5 elements: <sup>5</sup>C<sub>3</sub> = 10.'),

            Q('Set Theory & Counting', 'If A ⊆ B and B ⊆ A, then:',
                ['A = B', 'A ⊂ B', 'A ∩ B = ∅', 'B is the empty set'], 0,
                'Mutual inclusion is precisely the definition of equality of two sets.'),

            Q('Set Theory & Counting', 'The set {x : x ∈ R and x² + 1 = 0} is:',
                ['the empty set', 'a singleton set', 'an infinite set', 'a set with two elements'], 0,
                'x² + 1 = 0 has no real root, so the set has no element at all.'),

            Q('Set Theory & Counting', 'The number of subsets of {1, 2, 3, …, 10} that contain the element 1 is:',
                ['512', '1024', '511', '256'], 0,
                'Fix 1 in the subset; each of the remaining 9 elements is free, giving 2⁹ = 512.'),

            Q('Set Theory & Counting', 'If n(A) = 4, the number of subsets of A having at least 2 elements is:',
                ['11', '10', '12', '5'], 0,
                '2⁴ − <sup>4</sup>C<sub>0</sub> − <sup>4</sup>C<sub>1</sub> = 16 − 1 − 4 = 11.'),

            /* ---------- Union, intersection, difference, complement (11-20) ---------- */

            Q('Set Theory & Counting', 'If A = {1, 2, 3, 4} and B = {3, 4, 5, 6}, then n(A ∪ B) is:',
                ['6', '4', '2', '8'], 0,
                'A ∪ B = {1, 2, 3, 4, 5, 6}, which has 6 elements.'),

            Q('Set Theory & Counting', 'If A = {1, 2, 3, 4} and B = {3, 4, 5, 6}, then A − B is:',
                ['{1, 2}', '{5, 6}', '{3, 4}', '{1, 2, 5, 6}'], 0,
                'A − B keeps the elements of A that are not in B, i.e. {1, 2}.'),

            Q('Set Theory & Counting', 'If A = {1, 2, 3, 4} and B = {3, 4, 5, 6}, then the symmetric difference A Δ B is:',
                ['{1, 2, 5, 6}', '{3, 4}', '{1, 2}', '{1, 2, 3, 4, 5, 6}'], 0,
                'A Δ B = (A − B) ∪ (B − A) = {1, 2} ∪ {5, 6} = {1, 2, 5, 6}.'),

            Q('Set Theory & Counting', 'If U = {1, 2, …, 10} and A = {2, 4, 6, 8, 10}, then A′ is:',
                ['{1, 3, 5, 7, 9}', '{2, 4, 6, 8}', '{1, 2, 3, 4, 5}', '∅'], 0,
                'The complement contains every element of U that is not in A, i.e. the odd numbers up to 9.'),

            Q('Set Theory & Counting', 'For any two sets A and B, A ∩ (A ∪ B) equals:',
                ['A', 'B', 'A ∪ B', '∅'], 0,
                'This is the absorption law: A is already contained in A ∪ B.'),

            Q('Set Theory & Counting', 'For any two sets A and B, A − (A ∩ B) equals:',
                ['A − B', 'B − A', 'A ∩ B', 'A ∪ B'], 0,
                'Removing the common part from A leaves exactly the elements of A not in B.'),

            Q('Set Theory & Counting', 'If A ⊆ B, then A ∪ B is equal to:',
                ['B', 'A', '∅', 'A ∩ B'], 0,
                'When A is contained in B the union adds nothing new, so A ∪ B = B (and A ∩ B = A).'),

            Q('Set Theory & Counting', 'If n(A) = 3 and n(B) = 6, then the minimum possible value of n(A ∪ B) is:',
                ['6', '3', '9', '0'], 0,
                'The union is least when A ⊆ B, and then n(A ∪ B) = n(B) = 6.'),

            Q('Set Theory & Counting', 'For any set A, A Δ A is equal to:',
                ['∅', 'A', 'A′', 'U'], 0,
                'A Δ A = (A − A) ∪ (A − A) = ∅ ∪ ∅ = ∅.'),

            Q('Set Theory & Counting', 'If A = {x ∈ N : x is a multiple of 2, x ≤ 12} and B = {x ∈ N : x is a multiple of 3, x ≤ 12}, then A ∩ B is:',
                ['{6, 12}', '{6}', '{12}', '{2, 3, 6, 12}'], 0,
                'A = {2,4,6,8,10,12}, B = {3,6,9,12}; the common multiples of 2 and 3 up to 12 are 6 and 12.'),

            /* ---------- De Morgan and other set identities (21-26) ---------- */

            Q('Set Theory & Counting', 'By De Morgan\'s law, (A ∪ B)′ is equal to:',
                ['A′ ∩ B′', 'A′ ∪ B′', 'A ∩ B', '(A ∩ B)′'], 0,
                'The complement of a union is the intersection of the complements.'),

            Q('Set Theory & Counting', 'By De Morgan\'s law, (A ∩ B)′ is equal to:',
                ['A′ ∪ B′', 'A′ ∩ B′', 'A ∪ B', 'A − B'], 0,
                'The complement of an intersection is the union of the complements.'),

            Q('Set Theory & Counting', 'For any three sets, A − (B ∪ C) equals:',
                ['(A − B) ∩ (A − C)', '(A − B) ∪ (A − C)', '(A ∩ B) − C', '(A − B) − A'], 0,
                'An element of A must avoid B and also avoid C, so the two differences intersect.'),

            Q('Set Theory & Counting', 'The distributive law gives A ∪ (B ∩ C) =',
                ['(A ∪ B) ∩ (A ∪ C)', '(A ∪ B) ∪ (A ∩ C)', '(A ∩ B) ∪ (A ∩ C)', '(A ∪ B) ∩ C'], 0,
                'Union distributes over intersection, matching each bracket with A.'),

            Q('Set Theory & Counting', 'For any three sets, A ∩ (B − C) equals:',
                ['(A ∩ B) − (A ∩ C)', '(A ∩ B) ∪ (A ∩ C)', '(A − B) ∩ C', 'A − (B ∩ C)'], 0,
                'Intersecting with A distributes over the difference B − C.'),

            Q('Set Theory & Counting', 'If U is the universal set, then A ∪ A′ is:',
                ['U', '∅', 'A', 'A′'], 0,
                'Every element of U is either in A or outside A, so the union is the whole universal set.'),

            /* ---------- Inclusion–exclusion for two sets (27-38) ---------- */

            Q('Set Theory & Counting', 'If n(A) = 20, n(B) = 28 and n(A ∪ B) = 36, then n(A ∩ B) is:',
                ['12', '8', '48', '24'], 0,
                'n(A ∩ B) = n(A) + n(B) − n(A ∪ B) = 20 + 28 − 36 = 12.'),

            Q('Set Theory & Counting', 'In a class of 60 students, 35 like tea, 25 like coffee and 10 like both. The number of students who like neither is:',
                ['10', '15', '20', '5'], 0,
                'At least one = 35 + 25 − 10 = 50, so 60 − 50 = 10 like neither.'),

            Q('Set Theory & Counting', 'If n(A) = 30, n(B) = 25 and n(A ∩ B) = 12, then n(A ∪ B) is:',
                ['43', '55', '67', '13'], 0,
                'n(A ∪ B) = 30 + 25 − 12 = 43.'),

            Q('Set Theory & Counting', 'In a group of 100 students, 65 play cricket and 45 play football, and every student plays at least one game. The number playing both games is:',
                ['10', '20', '35', '55'], 0,
                'n(A ∩ B) = 65 + 45 − 100 = 10 because the union is all 100 students.'),

            Q('Set Theory & Counting', 'Of 200 people, 120 read newspaper A, 90 read newspaper B and 30 read both. The number who read exactly one newspaper is:',
                ['150', '180', '210', '120'], 0,
                'Exactly one = n(A) + n(B) − 2n(A ∩ B) = 120 + 90 − 60 = 150.'),

            Q('Set Theory & Counting', 'Of 200 people, 120 read newspaper A, 90 read newspaper B and 30 read both. The number who read A only is:',
                ['90', '120', '60', '150'], 0,
                'A only = n(A) − n(A ∩ B) = 120 − 30 = 90.'),

            Q('Set Theory & Counting', 'In a survey of 500 people, 285 like apple juice, 195 like orange juice and 115 like both. The number who like neither is:',
                ['135', '365', '170', '80'], 0,
                'At least one = 285 + 195 − 115 = 365, so 500 − 365 = 135 like neither.'),

            Q('Set Theory & Counting', 'If n(A) = 17, n(B) = 23 and n(A ∪ B) = 38, then n(A ∩ B) equals:',
                ['2', '6', '5', '4'], 0,
                '17 + 23 − 38 = 2.'),

            Q('Set Theory & Counting', 'In a class of 40 students, 24 passed in Mathematics, 22 passed in Physics and 6 failed in both. The number who passed in both subjects is:',
                ['12', '10', '14', '8'], 0,
                'Passed at least one = 40 − 6 = 34, so both = 24 + 22 − 34 = 12.'),

            Q('Set Theory & Counting', 'If n(A) = 12 and n(B) = 15, then the maximum possible value of n(A ∩ B) is:',
                ['12', '15', '27', '3'], 0,
                'The intersection can be at most the smaller set, which happens when A ⊆ B.'),

            Q('Set Theory & Counting', 'If n(A) = 12 and n(B) = 15, then the minimum possible value of n(A ∪ B) is:',
                ['15', '27', '12', '3'], 0,
                'The union is smallest when A ⊆ B, giving n(A ∪ B) = 15.'),

            Q('Set Theory & Counting', 'In a town 40% read newspaper A, 30% read newspaper B and 10% read both. The percentage reading neither is:',
                ['40%', '60%', '20%', '30%'], 0,
                'At least one = 40 + 30 − 10 = 60%, so 100 − 60 = 40% read neither.'),

            /* ---------- Inclusion–exclusion for three sets (39-46) ---------- */

            Q('Set Theory & Counting', 'For three finite sets, n(A ∪ B ∪ C) equals:',
                ['n(A) + n(B) + n(C) − n(A∩B) − n(B∩C) − n(C∩A) + n(A∩B∩C)',
                    'n(A) + n(B) + n(C) − n(A∩B∩C)',
                    'n(A) + n(B) + n(C) + n(A∩B) + n(B∩C) + n(C∩A) − n(A∩B∩C)',
                    'n(A) + n(B) + n(C) − n(A∩B) − n(B∩C) − n(C∩A)'], 0,
                'The inclusion–exclusion principle subtracts the pairwise overlaps and adds back the triple overlap.'),

            Q('Set Theory & Counting', 'If n(A) = 25, n(B) = 26, n(C) = 26, n(A∩B) = 9, n(A∩C) = 11, n(B∩C) = 8 and n(A∩B∩C) = 3, then n(A ∪ B ∪ C) is:',
                ['52', '49', '77', '55'], 0,
                '77 − (9 + 11 + 8) + 3 = 77 − 28 + 3 = 52.'),

            Q('Set Theory & Counting', 'Among 100 students, 40 like Mathematics, 30 like Physics, 20 like Chemistry, 15 like Mathematics and Physics, 10 like Physics and Chemistry, 8 like Mathematics and Chemistry and 5 like all three. The number who like at least one subject is:',
                ['62', '57', '90', '72'], 0,
                '(40 + 30 + 20) − (15 + 10 + 8) + 5 = 90 − 33 + 5 = 62.'),

            Q('Set Theory & Counting', 'With the same data (100 students; 40, 30, 20 liking M, P, C; 15, 10, 8 the pairwise overlaps; 5 liking all three), the number who like none of the three subjects is:',
                ['38', '42', '32', '28'], 0,
                'At least one = 62, so none = 100 − 62 = 38.'),

            Q('Set Theory & Counting', 'With the same data (40, 30, 20; pairwise 15, 10, 8; all three 5), the number who like Mathematics only is:',
                ['22', '25', '17', '12'], 0,
                'Only M = 40 − 15 − 8 + 5 = 22 (the triple overlap was removed twice).'),

            Q('Set Theory & Counting', 'With the same data (pairwise overlaps 15, 10, 8 and 5 liking all three), the number who like exactly two subjects is:',
                ['18', '33', '23', '13'], 0,
                'Exactly two = (15 + 10 + 8) − 3 × 5 = 33 − 15 = 18.'),

            Q('Set Theory & Counting', 'With the same data (40, 30, 20; pairwise 15, 10, 8; all three 5), the number who like exactly one subject is:',
                ['39', '44', '34', '24'], 0,
                'Exactly one = Σn(A) − 2Σn(A∩B) + 3n(A∩B∩C) = 90 − 66 + 15 = 39.'),

            Q('Set Theory & Counting', 'In a class of 100 students, 55 study Mathematics, 46 study Physics, 32 study Chemistry, 20 study Mathematics and Physics, 14 study Physics and Chemistry, 18 study Mathematics and Chemistry and 10 study all three. The number studying none of these is:',
                ['9', '91', '11', '19'], 0,
                'At least one = 133 − 52 + 10 = 91, so 100 − 91 = 9 study none.'),

            /* ---------- Cartesian products and relations (47-50) ---------- */

            Q('Set Theory & Counting', 'If n(A) = 3 and n(B) = 4, then n(A × B) is:',
                ['12', '7', '81', '64'], 0,
                'n(A × B) = n(A) × n(B) = 3 × 4 = 12.'),

            Q('Set Theory & Counting', 'If n(A) = 3 and n(B) = 2, then the number of relations from A to B is:',
                ['64', '32', '12', '8'], 0,
                'A relation is any subset of A × B, and n(A × B) = 6, so there are 2⁶ = 64 relations.'),

            Q('Set Theory & Counting', 'If a set A has 3 elements, then the number of relations on A is:',
                ['512', '64', '9', '8'], 0,
                'n(A × A) = 9, so the number of subsets of A × A is 2⁹ = 512.'),

            Q('Set Theory & Counting', 'If A and B are non-empty sets and A × B = B × A, then:',
                ['A = B', 'A ⊂ B', 'A ∩ B = ∅', 'n(A) = 0'], 0,
                'Equality of the two Cartesian products forces every element of A to lie in B and conversely.'),

            /* ---------- Fundamental principle of counting (51-58) ---------- */

            Q('Set Theory & Counting', 'A person has 4 shirts and 3 trousers. The number of ways he can dress up is:',
                ['12', '7', '81', '64'], 0,
                'By the multiplication rule, 4 × 3 = 12 shirt–trouser pairs.'),

            Q('Set Theory & Counting', 'There are 3 roads from town A to town B and 5 roads from B to C. The number of ways of going from A to C via B is:',
                ['15', '8', '30', '25'], 0,
                'Multiplication rule: 3 × 5 = 15 routes.'),

            Q('Set Theory & Counting', 'The number of 3-digit numbers that can be formed using the digits 1 to 9 when repetition is allowed is:',
                ['729', '504', '900', '810'], 0,
                'Each of the three places has 9 choices, so 9³ = 729.'),

            Q('Set Theory & Counting', 'The number of ways of answering 5 true/false questions is:',
                ['32', '10', '25', '16'], 0,
                'Each question has 2 choices, so 2⁵ = 32.'),

            Q('Set Theory & Counting', 'The number of 4-letter codes that can be formed from the 26 English letters if repetition is allowed is:',
                ['456976', '358800', '14950', '104'], 0,
                'Each place has 26 choices, giving 26⁴ = 456976 (without repetition it would be <sup>26</sup>P<sub>4</sub> = 358800).'),

            Q('Set Theory & Counting', 'A library has 8 novels and 6 biographies. The number of ways a student can choose exactly one book is:',
                ['14', '48', '2', '36'], 0,
                'The two choices are mutually exclusive, so the addition rule gives 8 + 6 = 14.'),

            Q('Set Theory & Counting', 'The number of ways in which 3 different prizes can be given to 5 boys, a boy being eligible for any number of prizes, is:',
                ['125', '243', '60', '10'], 0,
                'Each prize can go to any of the 5 boys, so 5³ = 125.'),

            Q('Set Theory & Counting', 'The number of ways in which 5 different letters can be posted into 3 letter boxes is:',
                ['243', '125', '15', '8'], 0,
                'Each letter has 3 choices of box, so 3⁵ = 243.'),

            /* ---------- Permutations, alike objects, circular permutations (59-74) ---------- */

            Q('Set Theory & Counting', 'The value of <sup>7</sup>P<sub>3</sub> is:',
                ['210', '35', '343', '420'], 0,
                '<sup>7</sup>P<sub>3</sub> = 7 × 6 × 5 = 210 (whereas <sup>7</sup>C<sub>3</sub> = 35).'),

            Q('Set Theory & Counting', 'The number of ways in which 5 persons can be seated in a row is:',
                ['120', '25', '5', '60'], 0,
                'All five are arranged, so 5! = 120.'),

            Q('Set Theory & Counting', 'The number of different words that can be formed from the letters of the word BANANA is:',
                ['60', '120', '360', '720'], 0,
                '6 letters with A three times and N twice: 6!/(3!·2!) = 720/12 = 60.'),

            Q('Set Theory & Counting', 'The number of different arrangements of the letters of the word MISSISSIPPI is:',
                ['34650', '39916800', '11550', '69300'], 0,
                '11 letters with I four times, S four times and P twice: 11!/(4!·4!·2!) = 34650.'),

            Q('Set Theory & Counting', 'The number of different words that can be formed from the letters of the word MATHEMATICS is:',
                ['4989600', '39916800', '2494800', '1247400'], 0,
                '11 letters with M, A and T each repeated twice: 11!/(2!·2!·2!) = 39916800/8 = 4989600.'),

            Q('Set Theory & Counting', 'The number of ways in which 8 persons can be seated around a round table is:',
                ['5040', '40320', '2520', '720'], 0,
                'Circular arrangements of n persons = (n − 1)! = 7! = 5040.'),

            Q('Set Theory & Counting', 'The number of ways in which 6 persons can sit around a circular table if two particular persons always sit together is:',
                ['48', '120', '240', '24'], 0,
                'Tie the pair into one unit: (5 − 1)! × 2! = 24 × 2 = 48.'),

            Q('Set Theory & Counting', 'The number of different necklaces that can be made using 8 distinct beads is:',
                ['2520', '5040', '40320', '1260'], 0,
                'A necklace can be flipped, so the count is (8 − 1)!/2 = 5040/2 = 2520.'),

            Q('Set Theory & Counting', 'The number of 4-digit numbers that can be formed using the digits 1, 2, 3, 4, 5 without repetition is:',
                ['120', '625', '24', '20'], 0,
                '<sup>5</sup>P<sub>4</sub> = 5 × 4 × 3 × 2 = 120.'),

            Q('Set Theory & Counting', 'The number of 4-digit numbers with all digits distinct is:',
                ['4536', '5040', '9000', '4535'], 0,
                'The leading digit has 9 choices (not 0), then 9, 8, 7: 9 × 9 × 8 × 7 = 4536.'),

            Q('Set Theory & Counting', 'The number of arrangements of the letters of the word DELHI that begin with D is:',
                ['24', '120', '12', '60'], 0,
                'D is fixed, so the remaining 4 distinct letters give 4! = 24 arrangements.'),

            Q('Set Theory & Counting', 'The number of arrangements of the letters of the word SUNDAY in which the vowels are always together is:',
                ['240', '720', '120', '480'], 0,
                'Treat U and A as one block: 5! arrangements × 2! internal orders = 120 × 2 = 240.'),

            Q('Set Theory & Counting', 'The number of different words that can be formed from the letters of the word ARRANGE is:',
                ['1260', '2520', '5040', '630'], 0,
                '7 letters with A twice and R twice: 7!/(2!·2!) = 5040/4 = 1260.'),

            Q('Set Theory & Counting', 'The number of ways in which 3 boys and 3 girls can be seated in a row so that boys and girls sit alternately is:',
                ['72', '36', '144', '720'], 0,
                'Two patterns (BGBGBG or GBGBGB), each giving 3! × 3! = 36, so 2 × 36 = 72.'),

            Q('Set Theory & Counting', 'The number of permutations of the letters of the word COMPUTER taken 4 at a time is:',
                ['1680', '70', '4096', '336'], 0,
                'All 8 letters are distinct, so <sup>8</sup>P<sub>4</sub> = 8 × 7 × 6 × 5 = 1680.'),

            Q('Set Theory & Counting', 'If <sup>n</sup>P<sub>4</sub> = 20 × <sup>n</sup>P<sub>2</sub>, then n is:',
                ['7', '8', '6', '10'], 0,
                'Cancelling n(n−1) gives (n−2)(n−3) = 20, i.e. n² − 5n − 14 = 0, so n = 7.'),

            /* ---------- Combinations and standard identities (75-88) ---------- */

            Q('Set Theory & Counting', 'The value of <sup>10</sup>C<sub>3</sub> is:',
                ['120', '720', '30', '210'], 0,
                '<sup>10</sup>C<sub>3</sub> = (10 × 9 × 8)/(3 × 2 × 1) = 120; the value 720 is <sup>10</sup>P<sub>3</sub>.'),

            Q('Set Theory & Counting', 'For 1 ≤ r ≤ n, <sup>n</sup>C<sub>r</sub> + <sup>n</sup>C<sub>r−1</sub> equals:',
                ['<sup>n+1</sup>C<sub>r</sub>', '<sup>n</sup>C<sub>r+1</sub>', '<sup>n−1</sup>C<sub>r</sub>', '<sup>n+1</sup>C<sub>r−1</sub>'], 0,
                'This is Pascal\'s rule, the identity that builds Pascal\'s triangle.'),

            Q('Set Theory & Counting', 'If <sup>n</sup>C<sub>8</sub> = <sup>n</sup>C<sub>12</sub>, then n is:',
                ['20', '4', '12', '8'], 0,
                'Since the lower indices are unequal, n = 8 + 12 = 20.'),

            Q('Set Theory & Counting', 'The value of <sup>15</sup>C<sub>13</sub> is:',
                ['105', '455', '195', '210'], 0,
                '<sup>15</sup>C<sub>13</sub> = <sup>15</sup>C<sub>2</sub> = (15 × 14)/2 = 105.'),

            Q('Set Theory & Counting', 'The sum <sup>n</sup>C<sub>0</sub> + <sup>n</sup>C<sub>1</sub> + … + <sup>n</sup>C<sub>n</sub> equals:',
                ['2<sup>n</sup>', '2<sup>n−1</sup>', 'n<sup>n</sup>', '2<sup>n</sup> − 1'], 0,
                'It counts all subsets of an n-element set, which is 2ⁿ.'),

            Q('Set Theory & Counting', 'For 0 ≤ r ≤ n, <sup>n</sup>C<sub>r</sub> is equal to:',
                ['<sup>n</sup>C<sub>n−r</sub>', '<sup>n</sup>C<sub>r−1</sub>', '<sup>n−1</sup>C<sub>r</sub>', '<sup>n</sup>P<sub>r</sub>'], 0,
                'Choosing r objects is the same as rejecting the other n − r objects.'),

            Q('Set Theory & Counting', 'If <sup>n</sup>C<sub>2</sub> = 66, then n is:',
                ['12', '11', '33', '13'], 0,
                'n(n − 1)/2 = 66 gives n² − n − 132 = 0, so n = 12.'),

            Q('Set Theory & Counting', 'For 0 ≤ r ≤ n, <sup>n</sup>P<sub>r</sub> is equal to:',
                ['<sup>n</sup>C<sub>r</sub> × r!', '<sup>n</sup>C<sub>r</sub> × n!', '<sup>n</sup>C<sub>r</sub> ÷ r!', '<sup>n</sup>C<sub>r</sub> + r!'], 0,
                'First select r objects, then arrange them in r! ways.'),

            Q('Set Theory & Counting', 'The number of ways of choosing 4 cards from a well-shuffled pack of 52 cards is:',
                ['270725', '6497400', '2704', '13'], 0,
                '<sup>52</sup>C<sub>4</sub> = (52 × 51 × 50 × 49)/24 = 270725.'),

            Q('Set Theory & Counting', 'The number of ways of selecting 11 players from a squad of 15 is:',
                ['1365', '32760', '1320', '455'], 0,
                '<sup>15</sup>C<sub>11</sub> = <sup>15</sup>C<sub>4</sub> = 1365.'),

            Q('Set Theory & Counting', 'From 6 men and 4 women, the number of committees of 5 containing exactly 3 men and 2 women is:',
                ['120', '210', '252', '60'], 0,
                '<sup>6</sup>C<sub>3</sub> × <sup>4</sup>C<sub>2</sub> = 20 × 6 = 120.'),

            Q('Set Theory & Counting', 'From 5 men and 4 women, the number of committees of 3 containing at least one woman is:',
                ['74', '64', '84', '40'], 0,
                'Total <sup>9</sup>C<sub>3</sub> = 84 minus all-men <sup>5</sup>C<sub>3</sub> = 10, giving 74.'),

            Q('Set Theory & Counting', 'If <sup>18</sup>C<sub>r</sub> = <sup>18</sup>C<sub>r+2</sub>, then <sup>r</sup>C<sub>5</sub> is:',
                ['56', '120', '28', '36'], 0,
                'r + (r + 2) = 18 gives r = 8, and <sup>8</sup>C<sub>5</sub> = <sup>8</sup>C<sub>3</sub> = 56.'),

            Q('Set Theory & Counting', 'The number of ways in which a student can attempt 5 questions out of 9 is:',
                ['126', '15120', '45', '120'], 0,
                '<sup>9</sup>C<sub>5</sub> = <sup>9</sup>C<sub>4</sub> = 126; order of attempting does not matter.'),

            /* ---------- Handshakes, diagonals, geometric selections (89-96) ---------- */

            Q('Set Theory & Counting', 'In a party of 10 persons, every person shakes hands with every other person exactly once. The total number of handshakes is:',
                ['45', '90', '100', '20'], 0,
                'Each handshake is a pair, so <sup>10</sup>C<sub>2</sub> = 45.'),

            Q('Set Theory & Counting', 'The number of diagonals of a decagon is:',
                ['35', '45', '20', '40'], 0,
                'n(n − 3)/2 = 10 × 7/2 = 35 (the 45 pairs include the 10 sides).'),

            Q('Set Theory & Counting', 'The number of triangles that can be formed by joining 10 points in a plane, no three of which are collinear, is:',
                ['120', '720', '45', '30'], 0,
                'Any 3 of the points give a triangle: <sup>10</sup>C<sub>3</sub> = 120.'),

            Q('Set Theory & Counting', 'The number of straight lines that can be drawn through 12 points in a plane, no three of which are collinear, is:',
                ['66', '132', '12', '24'], 0,
                'Each pair of points determines one line: <sup>12</sup>C<sub>2</sub> = 66.'),

            Q('Set Theory & Counting', 'There are 12 points in a plane of which 4 are collinear. The number of triangles that can be formed is:',
                ['216', '220', '224', '200'], 0,
                '<sup>12</sup>C<sub>3</sub> − <sup>4</sup>C<sub>3</sub> = 220 − 4 = 216, since the 4 collinear points give no triangle.'),

            Q('Set Theory & Counting', 'There are 10 points in a plane of which 4 are collinear. The number of distinct straight lines that can be drawn is:',
                ['40', '45', '39', '41'], 0,
                '<sup>10</sup>C<sub>2</sub> − <sup>4</sup>C<sub>2</sub> + 1 = 45 − 6 + 1 = 40, the collinear four contributing only one line.'),

            Q('Set Theory & Counting', 'At a meeting every two persons shook hands exactly once and there were 78 handshakes in all. The number of persons present was:',
                ['13', '12', '14', '39'], 0,
                'n(n − 1)/2 = 78 gives n² − n − 156 = 0, so n = 13.'),

            Q('Set Theory & Counting', 'The number of diagonals of a polygon with 20 sides is:',
                ['170', '190', '160', '180'], 0,
                'n(n − 3)/2 = 20 × 17/2 = 170.'),

            /* ---------- Distribution and grouping (97-100) ---------- */

            Q('Set Theory & Counting', 'The number of ways of dividing 12 different books into three groups of 4 books each is:',
                ['5775', '34650', '1925', '11550'], 0,
                '12!/(4!·4!·4!) = 34650 counts ordered groups; dividing by 3! for identical groups gives 5775.'),

            Q('Set Theory & Counting', 'The number of ways of distributing 12 different books equally among 3 students is:',
                ['34650', '5775', '1728', '220'], 0,
                'Here the groups go to named students, so no division by 3!: 12!/(4!·4!·4!) = 34650.'),

            Q('Set Theory & Counting', 'The number of ways of distributing 10 identical balls into 3 distinct boxes so that no box is empty is:',
                ['36', '45', '66', '120'], 0,
                'Place bars in the 9 gaps between the balls: <sup>9</sup>C<sub>2</sub> = 36.'),

            Q('Set Theory & Counting', 'The number of ways of distributing 5 identical balls into 3 distinct boxes, empty boxes being allowed, is:',
                ['21', '10', '243', '125'], 0,
                'Stars and bars: <sup>5+3−1</sup>C<sub>3−1</sub> = <sup>7</sup>C<sub>2</sub> = 21.')
        ]
    });
})();
