/* ===========================================================
   NIMCET Prep 2027 — Chapter test: Trigonometry (Mathematics)
   100 original pattern-based questions covering every topic
   the official syllabus lists for this unit.
   =========================================================== */
(function () {
    const App = window.NIMCET;
    const Q = (topic, q, a, c, why) => ({ section: 'math', topic, q, a, c, why });

    App.registerChapterTest({
        section: 'math',
        unit: 'trigonometry',
        durationMin: 100,
        blurb: 'Identities, compound and multiple angles, general solutions, properties of triangles, inverse functions and heights and distances across 100 questions.',
        questions: [

            /* ---------- Ratios, standard values, quadrants, allied angles (11) ---------- */
            Q('Trigonometry', 'The value of sin 30° is:', ['1/2', '√3/2', '1/√2', '1'], 0,
                'A standard value worth knowing cold: sin 30° = 1/2.'),

            Q('Trigonometry', 'The value of cos 120° is:', ['−1/2', '1/2', '−√3/2', '√3/2'], 0,
                'cos 120° = cos(180° − 60°) = −cos 60° = −1/2; cosine is negative in the second quadrant.'),

            Q('Trigonometry', 'The value of tan 135° is:', ['−1', '1', '−√3', '−1/√3'], 0,
                'tan 135° = tan(180° − 45°) = −tan 45° = −1.'),

            Q('Trigonometry', 'The value of sin 150° is:', ['1/2', '−1/2', '√3/2', '−√3/2'], 0,
                'sin 150° = sin(180° − 30°) = sin 30° = 1/2; sine stays positive in the second quadrant.'),

            Q('Trigonometry', 'If sin θ = 3/5 and θ lies in the second quadrant, then cos θ equals:', ['−4/5', '4/5', '−3/5', '3/5'], 0,
                'cos²θ = 1 − 9/25 = 16/25, so cos θ = ±4/5; cosine is negative in the second quadrant.'),

            Q('Trigonometry', 'The value of sec 240° is:', ['−2', '2', '−2/√3', '2/√3'], 0,
                'cos 240° = cos(180° + 60°) = −cos 60° = −1/2, hence sec 240° = −2.'),

            Q('Trigonometry', 'The value of cot 315° is:', ['−1', '1', '−√3', '−1/√3'], 0,
                'tan 315° = tan(360° − 45°) = −tan 45° = −1, so cot 315° = −1.'),

            Q('Trigonometry', 'In which quadrant is tan θ positive while cos θ is negative?', ['Third', 'First', 'Second', 'Fourth'], 0,
                'In the third quadrant sine and cosine are both negative, so their ratio tan θ is positive.'),

            Q('Trigonometry', 'The value of sin(180° + θ) is:', ['−sin θ', 'sin θ', 'cos θ', '−cos θ'], 0,
                'Adding 180° keeps the ratio as sine but lands in the third quadrant, where sine is negative.'),

            Q('Trigonometry', 'The value of cos(90° + θ) is:', ['−sin θ', 'sin θ', 'cos θ', '−cos θ'], 0,
                'Odd multiples of 90° switch cos to sin; the second quadrant makes the cosine negative.'),

            Q('Trigonometry', 'If tan θ = 4/3 and θ lies in the third quadrant, then sin θ equals:', ['−4/5', '4/5', '−3/5', '3/5'], 0,
                'The 3-4-5 triangle gives |sin θ| = 4/5, and sine is negative in the third quadrant.'),

            /* ---------- Simple identities (11) ---------- */
            Q('Trigonometry', 'The expression sin<sup>4</sup>θ + cos<sup>4</sup>θ is equal to:', ['1 − 2 sin²θ cos²θ', '1 + 2 sin²θ cos²θ', '1 − sin²θ cos²θ', '1'], 0,
                'Write it as (sin²θ + cos²θ)² − 2 sin²θ cos²θ = 1 − 2 sin²θ cos²θ.'),

            Q('Trigonometry', 'The value of (1 + tan²θ) cos²θ is:', ['1', 'cos²θ', 'sin²θ', 'sec²θ'], 0,
                '1 + tan²θ = sec²θ, and sec²θ · cos²θ = 1.'),

            Q('Trigonometry', 'The expression sin<sup>6</sup>θ + cos<sup>6</sup>θ equals:', ['1 − 3 sin²θ cos²θ', '1 + 3 sin²θ cos²θ', '1 − sin²θ cos²θ', '3 sin²θ cos²θ − 1'], 0,
                'Using a³ + b³ = (a + b)³ − 3ab(a + b) with a = sin²θ, b = cos²θ gives 1 − 3 sin²θ cos²θ.'),

            Q('Trigonometry', 'If sin θ + cos θ = √2, then sin θ cos θ equals:', ['1/2', '1', '1/√2', '0'], 0,
                'Squaring gives 1 + 2 sin θ cos θ = 2, so sin θ cos θ = 1/2.'),

            Q('Trigonometry', 'The value of sin θ/(1 + cos θ) + (1 + cos θ)/sin θ is:', ['2 cosec θ', '2 sec θ', 'cosec θ', '2 sin θ'], 0,
                'Combine over a common denominator: (sin²θ + 1 + 2cos θ + cos²θ)/[sin θ(1 + cos θ)] = 2(1 + cos θ)/[sin θ(1 + cos θ)] = 2 cosec θ.'),

            Q('Trigonometry', 'If tan θ + cot θ = 2, then tan²θ + cot²θ equals:', ['2', '4', '6', '0'], 0,
                'Square the relation: tan²θ + cot²θ + 2 = 4, so the required value is 2.'),

            Q('Trigonometry', 'The value of (sec θ − tan θ)(sec θ + tan θ) is:', ['1', '0', '−1', '2'], 0,
                'The product is sec²θ − tan²θ, which is identically 1.'),

            Q('Trigonometry', 'If sec θ + tan θ = 3, then sec θ − tan θ equals:', ['1/3', '3', '−3', '1'], 0,
                'Since (sec θ + tan θ)(sec θ − tan θ) = 1, the other factor must be 1/3.'),

            Q('Trigonometry', 'The expression cos<sup>4</sup>θ − sin<sup>4</sup>θ equals:', ['cos 2θ', 'sin 2θ', '1', 'cos²θ'], 0,
                'Factor as (cos²θ − sin²θ)(cos²θ + sin²θ) = cos 2θ.'),

            Q('Trigonometry', 'If sin θ + cosec θ = 2, then sin<sup>8</sup>θ + cosec<sup>8</sup>θ equals:', ['2', '4', '8', '256'], 0,
                'The sum of a positive number and its reciprocal is 2 only when sin θ = 1, so each term is 1.'),

            Q('Trigonometry', 'The value of tan θ/(1 − cot θ) + cot θ/(1 − tan θ) is:', ['1 + sec θ cosec θ', '1 − sec θ cosec θ', 'sec θ cosec θ', '1'], 0,
                'Putting everything over sin θ cos θ gives (sin³θ + cos³θ)/[sin θ cos θ(sin θ − cos θ)] simplified to 1 + sec θ cosec θ.'),

            /* ---------- Compound angles (11) ---------- */
            Q('Trigonometry', 'The value of sin 75° is:', ['(√3 + 1)/(2√2)', '(√3 − 1)/(2√2)', '(1 − √3)/(2√2)', '(√3 + 1)/2'], 0,
                'sin 75° = sin(45° + 30°) = sin45cos30 + cos45sin30 = (√3 + 1)/(2√2).'),

            Q('Trigonometry', 'The value of tan 75° is:', ['2 + √3', '2 − √3', '√3 − 2', '√3 + 1'], 0,
                'tan(45° + 30°) = (1 + 1/√3)/(1 − 1/√3) = (√3 + 1)/(√3 − 1) = 2 + √3.'),

            Q('Trigonometry', 'The value of tan 15° is:', ['2 − √3', '2 + √3', '√3 − 2', '√3 − 1'], 0,
                'tan(45° − 30°) = (1 − 1/√3)/(1 + 1/√3) = (√3 − 1)/(√3 + 1) = 2 − √3.'),

            Q('Trigonometry', 'The value of cos 105° is:', ['(1 − √3)/(2√2)', '(√3 − 1)/(2√2)', '(√3 + 1)/(2√2)', '−(√3 + 1)/(2√2)'], 0,
                'cos(60° + 45°) = cos60cos45 − sin60sin45 = (1 − √3)/(2√2), which is negative as expected.'),

            Q('Trigonometry', 'The expression sin(A + B) sin(A − B) equals:', ['sin²A − sin²B', 'cos²A − cos²B', 'sin²A + sin²B', 'sin²A − cos²B'], 0,
                'Expanding the product of the two compound sines gives sin²A − sin²B.'),

            Q('Trigonometry', 'The expression cos(A + B) cos(A − B) equals:', ['cos²A − sin²B', 'cos²A + sin²B', 'sin²A − cos²B', 'cos²A − cos²B'], 0,
                'Expanding gives cos²A cos²B − sin²A sin²B, which reduces to cos²A − sin²B.'),

            Q('Trigonometry', 'If A + B = 45°, then (1 + tan A)(1 + tan B) equals:', ['2', '1', '0', '4'], 0,
                'From tan(A + B) = 1 we get tan A + tan B = 1 − tan A tan B, so the product expands to 2.'),

            Q('Trigonometry', 'If tan A = 1/2 and tan B = 1/3, then tan(A + B) equals:', ['1', '5/6', '1/6', '5/7'], 0,
                '(1/2 + 1/3)/(1 − 1/6) = (5/6)/(5/6) = 1, so A + B = 45°.'),

            Q('Trigonometry', 'The value of sin 105° + cos 105° is:', ['1/√2', '−1/√2', '√3/2', '1/2'], 0,
                'sin 105° = (√3 + 1)/(2√2) and cos 105° = (1 − √3)/(2√2); adding gives 2/(2√2) = 1/√2.'),

            Q('Trigonometry', 'The value of cos 70° cos 10° + sin 70° sin 10° is:', ['1/2', '√3/2', '1/√2', '−1/2'], 0,
                'This is cos(70° − 10°) = cos 60° = 1/2.'),

            Q('Trigonometry', 'The value of cos²A + cos²(A + 120°) + cos²(A − 120°) is:', ['3/2', '1', '0', '3'], 0,
                'Use cos²x = (1 + cos 2x)/2; the three cosines of angles 120° apart add to zero, leaving 3/2.'),

            /* ---------- Multiple and sub-multiple angles (11) ---------- */
            Q('Trigonometry', 'The value of 2 tan 30°/(1 − tan²30°) is:', ['√3', '1/√3', '1', '−√3'], 0,
                'The expression is tan(2 × 30°) = tan 60° = √3.'),

            Q('Trigonometry', 'If tan θ = 1/2, then cos 2θ equals:', ['3/5', '4/5', '−3/5', '1/5'], 0,
                'cos 2θ = (1 − tan²θ)/(1 + tan²θ) = (1 − 1/4)/(1 + 1/4) = 3/5.'),

            Q('Trigonometry', 'The value of cos 20° cos 40° cos 80° is:', ['1/8', '1/16', '1/4', '1/2'], 0,
                'Multiply and divide by 2 sin 20° and use sin 2x repeatedly: the product is sin 160°/(8 sin 20°) = 1/8.'),

            Q('Trigonometry', 'The value of 3 sin 20° − 4 sin³20° is:', ['√3/2', '1/2', '1', '1/√2'], 0,
                'This is sin 3θ with θ = 20°, i.e. sin 60° = √3/2.'),

            Q('Trigonometry', 'The expression (1 − cos 2θ)/sin 2θ equals:', ['tan θ', 'cot θ', 'tan 2θ', 'sin θ'], 0,
                'Numerator = 2 sin²θ and denominator = 2 sin θ cos θ, so the ratio is tan θ.'),

            Q('Trigonometry', 'If tan θ = 1/3, then tan 2θ equals:', ['3/4', '4/3', '2/3', '3/8'], 0,
                'tan 2θ = 2 tan θ/(1 − tan²θ) = (2/3)/(8/9) = 3/4.'),

            Q('Trigonometry', 'If cos θ = 7/25 and 0° &lt; θ &lt; 90°, then sin(θ/2) equals:', ['3/5', '4/5', '1/5', '−3/5'], 0,
                'sin²(θ/2) = (1 − cos θ)/2 = (18/25)/2 = 9/25, and θ/2 is acute, so sin(θ/2) = 3/5.'),

            Q('Trigonometry', 'The value of cos 36° is:', ['(√5 + 1)/4', '(√5 − 1)/4', '(√5 + 1)/2', '(√5 − 1)/2'], 0,
                'A standard sub-multiple angle result: cos 36° = (√5 + 1)/4 ≈ 0.809.'),

            Q('Trigonometry', 'The value of sin 18° is:', ['(√5 − 1)/4', '(√5 + 1)/4', '(√5 − 1)/2', '(3 − √5)/4'], 0,
                'From 2θ = 90° − 3θ one gets sin 18° = (√5 − 1)/4 ≈ 0.309.'),

            Q('Trigonometry', 'The value of tan 22.5° is:', ['√2 − 1', '√2 + 1', '1 − √2', '2 − √3'], 0,
                'tan(θ/2) = (1 − cos θ)/sin θ with θ = 45° gives (1 − 1/√2)/(1/√2) = √2 − 1.'),

            Q('Trigonometry', 'If tan θ = 3/4 and θ is acute, then sin 2θ equals:', ['24/25', '7/25', '12/25', '−24/25'], 0,
                'sin 2θ = 2 tan θ/(1 + tan²θ) = (3/2)/(25/16) = 24/25.'),

            /* ---------- Sum-to-product and product-to-sum (6) ---------- */
            Q('Trigonometry', 'The value of sin 75° − sin 15° is:', ['1/√2', '1/2', '√3/2', '1'], 0,
                'sin C − sin D = 2 cos45° sin30° = 2 × (1/√2) × (1/2) = 1/√2.'),

            Q('Trigonometry', 'The value of cos 75° + cos 15° is:', ['√6/2', '√3/2', '1/√2', '1/2'], 0,
                'cos C + cos D = 2 cos45° cos30° = 2 × (1/√2) × (√3/2) = √6/2.'),

            Q('Trigonometry', 'The value of 2 sin 45° cos 15° is:', ['(√3 + 1)/2', '(√3 − 1)/2', '(√3 + 1)/4', '√3/2'], 0,
                '2 sin A cos B = sin(A + B) + sin(A − B) = sin 60° + sin 30° = (√3 + 1)/2.'),

            Q('Trigonometry', 'The expression (sin 5θ + sin 3θ)/(cos 5θ + cos 3θ) equals:', ['tan 4θ', 'cot 4θ', 'tan θ', 'tan 2θ'], 0,
                'Both sums give a factor 2 cos θ; the ratio of 2 sin4θ cosθ to 2 cos4θ cosθ is tan 4θ.'),

            Q('Trigonometry', 'The expression (cos 3θ − cos 5θ)/(sin 3θ + sin 5θ) equals:', ['tan θ', 'cot θ', 'tan 4θ', 'cot 4θ'], 0,
                'Numerator = 2 sin4θ sinθ and denominator = 2 sin4θ cosθ, giving tan θ.'),

            Q('Trigonometry', 'The value of 2 cos 75° sin 15° is:', ['(2 − √3)/2', '(2 + √3)/2', '(√3 − 2)/2', '1/2'], 0,
                '2 cos A sin B = sin(A + B) − sin(A − B) = sin 90° − sin 60° = 1 − √3/2.'),

            /* ---------- Periodicity, range, maximum and minimum (7) ---------- */
            Q('Trigonometry', 'The maximum value of 3 sin θ + 4 cos θ is:', ['5', '7', '25', '1'], 0,
                'a sin θ + b cos θ has maximum √(a² + b²) = √(9 + 16) = 5.'),

            Q('Trigonometry', 'The minimum value of 5 cos θ + 12 sin θ is:', ['−13', '13', '−17', '−7'], 0,
                'The expression lies between −√(25 + 144) and √(25 + 144), so its minimum is −13.'),

            Q('Trigonometry', 'The period of sin 3x is:', ['2π/3', 'π/3', '6π', '2π'], 0,
                'sin kx has period 2π/|k|, so here it is 2π/3.'),

            Q('Trigonometry', 'The period of tan 2x is:', ['π/2', 'π', '2π', 'π/4'], 0,
                'tan kx has period π/|k|, giving π/2.'),

            Q('Trigonometry', 'The range of the function 2 sin x + 3 is:', ['[1, 5]', '[−1, 5]', '[2, 3]', '[−2, 2]'], 0,
                'sin x lies in [−1, 1], so 2 sin x lies in [−2, 2] and the whole expression in [1, 5].'),

            Q('Trigonometry', 'The period of |sin x| is:', ['π', '2π', 'π/2', '4π'], 0,
                'Taking the modulus reflects the negative half-wave upward, halving the period to π.'),

            Q('Trigonometry', 'The maximum value of cos²θ − 6 sin θ cos θ + 3 sin²θ is:', ['2 + √10', '2 − √10', '√10', '4'], 0,
                'The expression reduces to 2 − cos 2θ − 3 sin 2θ, whose maximum is 2 + √(1 + 9) = 2 + √10.'),

            /* ---------- Trigonometric equations and general solutions (9) ---------- */
            Q('Trigonometry', 'The general solution of sin θ = 0 is:', ['θ = nπ', 'θ = (2n + 1)π/2', 'θ = 2nπ', 'θ = nπ/2'], 0,
                'Sine vanishes exactly at integral multiples of π.'),

            Q('Trigonometry', 'The general solution of cos θ = 0 is:', ['θ = (2n + 1)π/2', 'θ = nπ', 'θ = 2nπ', 'θ = nπ ± π/3'], 0,
                'Cosine vanishes at odd multiples of π/2.'),

            Q('Trigonometry', 'The general solution of tan θ = 1 is:', ['θ = nπ + π/4', 'θ = 2nπ + π/4', 'θ = nπ ± π/4', 'θ = nπ/4'], 0,
                'For tan θ = tan α the solution is θ = nπ + α, with α = π/4 here.'),

            Q('Trigonometry', 'The general solution of sin θ = 1/2 is:', ['θ = nπ + (−1)<sup>n</sup>π/6', 'θ = 2nπ ± π/6', 'θ = nπ ± π/6', 'θ = nπ + π/6'], 0,
                'For sin θ = sin α the solution is θ = nπ + (−1)<sup>n</sup>α with α = π/6.'),

            Q('Trigonometry', 'The general solution of cos θ = 1/2 is:', ['θ = 2nπ ± π/3', 'θ = nπ ± π/3', 'θ = nπ + (−1)<sup>n</sup>π/3', 'θ = nπ + π/3'], 0,
                'For cos θ = cos α the solution is θ = 2nπ ± α with α = π/3.'),

            Q('Trigonometry', 'The general solution of sin²θ = 3/4 is:', ['θ = nπ ± π/3', 'θ = nπ ± π/6', 'θ = 2nπ ± π/3', 'θ = nπ + (−1)<sup>n</sup>π/3'], 0,
                'sin²θ = sin²α gives θ = nπ ± α; here sin²α = 3/4 so α = π/3.'),

            Q('Trigonometry', 'The general solution of cos θ = −1 is:', ['θ = (2n + 1)π', 'θ = 2nπ', 'θ = nπ', 'θ = nπ + π/2'], 0,
                'Cosine equals −1 only at odd multiples of π.'),

            Q('Trigonometry', 'The general solution of sin 2θ = 1/2 is:', ['θ = nπ/2 + (−1)<sup>n</sup>π/12', 'θ = nπ + (−1)<sup>n</sup>π/6', 'θ = nπ/2 ± π/12', 'θ = 2nπ ± π/12'], 0,
                'Solve 2θ = nπ + (−1)<sup>n</sup>π/6 and then halve both sides.'),

            Q('Trigonometry', 'If 2 sin²θ = 3 cos θ and 0 ≤ θ ≤ π, then θ equals:', ['π/3', 'π/6', '2π/3', 'π/2'], 0,
                'The equation becomes 2cos²θ + 3cos θ − 2 = 0, so cos θ = 1/2 (rejecting −2), giving θ = π/3.'),

            /* ---------- Properties of triangles (11) ---------- */
            Q('Trigonometry', 'In any triangle ABC, a/sin A is equal to:', ['2R', 'R', 'R/2', '4R'], 0,
                'The extended sine rule states a/sin A = b/sin B = c/sin C = 2R, R being the circum-radius.'),

            Q('Trigonometry', 'In ΔABC, if a = 3, b = 4 and C = 60°, then c equals:', ['√13', '13', '5', '√37'], 0,
                'c² = 9 + 16 − 2(3)(4)cos60° = 25 − 12 = 13.'),

            Q('Trigonometry', 'In ΔABC with a = 7, b = 8, c = 9, the value of cos A is:', ['2/3', '1/3', '11/16', '3/4'], 0,
                'cos A = (b² + c² − a²)/(2bc) = (64 + 81 − 49)/144 = 96/144 = 2/3.'),

            Q('Trigonometry', 'The projection formula in ΔABC states that a equals:', ['b cos C + c cos B', 'b cos B + c cos C', 'b sin C + c sin B', 'b cos C − c cos B'], 0,
                'Dropping the perpendicular from A splits side a into the projections b cos C and c cos B.'),

            Q('Trigonometry', 'In ΔABC, if A = 30°, B = 45° and a = 2, then b equals:', ['2√2', '√2', '4√2', '2'], 0,
                'By the sine rule b = a sin B/sin A = 2 × (1/√2)/(1/2) = 2√2.'),

            Q('Trigonometry', 'In ΔABC, tan((A − B)/2) equals:', ['((a − b)/(a + b)) cot(C/2)', '((a + b)/(a − b)) cot(C/2)', '((a − b)/(a + b)) tan(C/2)', '((a − b)/(a + b)) cot C'], 0,
                'This is the tangent rule, also called the Napier analogy.'),

            Q('Trigonometry', 'In ΔABC, if a² = b² + c² − bc, then angle A is:', ['60°', '30°', '45°', '120°'], 0,
                'Comparing with the cosine rule gives 2bc cos A = bc, so cos A = 1/2 and A = 60°.'),

            Q('Trigonometry', 'If the sides of a triangle are in the ratio 3 : 5 : 7, the largest angle is:', ['120°', '90°', '60°', '150°'], 0,
                'cos of the largest angle = (9 + 25 − 49)/(2 × 3 × 5) = −1/2, so the angle is 120°.'),

            Q('Trigonometry', 'In ΔABC, if b = √3, c = 1 and A = 30°, then a equals:', ['1', '√2', '2', '√3'], 0,
                'a² = 3 + 1 − 2(√3)(1)cos30° = 4 − 3 = 1, so a = 1.'),

            Q('Trigonometry', 'In ΔABC, if A = 90°, then cos²A + cos²B + cos²C equals:', ['1', '0', '2', '3/2'], 0,
                'cos A = 0 and B + C = 90°, so cos²B + cos²C = cos²B + sin²B = 1.'),

            Q('Trigonometry', 'In ΔABC, if sin A : sin B : sin C = 3 : 4 : 5, the triangle is:', ['right-angled', 'equilateral', 'isosceles but not right-angled', 'obtuse-angled'], 0,
                'By the sine rule the sides are 3k, 4k, 5k, and 9 + 16 = 25, so the triangle is right-angled.'),

            /* ---------- Area, in-radius and circum-radius (7) ---------- */
            Q('Trigonometry', 'The area of a triangle with a = 3, b = 4 and included angle C = 30° is:', ['3 sq units', '6 sq units', '12 sq units', '3√3 sq units'], 0,
                'Δ = (1/2)ab sin C = (1/2)(3)(4)(1/2) = 3.'),

            Q('Trigonometry', 'The in-radius r of a triangle is given by:', ['Δ/s', 's/Δ', 'Δ/(2s)', '2Δ/s'], 0,
                'Area equals r times the semi-perimeter, so r = Δ/s.'),

            Q('Trigonometry', 'The area of an equilateral triangle of side 6 cm is:', ['9√3 cm²', '18√3 cm²', '36√3 cm²', '6√3 cm²'], 0,
                'Δ = (√3/4)a² = (√3/4)(36) = 9√3.'),

            Q('Trigonometry', 'The area of a triangle with sides 13, 14 and 15 is:', ['84 sq units', '82 sq units', '90 sq units', '78 sq units'], 0,
                'With s = 21, Heron gives Δ = √(21 × 8 × 7 × 6) = 84.'),

            Q('Trigonometry', 'For a triangle with sides 13, 14 and 15, the in-radius is:', ['4', '6', '8', '65/8'], 0,
                'r = Δ/s = 84/21 = 4.'),

            Q('Trigonometry', 'For a triangle with sides 13, 14 and 15, the circum-radius is:', ['65/8', '4', '8', '15/2'], 0,
                'R = abc/(4Δ) = (13 × 14 × 15)/(4 × 84) = 2730/336 = 65/8.'),

            Q('Trigonometry', 'The circum-radius of a right-angled triangle with sides 3, 4 and 5 is:', ['5/2', '5', '3/2', '2'], 0,
                'In a right triangle the hypotenuse is a diameter, so R = 5/2.'),

            /* ---------- Inverse trigonometric functions (9) ---------- */
            Q('Trigonometry', 'The principal value of sin<sup>−1</sup>(1/2) is:', ['π/6', 'π/3', '5π/6', '−π/6'], 0,
                'The principal range of sin<sup>−1</sup> is [−π/2, π/2], and sin(π/6) = 1/2.'),

            Q('Trigonometry', 'The principal value of cos<sup>−1</sup>(−1/2) is:', ['2π/3', 'π/3', '−π/3', '4π/3'], 0,
                'The principal range of cos<sup>−1</sup> is [0, π]; cos(2π/3) = −1/2.'),

            Q('Trigonometry', 'The principal value of tan<sup>−1</sup>(−1) is:', ['−π/4', '3π/4', 'π/4', '7π/4'], 0,
                'The principal range of tan<sup>−1</sup> is (−π/2, π/2), so the answer is −π/4.'),

            Q('Trigonometry', 'For −1 ≤ x ≤ 1, the value of sin<sup>−1</sup>x + cos<sup>−1</sup>x is:', ['π/2', 'π', '0', 'π/4'], 0,
                'The two angles are complementary for every admissible x.'),

            Q('Trigonometry', 'The value of sin<sup>−1</sup>(sin(2π/3)) is:', ['π/3', '2π/3', '−π/3', 'π/6'], 0,
                'Since 2π/3 is outside [−π/2, π/2], use sin(2π/3) = √3/2, whose principal inverse is π/3.'),

            Q('Trigonometry', 'The value of tan<sup>−1</sup>(1/2) + tan<sup>−1</sup>(1/3) is:', ['π/4', 'π/2', 'π/3', '3π/4'], 0,
                'The product (1/2)(1/3) &lt; 1, so the sum is tan<sup>−1</sup>[(1/2 + 1/3)/(1 − 1/6)] = tan<sup>−1</sup>1 = π/4.'),

            Q('Trigonometry', 'The principal value branch of cos<sup>−1</sup>x is:', ['[0, π]', '[−π/2, π/2]', '(−π/2, π/2)', '[0, π/2]'], 0,
                'Cosine is one-one and onto [−1, 1] exactly on [0, π].'),

            Q('Trigonometry', 'The value of cos(sin<sup>−1</sup>(3/5)) is:', ['4/5', '3/5', '5/4', '−4/5'], 0,
                'If sin θ = 3/5 with θ in [−π/2, π/2] then cos θ is positive and equals 4/5.'),

            Q('Trigonometry', 'The value of sin<sup>−1</sup>(3/5) + sin<sup>−1</sup>(4/5) is:', ['π/2', 'π/4', 'π', 'π/3'], 0,
                'If sin A = 3/5 then cos A = 4/5, so the second angle is π/2 − A and the sum is π/2.'),

            /* ---------- Heights and distances (7) ---------- */
            Q('Trigonometry', 'The angle of elevation of the top of a tower from a point 30√3 m away from its foot is 30°. The height of the tower is:', ['30 m', '30√3 m', '10√3 m', '60 m'], 0,
                'h = 30√3 × tan 30° = 30√3/√3 = 30 m.'),

            Q('Trigonometry', 'A vertical pole 10 m high casts a shadow 10√3 m long. The angle of elevation of the sun is:', ['30°', '45°', '60°', '15°'], 0,
                'tan θ = 10/(10√3) = 1/√3, so θ = 30°.'),

            Q('Trigonometry', 'From a point 50 m from the foot of a tower the elevation of its top is 45°. The height of the tower is:', ['50 m', '50√3 m', '25 m', '100 m'], 0,
                'With a 45° elevation the height equals the horizontal distance, i.e. 50 m.'),

            Q('Trigonometry', 'A 10 m ladder leans against a wall making 60° with the ground. The height reached on the wall is:', ['5√3 m', '5 m', '10√3 m', '10/√3 m'], 0,
                'Height = 10 sin 60° = 10 × √3/2 = 5√3 m.'),

            Q('Trigonometry', 'From the top of a 100 m tower the angle of depression of a point on the ground is 60°. The distance of the point from the foot of the tower is:', ['100/√3 m', '100√3 m', '100 m', '50√3 m'], 0,
                'tan 60° = 100/d, so d = 100/√3 m.'),

            Q('Trigonometry', 'The angle of elevation of the top of a tower is 30° from a point on the ground; on walking 40 m towards the tower it becomes 60°. The height of the tower is:', ['20√3 m', '40√3 m', '20 m', '60 m'], 0,
                'h√3 − h/√3 = 40 gives 2h/√3 = 40, so h = 20√3 m.'),

            Q('Trigonometry', 'A kite is flying with 100 m of taut string inclined at 60° to the horizontal. The height of the kite above the ground is:', ['50√3 m', '50 m', '100√3 m', '100/√3 m'], 0,
                'Height = 100 sin 60° = 50√3 m.')
        ]
    });
})();
