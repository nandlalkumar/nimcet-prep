/* ===========================================================
   NIMCET Prep 2027 — Chapter test: Vectors (Mathematics)
   100 original pattern-based questions covering every topic
   the official syllabus lists for this unit.
   =========================================================== */
(function () {
    const App = window.NIMCET;
    const Q = (topic, q, a, c, why) => ({ section: 'math', topic, q, a, c, why });

    App.registerChapterTest({
        section: 'math',
        unit: 'vectors',
        durationMin: 100,
        blurb: 'Position vectors, components, dot and cross products, triple products and their geometrical and mechanical applications across 100 questions.',
        questions: [

            /* ---------- Position vectors, addition, subtraction, scalar multiplication (1-10) ---------- */

            Q('Vectors', 'If the position vectors of A and B are 2i + 3j − k and 5i − j + 2k respectively, then AB is:',
                ['3i − 4j + 3k', '7i + 2j + k', '−3i + 4j − 3k', '3i + 4j + 3k'], 0,
                'AB = position vector of B − position vector of A = (5−2)i + (−1−3)j + (2+1)k = 3i − 4j + 3k.'),

            Q('Vectors', 'If a = 2i − j + 3k and b = i + 4j − 2k, then a + b equals:',
                ['3i + 3j + k', 'i − 5j + 5k', '3i − 3j + k', '3i + 3j + 5k'], 0,
                'Add corresponding components: (2+1)i + (−1+4)j + (3−2)k = 3i + 3j + k.'),

            Q('Vectors', 'If a = 3i + 2j − k and b = i − j + 2k, then a − 2b equals:',
                ['i + 4j − 5k', 'i + 4j + 3k', '5i + 4j − 5k', 'i − 4j − 5k'], 0,
                '2b = 2i − 2j + 4k, so a − 2b = (3−2)i + (2+2)j + (−1−4)k = i + 4j − 5k.'),

            Q('Vectors', 'If the position vector of a point P is 4i − 3j, then the distance of P from the origin is:',
                ['5', '7', '1', '25'], 0,
                '|OP| = √(4² + 3²) = √25 = 5.'),

            Q('Vectors', 'If a + b + c = 0 with a = i + 2j and b = 3i − j + k, then c equals:',
                ['−4i − j − k', '4i + j + k', '−4i + j − k', '−2i − j − k'], 0,
                'c = −(a + b) = −(4i + j + k) = −4i − j − k.'),

            Q('Vectors', 'For any two vectors a and b, |a + b| = |a − b| holds if and only if:',
                ['a · b = 0', 'a × b = 0', '|a| = |b|', 'a = b'], 0,
                'Squaring both sides gives 4(a · b) = 0, i.e. the vectors are perpendicular.'),

            Q('Vectors', 'If ABCD is a parallelogram, then AB + AD equals:',
                ['AC', 'BD', 'DB', 'CA'], 0,
                'By the parallelogram law the sum of the adjacent side vectors is the diagonal AC.'),

            Q('Vectors', 'In a triangle ABC, AB + BC + CA equals:',
                ['0', '2AB', 'AC', '2AC'], 0,
                'The three vectors form a closed circuit, so their sum is the zero vector.'),

            Q('Vectors', 'If the position vector of A is 3i − 2j + k and B is the origin, then |AB| is:',
                ['√14', '√13', '6', '14'], 0,
                '|AB| = √(3² + 2² + 1²) = √14.'),

            Q('Vectors', 'If a = i + j, b = j + k and c = k + i, then a + b + c equals:',
                ['2(i + j + k)', 'i + j + k', '3(i + j + k)', '0'], 0,
                'Each of i, j, k appears exactly twice, so the sum is 2i + 2j + 2k.'),

            /* ---------- Magnitude, unit vectors, collinearity, coplanarity (11-22) ---------- */

            Q('Vectors', 'The unit vector in the direction of 6i + 2j − 3k is:',
                ['(6i + 2j − 3k)/7', '(6i + 2j − 3k)/√7', '(6i + 2j − 3k)/49', '(6i + 2j − 3k)/11'], 0,
                'Magnitude = √(36 + 4 + 9) = 7, so the unit vector is the vector divided by 7.'),

            Q('Vectors', 'The magnitude of the vector 2i − 3j + 6k is:',
                ['7', '5', '11', '√11'], 0,
                '√(4 + 9 + 36) = √49 = 7.'),

            Q('Vectors', 'A vector of magnitude 10 in the direction of 3i + 4j is:',
                ['6i + 8j', '30i + 40j', '3i + 4j', '5i + 5j'], 0,
                'The unit vector is (3i + 4j)/5; multiplying by 10 gives 6i + 8j.'),

            Q('Vectors', 'If |a| = 3, |b| = 4 and a ⊥ b, then |a + b| equals:',
                ['5', '7', '1', '12'], 0,
                '|a + b|² = 9 + 16 + 0 = 25, so |a + b| = 5.'),

            Q('Vectors', 'The vectors 2i − 3j + 4k and −4i + 6j − 8k are:',
                ['Collinear and oppositely directed', 'Perpendicular', 'Collinear and similarly directed', 'Neither parallel nor perpendicular'], 0,
                'The second vector is −2 times the first, so they are parallel with opposite sense.'),

            Q('Vectors', 'If the vectors 3i + λj + 6k and i + 2j + 2k are parallel, then λ equals:',
                ['6', '3', '2', '4'], 0,
                'Ratios must match: 3/1 = λ/2 = 6/2 = 3, hence λ = 6.'),

            Q('Vectors', 'The points with position vectors i + 2j, 3i + 4j and 5i + 6j are:',
                ['Collinear', 'Vertices of a right triangle', 'Vertices of an equilateral triangle', 'Non-coplanar'], 0,
                'AB = 2i + 2j and BC = 2i + 2j are equal, hence the three points lie on one line.'),

            Q('Vectors', 'A unit vector perpendicular to the xy-plane is:',
                ['k', 'i', 'j', '(i + j)/√2'], 0,
                'The z-axis direction k is normal to the xy-plane and already has unit length.'),

            Q('Vectors', 'If |a| = 5, |b| = 12 and |a + b| = 13, then |a − b| equals:',
                ['13', '7', '17', '5'], 0,
                '|a + b| = 13 forces a · b = 0; then |a − b|² = 25 + 144 = 169, so |a − b| = 13.'),

            Q('Vectors', 'The direction of the vector −i − j − k makes it a:',
                ['Vector of magnitude √3', 'Unit vector', 'Zero vector', 'Vector of magnitude 3'], 0,
                '√(1 + 1 + 1) = √3.'),

            Q('Vectors', 'Three vectors a, b, c are coplanar if and only if:',
                ['[a b c] = 0', 'a · b = 0', 'a × b = 0', '|a| = |b| = |c|'], 0,
                'Vanishing of the scalar triple product is the standard coplanarity test.'),

            Q('Vectors', 'If a and b are unit vectors with |a + b| = √3, then |a − b| equals:',
                ['1', '√3', '2', '0'], 0,
                '|a+b|² + |a−b|² = 2(|a|² + |b|²) = 4, so |a−b|² = 4 − 3 = 1.'),

            /* ---------- Components, direction cosines and direction ratios (23-32) ---------- */

            Q('Vectors', 'The direction cosines of the vector 2i + 2j + k are:',
                ['2/3, 2/3, 1/3', '2, 2, 1', '1/3, 1/3, 2/3', '2/9, 2/9, 1/9'], 0,
                'Magnitude = 3, so the direction cosines are the components divided by 3.'),

            Q('Vectors', 'If l, m, n are direction cosines of a line, then l² + m² + n² equals:',
                ['1', '0', '3', '2'], 0,
                'Direction cosines are components of a unit vector, so the sum of their squares is 1.'),

            Q('Vectors', 'The direction ratios of the line joining (1, 2, 3) and (4, 6, 3) are:',
                ['3, 4, 0', '5, 8, 6', '3, 4, 6', '1, 2, 3'], 0,
                'Subtract coordinates: (4−1, 6−2, 3−3) = (3, 4, 0).'),

            Q('Vectors', 'A line makes angles 60° and 45° with the x- and y-axes. Its direction cosine with the z-axis has magnitude:',
                ['1/2', '√3/2', '1/√2', '1'], 0,
                'l = 1/2, m = 1/√2, so n² = 1 − 1/4 − 1/2 = 1/4 and |n| = 1/2.'),

            Q('Vectors', 'If the direction ratios of a vector are 1, 2, 2, then its direction cosines are:',
                ['1/3, 2/3, 2/3', '1, 2, 2', '1/5, 2/5, 2/5', '1/9, 2/9, 2/9'], 0,
                'Divide the ratios by √(1 + 4 + 4) = 3.'),

            Q('Vectors', 'A vector makes equal acute angles with all three axes. Its direction cosines are:',
                ['1/√3, 1/√3, 1/√3', '1/3, 1/3, 1/3', '1, 1, 1', '1/√2, 1/√2, 1/√2'], 0,
                'With l = m = n and l² + m² + n² = 1, we get l = 1/√3.'),

            Q('Vectors', 'If a vector has direction cosines l, m, n and magnitude 6, its components are:',
                ['6l, 6m, 6n', 'l/6, m/6, n/6', '6l², 6m², 6n²', 'l, m, n'], 0,
                'A vector equals its magnitude times the unit vector whose components are the direction cosines.'),

            Q('Vectors', 'The angle between the vector i + j + k and the z-axis satisfies cos θ =',
                ['1/√3', '1/3', '√3', '1/√2'], 0,
                'cos θ = (a · k)/(|a||k|) = 1/√3.'),

            Q('Vectors', 'The direction cosines of the y-axis are:',
                ['0, 1, 0', '1, 0, 0', '0, 0, 1', '1, 1, 1'], 0,
                'The y-axis has unit vector j, whose components are (0, 1, 0).'),

            Q('Vectors', 'If a line has direction ratios 2, −1, 2, then a unit vector along it is:',
                ['(2i − j + 2k)/3', '(2i − j + 2k)/9', '(2i − j + 2k)/√5', '2i − j + 2k'], 0,
                'Magnitude = √(4 + 1 + 4) = 3; divide the vector by 3.'),

            /* ---------- Section formula, midpoint, centroid (33-38) ---------- */

            Q('Vectors', 'The position vector of the midpoint of the segment joining points with position vectors a and b is:',
                ['(a + b)/2', 'a + b', '(a − b)/2', '(b − a)/2'], 0,
                'The midpoint divides the segment in the ratio 1 : 1, giving (a + b)/2.'),

            Q('Vectors', 'The point dividing the join of a = 2i + j and b = 5i + 7j internally in the ratio 1 : 2 has position vector:',
                ['3i + 3j', '4i + 5j', '3i + 5j', '7i + 8j'], 0,
                '(1·b + 2·a)/3 = (5i + 7j + 4i + 2j)/3 = (9i + 9j)/3 = 3i + 3j.'),

            Q('Vectors', 'The centroid of the triangle with vertices having position vectors a, b, c is:',
                ['(a + b + c)/3', '(a + b + c)/2', 'a + b + c', '(a + b − c)/3'], 0,
                'The centroid is the average of the three vertex position vectors.'),

            Q('Vectors', 'The centroid of the triangle with vertices (1, 2, 3), (2, −1, 0) and (3, 2, 3) has position vector:',
                ['2i + j + 2k', '6i + 3j + 6k', '2i + j + k', '3i + j + 2k'], 0,
                'Average each coordinate: (6/3, 3/3, 6/3) = (2, 1, 2).'),

            Q('Vectors', 'The point dividing the join of i + 2j + 3k and 4i + 5j + 6k externally in the ratio 2 : 1 has position vector:',
                ['7i + 8j + 9k', '3i + 4j + 5k', '9i + 12j + 15k', '5i + 7j + 9k'], 0,
                'External division: (2b − 1a)/(2 − 1) = (8i + 10j + 12k) − (i + 2j + 3k) = 7i + 8j + 9k.'),

            Q('Vectors', 'If D is the midpoint of BC in triangle ABC, then AB + AC equals:',
                ['2AD', 'AD', '3AD', 'AD/2'], 0,
                'AB + AC = (AD + DB) + (AD + DC) = 2AD since DB + DC = 0.'),

            /* ---------- Dot product: definition, angle, perpendicularity, projection (39-60) ---------- */

            Q('Vectors', 'If a = 2i + 3j − k and b = i − 2j + 4k, then a · b equals:',
                ['−8', '8', '0', '−4'], 0,
                '2(1) + 3(−2) + (−1)(4) = 2 − 6 − 4 = −8.'),

            Q('Vectors', 'If a = i + 2j + 3k and b = 3i + 2j + k, then a · b equals:',
                ['10', '14', '6', '12'], 0,
                '1(3) + 2(2) + 3(1) = 3 + 4 + 3 = 10.'),

            Q('Vectors', 'The value of i · j + j · k + k · i is:',
                ['0', '1', '3', '−1'], 0,
                'Distinct mutually perpendicular unit vectors have zero dot product.'),

            Q('Vectors', 'The value of i · i + j · j + k · k is:',
                ['3', '0', '1', '−3'], 0,
                'Each unit vector dotted with itself gives 1, so the sum is 3.'),

            Q('Vectors', 'If a · b = 0 and neither vector is zero, then the angle between them is:',
                ['90°', '0°', '180°', '45°'], 0,
                'a · b = |a||b|cos θ = 0 forces cos θ = 0, i.e. θ = 90°.'),

            Q('Vectors', 'The vectors 2i + 3j + k and i − 2j + 4k are:',
                ['Perpendicular', 'Parallel', 'Equal', 'Inclined at 60°'], 0,
                'Dot product = 2 − 6 + 4 = 0, so they are perpendicular.'),

            Q('Vectors', 'If the vectors λi + 2j + k and 3i − j + 2k are perpendicular, then λ equals:',
                ['0', '1', '2', '−1'], 0,
                '3λ − 2 + 2 = 0 gives 3λ = 0, so λ = 0.'),

            Q('Vectors', 'If a = 2i + λj + k is perpendicular to b = i − 2j + 3k, then λ equals:',
                ['5/2', '−5/2', '2/5', '3'], 0,
                '2 − 2λ + 3 = 0 gives 2λ = 5, so λ = 5/2.'),

            Q('Vectors', 'The angle between the vectors i + j and j + k is:',
                ['60°', '30°', '45°', '90°'], 0,
                'cos θ = 1/(√2·√2) = 1/2, so θ = 60°.'),

            Q('Vectors', 'The angle between i − j and i + j is:',
                ['90°', '45°', '60°', '0°'], 0,
                'Their dot product is 1 − 1 = 0, so the vectors are perpendicular.'),

            Q('Vectors', 'If |a| = 2, |b| = 3 and the angle between them is 60°, then a · b equals:',
                ['3', '6', '3√3', '1.5'], 0,
                'a · b = 2 × 3 × cos 60° = 6 × 1/2 = 3.'),

            Q('Vectors', 'If |a| = 4, |b| = 5 and a · b = 10, then the angle between a and b is:',
                ['60°', '30°', '45°', '120°'], 0,
                'cos θ = 10/20 = 1/2, hence θ = 60°.'),

            Q('Vectors', 'The projection of a = 2i + 3j + 2k on b = i + 2j + k is:',
                ['10/√6', '10/6', '√6/10', '10'], 0,
                'Projection = (a · b)/|b| = (2 + 6 + 2)/√6 = 10/√6.'),

            Q('Vectors', 'The projection of i + 3j + 7k on 7i − j + 8k is:',
                ['60/√114', '60/114', '√114/60', '60'], 0,
                'a · b = 7 − 3 + 56 = 60 and |b| = √(49 + 1 + 64) = √114.'),

            Q('Vectors', 'The projection of the vector 3i + 4k on the x-axis is:',
                ['3', '4', '5', '0'], 0,
                'Projection on i is (3i + 4k) · i = 3.'),

            Q('Vectors', 'For unit vectors a and b, (a + b) · (a − b) equals:',
                ['0', '2', '1', '−2'], 0,
                'The expression simplifies to |a|² − |b|² = 1 − 1 = 0.'),

            Q('Vectors', 'If |a + b|² = |a|² + |b|², then a and b are:',
                ['Perpendicular', 'Parallel', 'Equal', 'Anti-parallel'], 0,
                'Expanding gives 2(a · b) = 0, so the vectors are orthogonal.'),

            Q('Vectors', 'If a and b are unit vectors inclined at 60°, then |a − b| equals:',
                ['1', '√3', '√2', '2'], 0,
                '|a−b|² = 1 + 1 − 2(1/2) = 1, so |a − b| = 1.'),

            Q('Vectors', 'If |a| = 3, |b| = 4 and a · b = 6, then |a + b| equals:',
                ['√37', '√13', '7', '√25'], 0,
                '|a+b|² = 9 + 16 + 12 = 37.'),

            Q('Vectors', 'The value of (2i − 3j + k) · (i + j + k) is:',
                ['0', '2', '−2', '6'], 0,
                '2 − 3 + 1 = 0.'),

            Q('Vectors', 'If a · b = |a × b|, then the angle between a and b is:',
                ['45°', '30°', '60°', '90°'], 0,
                'cos θ = sin θ gives tan θ = 1, hence θ = 45°.'),

            Q('Vectors', 'If a, b, c are unit vectors with a + b + c = 0, then a · b + b · c + c · a equals:',
                ['−3/2', '3/2', '0', '−1'], 0,
                '0 = |a+b+c|² = 3 + 2(a·b + b·c + c·a), so the sum is −3/2.'),

            /* ---------- Cross product (61-80) ---------- */

            Q('Vectors', 'If a = i + j + k and b = i + j, then a × b equals:',
                ['−i + j', 'i − j', 'i + j', 'k'], 0,
                'Determinant expansion gives (1·0 − 1·1)i − (1·0 − 1·1)j + (1·1 − 1·1)k = −i + j.'),

            Q('Vectors', 'The value of i × j is:',
                ['k', '−k', 'j', '0'], 0,
                'By the right-handed convention i × j = k.'),

            Q('Vectors', 'The value of j × i is:',
                ['−k', 'k', 'i', '0'], 0,
                'The cross product is anti-commutative, so j × i = −(i × j) = −k.'),

            Q('Vectors', 'The value of k × i is:',
                ['j', '−j', 'i', '0'], 0,
                'Cyclic order i → j → k → i gives k × i = j.'),

            Q('Vectors', 'For any vector a, a × a equals:',
                ['0', '|a|²', '1', '2a'], 0,
                'The angle between a vector and itself is zero, so the cross product vanishes.'),

            Q('Vectors', 'If |a| = 3, |b| = 4 and the angle between them is 30°, then |a × b| equals:',
                ['6', '12', '6√3', '3'], 0,
                '|a × b| = 3 × 4 × sin 30° = 12 × 1/2 = 6.'),

            Q('Vectors', 'If a × b = 0 with a, b non-zero, then a and b are:',
                ['Parallel', 'Perpendicular', 'Equal in magnitude', 'Coplanar with k'], 0,
                'sin θ = 0 gives θ = 0° or 180°, i.e. the vectors are parallel.'),

            Q('Vectors', 'If |a| = 5, |b| = 2 and a · b = 6, then |a × b| equals:',
                ['8', '6', '10', '√61'], 0,
                '|a×b|² = |a|²|b|² − (a·b)² = 100 − 36 = 64, so |a × b| = 8.'),

            Q('Vectors', 'A vector perpendicular to both i + j and j + k is:',
                ['i − j + k', 'i + j + k', 'i + j − k', 'i − j − k'], 0,
                '(i + j) × (j + k) = i − j + k by determinant expansion.'),

            Q('Vectors', 'The area of the parallelogram whose adjacent sides are i + 2j and 3j + k is:',
                ['√14', '√11', '7', '√6'], 0,
                'Cross product = 2i − j + 3k, whose magnitude is √(4 + 1 + 9) = √14.'),

            Q('Vectors', 'The area of the triangle with adjacent sides a and b is:',
                ['½|a × b|', '|a × b|', '½(a · b)', '2|a × b|'], 0,
                'The triangle is half of the parallelogram spanned by a and b.'),

            Q('Vectors', 'The area of the triangle whose two sides are 2i and 3j is:',
                ['3', '6', '1.5', '12'], 0,
                '|2i × 3j| = 6, so the triangle area is 6/2 = 3.'),

            Q('Vectors', 'The area of the parallelogram with diagonals d<sub>1</sub> and d<sub>2</sub> is:',
                ['½|d<sub>1</sub> × d<sub>2</sub>|', '|d<sub>1</sub> × d<sub>2</sub>|', '½(d<sub>1</sub> · d<sub>2</sub>)', '2|d<sub>1</sub> × d<sub>2</sub>|'], 0,
                'For a parallelogram the area equals half the magnitude of the cross product of the diagonals.'),

            Q('Vectors', 'A unit vector perpendicular to both i + j and i − j is:',
                ['k', 'i', 'j', '(i + j)/√2'], 0,
                '(i + j) × (i − j) = −2k, whose unit vector is ±k; k is the listed choice.'),

            Q('Vectors', 'If a = 2i − j + k and b = i + j − k, then a × b equals:',
                ['3j + 3k', '3i + 3k', '3i − 3j', '−3j − 3k'], 0,
                'Expanding the determinant gives (1−1)i − (−2−1)j + (2+1)k = 0i + 3j + 3k.'),

            Q('Vectors', 'The area of the triangle with vertices A(0,0,0), B(1,2,3) and C(3,2,1) is:',
                ['2√6', '4√6', '√6', '8√6'], 0,
                'AB × AC = −4i + 8j − 4k, whose magnitude is √96 = 4√6; half of this is 2√6.'),

            Q('Vectors', 'For vectors a and b, |a × b|² + (a · b)² equals:',
                ['|a|²|b|²', '|a|² + |b|²', '2|a|²|b|²', '0'], 0,
                'This is the Lagrange identity, following from sin²θ + cos²θ = 1.'),

            Q('Vectors', 'If a × b = c × b with b ≠ 0, then:',
                ['a − c is parallel to b', 'a = c always', 'a ⊥ c', 'a + c = 0'], 0,
                '(a − c) × b = 0 means a − c is parallel to b (or zero).'),

            Q('Vectors', 'The magnitude of (3i) × (4j) is:',
                ['12', '7', '0', '5'], 0,
                'i × j = k, so the product is 12k with magnitude 12.'),

            Q('Vectors', 'If a and b are unit vectors inclined at 30°, then |a × b| equals:',
                ['1/2', '√3/2', '1', '2'], 0,
                '|a × b| = 1 × 1 × sin 30° = 1/2.'),

            /* ---------- Scalar triple product, volume, coplanarity (81-90) ---------- */

            Q('Vectors', 'The scalar triple product [i j k] equals:',
                ['1', '0', '−1', '3'], 0,
                'i · (j × k) = i · i = 1.'),

            Q('Vectors', 'If any two of the three vectors in [a b c] are equal, the scalar triple product is:',
                ['0', '1', '|a|²', 'Undefined'], 0,
                'The corresponding determinant has two identical rows, so its value is zero.'),

            Q('Vectors', 'The volume of the parallelepiped with coterminous edges a, b, c is:',
                ['|[a b c]|', '½|[a b c]|', '⅓|[a b c]|', '|a||b||c|'], 0,
                'The volume equals the absolute value of the scalar triple product.'),

            Q('Vectors', 'The volume of the parallelepiped with edges 2i, 3j and 4k is:',
                ['24', '9', '12', '48'], 0,
                '[2i 3j 4k] = 2 × 3 × 4 = 24.'),

            Q('Vectors', 'The vectors i + j, j + k and λi + k are coplanar if λ equals:',
                ['−1', '1', '0', '2'], 0,
                'The determinant of the components expands to 1(1) − 1(0 − λ) + 0 = 1 + λ; setting it to zero gives λ = −1.'),

            Q('Vectors', 'If [a b c] = 0 and none of a, b, c is zero, then the three vectors are:',
                ['Coplanar', 'Mutually perpendicular', 'Unit vectors', 'Equal'], 0,
                'A vanishing scalar triple product is exactly the coplanarity condition.'),

            Q('Vectors', 'The value of [a b c] when a = i, b = j and c = i + j is:',
                ['0', '1', '−1', '2'], 0,
                'c lies in the plane of a and b, so the three vectors are coplanar and the product is 0.'),

            Q('Vectors', 'The scalar triple product satisfies [a b c] =',
                ['[b c a]', '[b a c]', '−[c a b]', '[a c b]'], 0,
                'Cyclic permutation leaves the scalar triple product unchanged.'),

            Q('Vectors', 'The volume of the tetrahedron with coterminous edges a, b, c is:',
                ['(1/6)|[a b c]|', '(1/3)|[a b c]|', '(1/2)|[a b c]|', '|[a b c]|'], 0,
                'A tetrahedron occupies one-sixth of the corresponding parallelepiped.'),

            Q('Vectors', 'The volume of the tetrahedron with edges 3i, 2j and k from one vertex is:',
                ['1', '6', '3', '2'], 0,
                '[3i 2j k] = 6, and the tetrahedron volume is 6/6 = 1.'),

            /* ---------- Vector triple product (91-94) ---------- */

            Q('Vectors', 'The vector triple product a × (b × c) equals:',
                ['(a · c)b − (a · b)c', '(a · b)c − (a · c)b', '(a × b) × c', '(a · b)(a · c)'], 0,
                'This is the standard BAC−CAB expansion.'),

            Q('Vectors', 'The value of i × (i × j) is:',
                ['−j', 'j', 'k', '0'], 0,
                'i × j = k and i × k = −j.'),

            Q('Vectors', 'The vector a × (b × c) is always:',
                ['Coplanar with b and c', 'Parallel to a', 'Perpendicular to b', 'Zero'], 0,
                'The expansion is a linear combination of b and c, so it lies in their plane.'),

            Q('Vectors', 'The value of i × (j × k) + j × (k × i) + k × (i × j) is:',
                ['0', 'i + j + k', '3(i + j + k)', 'i'], 0,
                'Each term expands to zero, e.g. i × (j × k) = i × i = 0.'),

            /* ---------- Mechanics: work done, moment of a force (95-100) ---------- */

            Q('Vectors', 'The work done by a constant force F in producing a displacement d is:',
                ['F · d', 'F × d', '|F||d|', '½ F · d'], 0,
                'Work is the scalar product of force and displacement.'),

            Q('Vectors', 'A force F = 3i + 2j − k acts through a displacement d = i + j + k. The work done is:',
                ['4 units', '6 units', '2 units', '5 units'], 0,
                'W = F · d = 3 + 2 − 1 = 4.'),

            Q('Vectors', 'A force 2i + 3j moves a particle from (1, 0) to (4, 4). The work done is:',
                ['18 units', '12 units', '6 units', '24 units'], 0,
                'Displacement = 3i + 4j, so W = 6 + 12 = 18.'),

            Q('Vectors', 'The moment of a force F about a point, when r is the position vector of the point of application relative to that point, is:',
                ['r × F', 'r · F', 'F × r', '|r||F|'], 0,
                'The moment (torque) is the cross product r × F, taken in that order.'),

            Q('Vectors', 'A force F = 2i + j acts at the point with position vector r = i. The moment of F about the origin is:',
                ['k', '−k', '2k', '0'], 0,
                'r × F = i × (2i + j) = i × j = k.'),

            Q('Vectors', 'A force F = i + 2j + 3k acts at the point (1, 1, 1). The magnitude of its moment about the origin is:',
                ['√6', '√14', '2√2', '6'], 0,
                'r × F = (3 − 2)i − (3 − 1)j + (2 − 1)k = i − 2j + k, so the magnitude is √(1 + 4 + 1) = √6.')

        ]
    });
})();
