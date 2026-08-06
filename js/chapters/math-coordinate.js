/* ===========================================================
   NIMCET Prep 2027 — Chapter test: Coordinate Geometry
   100 original pattern-based questions covering every topic
   the official syllabus lists for this unit.
   =========================================================== */
(function () {
    const App = window.NIMCET;
    const Q = (topic, q, a, c, why) => ({ section: 'math', topic, q, a, c, why });

    App.registerChapterTest({
        section: 'math',
        unit: 'coordinate',
        durationMin: 100,
        blurb: 'Straight lines, circles, parabolas, ellipses and hyperbolas across 100 questions — formula-heavy, highly predictable and the best effort-to-marks ratio in the paper.',
        questions: [

            /* ---------- Distance, section formula, centroid, area ---------- */
            Q('Coordinate Geometry', 'The distance between the points (2, 3) and (5, 7) is:', ['5', '7', '25', '√7'], 0,
                'Distance = √((5 − 2)² + (7 − 3)²) = √(9 + 16) = √25 = 5.'),

            Q('Coordinate Geometry', 'The distance of the point (−6, 8) from the origin is:', ['10', '14', '2', '√14'], 0,
                'Distance from origin = √(x² + y²) = √(36 + 64) = √100 = 10.'),

            Q('Coordinate Geometry', 'The mid-point of the segment joining (3, −4) and (−5, 6) is:', ['(−1, 1)', '(1, −1)', '(−2, 2)', '(4, 5)'], 0,
                'Mid-point = ((3 − 5)/2, (−4 + 6)/2) = (−1, 1).'),

            Q('Coordinate Geometry', 'The point which divides the join of (1, 2) and (4, 5) internally in the ratio 2 : 1 is:', ['(3, 4)', '(2, 3)', '(5/2, 7/2)', '(7, 8)'], 0,
                'Section formula: ((2·4 + 1·1)/3, (2·5 + 1·2)/3) = (9/3, 12/3) = (3, 4).'),

            Q('Coordinate Geometry', 'The point dividing the join of (2, 1) and (5, 7) externally in the ratio 2 : 1 is:', ['(8, 13)', '(4, 5)', '(−1, −5)', '(3, 3)'], 0,
                'External division: ((2·5 − 1·2)/(2 − 1), (2·7 − 1·1)/(2 − 1)) = (8, 13).'),

            Q('Coordinate Geometry', 'The centroid of the triangle with vertices (1, 2), (3, −4) and (5, 8) is:', ['(3, 2)', '(2, 3)', '(9, 6)', '(3, 3)'], 0,
                'Centroid = ((1 + 3 + 5)/3, (2 − 4 + 8)/3) = (3, 2).'),

            Q('Coordinate Geometry', 'The area of the triangle with vertices (0, 0), (4, 0) and (0, 6) is:', ['12 sq units', '24 sq units', '10 sq units', '6 sq units'], 0,
                'Right triangle on the axes: area = ½ × 4 × 6 = 12.'),

            Q('Coordinate Geometry', 'The area of the triangle whose vertices are (2, 3), (4, 7) and (6, 3) is:', ['8 sq units', '16 sq units', '4 sq units', '12 sq units'], 0,
                'Area = ½|2(7 − 3) + 4(3 − 3) + 6(3 − 7)| = ½|8 − 24| = 8.'),

            Q('Coordinate Geometry', 'If the points (2, 3), (4, k) and (6, −3) are collinear, then k equals:', ['0', '3', '−3', '1'], 0,
                'Equal slopes: (k − 3)/2 = (−3 − k)/2 ⇒ k − 3 = −3 − k ⇒ k = 0.'),

            Q('Coordinate Geometry', 'The incentre of the triangle with vertices (0, 0), (3, 0) and (0, 4) is:', ['(1, 1)', '(1, 4/3)', '(3/2, 2)', '(2, 2)'], 0,
                'Sides opposite the vertices are 5, 4, 3; incentre = (5·0 + 4·3 + 3·0)/12, (5·0 + 4·0 + 3·4)/12 = (1, 1).'),

            Q('Coordinate Geometry', 'Two vertices of a triangle are (1, 2) and (3, 4). If its centroid is (3, 3), the third vertex is:', ['(5, 3)', '(3, 5)', '(5, 4)', '(4, 3)'], 0,
                'Sum of x-coordinates = 9 ⇒ x = 5; sum of y-coordinates = 9 ⇒ y = 3.'),

            Q('Coordinate Geometry', 'The point on the x-axis which is equidistant from (2, −5) and (−2, 9) is:', ['(−7, 0)', '(7, 0)', '(0, −7)', '(−3, 0)'], 0,
                'Take (x, 0): (x − 2)² + 25 = (x + 2)² + 81 ⇒ −8x = 56 ⇒ x = −7.'),

            /* ---------- Locus ---------- */
            Q('Coordinate Geometry', 'The locus of a point which is equidistant from (1, 2) and (3, 4) is:', ['x + y − 5 = 0', 'x − y + 5 = 0', 'x + y + 5 = 0', '2x + 2y − 5 = 0'], 0,
                'Equating squared distances gives 4x + 4y − 20 = 0, i.e. x + y − 5 = 0 (the perpendicular bisector).'),

            Q('Coordinate Geometry', 'The locus of a point whose distance from the origin is always 5 units is:', ['x² + y² = 25', 'x² + y² = 5', 'x + y = 5', 'x² − y² = 25'], 0,
                '√(x² + y²) = 5 ⇒ x² + y² = 25, a circle of radius 5 centred at the origin.'),

            Q('Coordinate Geometry', 'A point moves so that its distance from (2, 0) is twice its distance from the y-axis. Its locus is:', ['3x² − y² + 4x − 4 = 0', '3x² + y² − 4x + 4 = 0', 'x² − 3y² + 4x − 4 = 0', '3x² − y² − 4x + 4 = 0'], 0,
                '(x − 2)² + y² = 4x² ⇒ x² − 4x + 4 + y² = 4x² ⇒ 3x² − y² + 4x − 4 = 0.'),

            Q('Coordinate Geometry', 'The locus of the mid-point of the segment joining the origin to a moving point on the circle x² + y² = 16 is:', ['x² + y² = 4', 'x² + y² = 8', 'x² + y² = 16', 'x² + y² = 2'], 0,
                'If the mid-point is (h, k) then the point is (2h, 2k): 4h² + 4k² = 16 ⇒ h² + k² = 4.'),

            Q('Coordinate Geometry', 'A point moves so that its distance from the x-axis equals its distance from the point (0, 2). Its locus is:', ['x² = 4(y − 1)', 'x² = 4(y + 1)', 'y² = 4(x − 1)', 'x² = 2(y − 1)'], 0,
                'y² = x² + (y − 2)² ⇒ 0 = x² − 4y + 4 ⇒ x² = 4(y − 1), a parabola.'),

            /* ---------- Straight lines: all standard forms ---------- */
            Q('Coordinate Geometry', 'The slope of the line joining (2, 3) and (4, 7) is:', ['2', '1/2', '−2', '5/3'], 0,
                'Slope = (7 − 3)/(4 − 2) = 4/2 = 2.'),

            Q('Coordinate Geometry', 'The equation of the line with slope 3 and y-intercept −2 is:', ['3x − y − 2 = 0', '3x − y + 2 = 0', 'x − 3y − 2 = 0', '3x + y − 2 = 0'], 0,
                'Slope-intercept form y = mx + c gives y = 3x − 2, i.e. 3x − y − 2 = 0.'),

            Q('Coordinate Geometry', 'The equation of the line passing through (1, 2) with slope 4 is:', ['4x − y − 2 = 0', '4x − y + 2 = 0', 'x − 4y + 7 = 0', '4x + y − 6 = 0'], 0,
                'Point-slope form: y − 2 = 4(x − 1) ⇒ 4x − y − 2 = 0.'),

            Q('Coordinate Geometry', 'The equation of the line through the points (2, 3) and (4, 7) is:', ['2x − y − 1 = 0', '2x − y + 1 = 0', 'x − 2y + 4 = 0', '2x + y − 7 = 0'], 0,
                'Slope = 2, so y − 3 = 2(x − 2) ⇒ 2x − y − 1 = 0.'),

            Q('Coordinate Geometry', 'The equation of the line whose x-intercept is 3 and y-intercept is 4 is:', ['4x + 3y = 12', '3x + 4y = 12', '4x + 3y = 1', '3x + 4y = 7'], 0,
                'Intercept form x/3 + y/4 = 1; multiplying by 12 gives 4x + 3y = 12.'),

            Q('Coordinate Geometry', 'The equation of the line whose perpendicular distance from the origin is 5 and whose normal makes 60° with the positive x-axis is:', ['x + √3 y = 10', '√3 x + y = 10', 'x + √3 y = 5', 'x − √3 y = 10'], 0,
                'Normal form x cos60° + y sin60° = 5 ⇒ x/2 + (√3/2)y = 5 ⇒ x + √3 y = 10.'),

            Q('Coordinate Geometry', 'The slope of the line 3x + 4y − 7 = 0 is:', ['−3/4', '3/4', '−4/3', '4/3'], 0,
                'For ax + by + c = 0 the slope is −a/b = −3/4.'),

            Q('Coordinate Geometry', 'The x-intercept of the line 2x − 3y = 12 is:', ['6', '−4', '4', '−6'], 0,
                'Put y = 0: 2x = 12 ⇒ x = 6.'),

            Q('Coordinate Geometry', 'The line x/4 + y/(−3) = 1 meets the y-axis at:', ['(0, −3)', '(0, 3)', '(−3, 0)', '(4, 0)'], 0,
                'In intercept form the y-intercept is −3, so the line cuts the y-axis at (0, −3).'),

            Q('Coordinate Geometry', 'The length of the portion of the line 3x + 4y = 12 intercepted between the coordinate axes is:', ['5', '7', '12', '25'], 0,
                'Intercepts are (4, 0) and (0, 3); the segment length is √(16 + 9) = 5.'),

            Q('Coordinate Geometry', 'The equation of the line through (1, 2) parallel to 2x − 3y + 5 = 0 is:', ['2x − 3y + 4 = 0', '2x − 3y − 4 = 0', '3x + 2y − 7 = 0', '2x + 3y − 8 = 0'], 0,
                'Parallel lines differ only in the constant: 2x − 3y + k = 0 with 2 − 6 + k = 0 ⇒ k = 4.'),

            Q('Coordinate Geometry', 'The equation of the line through (2, −1) perpendicular to 3x + 4y = 7 is:', ['4x − 3y − 11 = 0', '4x − 3y + 11 = 0', '3x + 4y − 2 = 0', '4x + 3y − 5 = 0'], 0,
                'Perpendicular family is 4x − 3y + k = 0; putting (2, −1) gives 8 + 3 + k = 0 ⇒ k = −11.'),

            Q('Coordinate Geometry', 'The equation of the line through (3, 4) parallel to the x-axis is:', ['y = 4', 'x = 3', 'y = 3', 'x = 4'], 0,
                'A line parallel to the x-axis has the form y = constant, and it must pass through y = 4.'),

            Q('Coordinate Geometry', 'The equation of the perpendicular bisector of the segment joining (1, 2) and (5, 6) is:', ['x + y − 7 = 0', 'x − y + 1 = 0', 'x + y − 3 = 0', 'x + y + 7 = 0'], 0,
                'Mid-point (3, 4); slope of the segment is 1, so the bisector has slope −1: y − 4 = −(x − 3).'),

            Q('Coordinate Geometry', 'The equation of the line making an angle of 45° with the positive x-axis and cutting the y-axis at 3 is:', ['y = x + 3', 'y = x − 3', 'y = −x + 3', 'y = 3x + 1'], 0,
                'Slope = tan45° = 1 and c = 3, so y = x + 3.'),

            Q('Coordinate Geometry', 'In the triangle with vertices A(1, 2), B(3, 6) and C(5, 4), the equation of the median through A is:', ['x − y + 1 = 0', 'x + y − 3 = 0', '2x − y = 0', 'x − y − 1 = 0'], 0,
                'Mid-point of BC is (4, 5); slope from A is 1, so y − 2 = x − 1 ⇒ x − y + 1 = 0.'),

            Q('Coordinate Geometry', 'The point of intersection of the lines x + y = 5 and x − y = 1 is:', ['(3, 2)', '(2, 3)', '(4, 1)', '(1, 4)'], 0,
                'Adding gives 2x = 6 ⇒ x = 3, hence y = 2.'),

            Q('Coordinate Geometry', 'The line 2x + 3y = 6 meets the x-axis at:', ['(3, 0)', '(0, 2)', '(2, 0)', '(0, 3)'], 0,
                'Setting y = 0 gives 2x = 6 ⇒ x = 3, so the point is (3, 0).'),

            Q('Coordinate Geometry', 'The equation of the line through (−2, 3) making intercepts on the axes equal in magnitude but opposite in sign is:', ['x − y + 5 = 0', 'x + y − 1 = 0', 'x − y − 5 = 0', 'x + y + 5 = 0'], 0,
                'Such a line is x − y = a; putting (−2, 3) gives a = −5, so x − y + 5 = 0.'),

            Q('Coordinate Geometry', 'The equation of the line passing through (3, 4) whose x-intercept is twice its y-intercept is:', ['x + 2y = 11', '2x + y = 10', 'x + 2y = 5', '2x + y = 11'], 0,
                'Take x/(2a) + y/a = 1 ⇒ x + 2y = 2a; putting (3, 4) gives 2a = 11.'),

            /* ---------- Angles, parallelism, perpendicularity, concurrency ---------- */
            Q('Coordinate Geometry', 'The acute angle which the line y = √3 x + 1 makes with the positive direction of the x-axis is:', ['60°', '30°', '45°', '120°'], 0,
                'tanθ = √3 ⇒ θ = 60°.'),

            Q('Coordinate Geometry', 'The acute angle between the lines 3x − y + 5 = 0 and x − 3y + 7 = 0 is:', ['tan⁻¹(4/3)', 'tan⁻¹(3/4)', '45°', '90°'], 0,
                'Slopes 3 and 1/3: tanθ = |(3 − 1/3)/(1 + 1)| = 4/3.'),

            Q('Coordinate Geometry', 'The lines a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0 are perpendicular if:', ['a₁a₂ + b₁b₂ = 0', 'a₁a₂ − b₁b₂ = 0', 'a₁b₂ − a₂b₁ = 0', 'a₁/a₂ = b₁/b₂'], 0,
                'Product of slopes (−a₁/b₁)(−a₂/b₂) = −1 reduces to a₁a₂ + b₁b₂ = 0.'),

            Q('Coordinate Geometry', 'The lines 2x + 3y = 5 and kx − 6y = 7 are parallel when k equals:', ['−4', '4', '9', '−9'], 0,
                'Equal slopes: −2/3 = k/6 ⇒ k = −4.'),

            Q('Coordinate Geometry', 'The lines kx + 4y = 3 and 2x − 3y = 5 are perpendicular when k equals:', ['6', '−6', '8/3', '3/2'], 0,
                'Slopes −k/4 and 2/3 must multiply to −1: −2k/12 = −1 ⇒ k = 6.'),

            Q('Coordinate Geometry', 'The lines 3x − 4y + 5 = 0 and 6x − 8y + 7 = 0 are:', ['parallel', 'perpendicular', 'coincident', 'inclined at 45°'], 0,
                'Coefficients of x and y are proportional but the constants are not, so the lines are parallel and distinct.'),

            Q('Coordinate Geometry', 'If the lines x + y = 3, 2x − y = 0 and 3x + ky = 7 are concurrent, then k equals:', ['2', '−2', '1', '7'], 0,
                'First two meet at (1, 2); substituting gives 3 + 2k = 7 ⇒ k = 2.'),

            Q('Coordinate Geometry', 'The angle between the lines x + 2y = 5 and 2x − y = 3 is:', ['90°', '45°', '60°', '0°'], 0,
                'Slopes are −1/2 and 2 whose product is −1, so the lines are perpendicular.'),

            Q('Coordinate Geometry', 'If the lines ax + 2y + 1 = 0, bx + 3y + 1 = 0 and cx + 4y + 1 = 0 are concurrent, then a, b, c are in:', ['AP', 'GP', 'HP', 'no definite progression'], 0,
                'The determinant of coefficients vanishes: −a + 2b − c = 0 ⇒ 2b = a + c, an AP.'),

            Q('Coordinate Geometry', 'The line joining (1, 2) and (3, 6) is parallel to the line:', ['2x − y + 5 = 0', 'x − 2y + 5 = 0', '2x + y − 5 = 0', 'x + 2y − 5 = 0'], 0,
                'The joining line has slope (6 − 2)/(3 − 1) = 2, which matches 2x − y + 5 = 0.'),

            /* ---------- Perpendicular distance ---------- */
            Q('Coordinate Geometry', 'The perpendicular distance of the point (3, 4) from the line 3x + 4y − 5 = 0 is:', ['4', '5', '20', '2'], 0,
                'd = |9 + 16 − 5|/√(9 + 16) = 20/5 = 4.'),

            Q('Coordinate Geometry', 'The distance of the origin from the line 3x − 4y + 10 = 0 is:', ['2', '10', '5', '1/2'], 0,
                'd = |10|/√(9 + 16) = 10/5 = 2.'),

            Q('Coordinate Geometry', 'The distance between the parallel lines 3x + 4y = 5 and 3x + 4y = 15 is:', ['2', '10', '5', '1'], 0,
                'd = |15 − 5|/√(9 + 16) = 10/5 = 2.'),

            Q('Coordinate Geometry', 'The distance between the parallel lines 4x + 3y = 11 and 8x + 6y = 15 is:', ['7/10', '4/5', '7/5', '3/5'], 0,
                'Rewrite the second as 4x + 3y = 7.5; then d = |11 − 7.5|/5 = 3.5/5 = 7/10.'),

            Q('Coordinate Geometry', 'The length of the perpendicular from (1, −2) to the line 5x − 12y + 13 = 0 is:', ['42/13', '30/13', '18/13', '42/17'], 0,
                'd = |5 + 24 + 13|/√(25 + 144) = 42/13.'),

            Q('Coordinate Geometry', 'If the distance of the point (k, 3) from the line 3x + 4y − 7 = 0 is 2 units, then k equals:', ['5/3 or −5', '5/3 or 5', '−5/3 or 5', '5 or −5'], 0,
                '|3k + 12 − 7|/5 = 2 ⇒ |3k + 5| = 10 ⇒ k = 5/3 or k = −5.'),

            Q('Coordinate Geometry', 'The foot of the perpendicular drawn from the origin to the line 3x + 4y − 25 = 0 is:', ['(3, 4)', '(4, 3)', '(−3, −4)', '(5, 5/2)'], 0,
                'The foot is (3·25/25, 4·25/25) = (3, 4); it lies on the line and OP = 5, the distance from the origin.'),

            Q('Coordinate Geometry', 'The distance between the lines y = 2x + 3 and y = 2x − 7 is:', ['2√5', '10', '√5', '10/3'], 0,
                'Both have slope 2; d = |3 − (−7)|/√(1 + 4) = 10/√5 = 2√5.'),

            /* ---------- Pair of straight lines ---------- */
            Q('Coordinate Geometry', 'The pair of lines x² − 5xy + 6y² = 0 represents:', ['x − 2y = 0 and x − 3y = 0', 'x + 2y = 0 and x + 3y = 0', 'x − 5y = 0 and x − 6y = 0', '2x − y = 0 and 3x − y = 0'], 0,
                'Factorising, x² − 5xy + 6y² = (x − 2y)(x − 3y) = 0.'),

            Q('Coordinate Geometry', 'The angle between the lines represented by 3x² − 8xy − 3y² = 0 is:', ['90°', '45°', '60°', '30°'], 0,
                'Here a + b = 3 + (−3) = 0, which is exactly the condition for the pair to be perpendicular.'),

            Q('Coordinate Geometry', 'The lines given by ax² + 2hxy + by² = 0 are perpendicular if:', ['a + b = 0', 'a − b = 0', 'h = 0', 'h² = ab'], 0,
                'Coefficient of x² plus coefficient of y² must vanish, i.e. a + b = 0.'),

            Q('Coordinate Geometry', 'The equation 2x² + 2hxy + 3y² = 0 represents a pair of coincident lines when h equals:', ['±√6', '±6', '±√5', '±3'], 0,
                'Coincident lines require h² = ab = 2 × 3 = 6, so h = ±√6.'),

            Q('Coordinate Geometry', 'The combined equation of the lines y = 2x and y = −3x is:', ['6x² − xy − y² = 0', '6x² + xy − y² = 0', 'x² − xy − 6y² = 0', '6x² − 5xy + y² = 0'], 0,
                'Multiply (y − 2x)(y + 3x) = 0 to get y² + xy − 6x² = 0, i.e. 6x² − xy − y² = 0.'),

            /* ---------- Circle ---------- */
            Q('Coordinate Geometry', 'The centre of the circle x² + y² − 4x + 6y − 12 = 0 is:', ['(2, −3)', '(−2, 3)', '(4, −6)', '(−4, 6)'], 0,
                'For x² + y² + 2gx + 2fy + c = 0 the centre is (−g, −f) = (2, −3).'),

            Q('Coordinate Geometry', 'The radius of the circle x² + y² − 6x + 8y = 0 is:', ['5', '10', '25', '√7'], 0,
                'g = −3, f = 4, c = 0 ⇒ r = √(9 + 16 − 0) = 5.'),

            Q('Coordinate Geometry', 'The equation of the circle with centre (1, −2) and radius 3 is:', ['x² + y² − 2x + 4y − 4 = 0', 'x² + y² + 2x − 4y − 4 = 0', 'x² + y² − 2x + 4y + 4 = 0', 'x² + y² − 2x + 4y − 9 = 0'], 0,
                '(x − 1)² + (y + 2)² = 9 expands to x² + y² − 2x + 4y − 4 = 0.'),

            Q('Coordinate Geometry', 'The equation of the circle with centre at the origin and radius 7 is:', ['x² + y² = 49', 'x² + y² = 7', 'x² + y² = 14', '(x − 7)² + y² = 49'], 0,
                'Standard form x² + y² = r² with r = 7 gives x² + y² = 49.'),

            Q('Coordinate Geometry', 'The equation of the circle having (1, 2) and (5, 6) as the ends of a diameter is:', ['x² + y² − 6x − 8y + 17 = 0', 'x² + y² − 6x − 8y − 17 = 0', 'x² + y² + 6x + 8y + 17 = 0', 'x² + y² − 6x − 8y + 25 = 0'], 0,
                'Diameter form: (x − 1)(x − 5) + (y − 2)(y − 6) = 0 ⇒ x² + y² − 6x − 8y + 17 = 0.'),

            Q('Coordinate Geometry', 'The centre of the circle 3x² + 3y² + 6x − 12y + 5 = 0 is:', ['(−1, 2)', '(1, −2)', '(−3, 6)', '(−6, 12)'], 0,
                'Divide by 3: x² + y² + 2x − 4y + 5/3 = 0, so the centre is (−1, 2).'),

            Q('Coordinate Geometry', 'With respect to the circle x² + y² − 4x − 6y + 9 = 0, the point (1, 2) lies:', ['inside the circle', 'on the circle', 'outside the circle', 'on the tangent at the origin'], 0,
                'S₁ = 1 + 4 − 4 − 12 + 9 = −2 < 0, so the point lies inside.'),

            Q('Coordinate Geometry', 'The length of the tangent drawn from the point (5, 0) to the circle x² + y² = 9 is:', ['4', '5', '3', '√34'], 0,
                'Length = √S₁ = √(25 + 0 − 9) = √16 = 4.'),

            Q('Coordinate Geometry', 'The line y = mx + c touches the circle x² + y² = a² if:', ['c² = a²(1 + m²)', 'c² = a²(1 − m²)', 'c = a(1 + m)', 'a² = c²(1 + m²)'], 0,
                'The distance |c|/√(1 + m²) from the centre must equal a, giving c² = a²(1 + m²).'),

            Q('Coordinate Geometry', 'The line x + y = 5 with respect to the circle x² + y² = 9:', ['does not meet the circle', 'touches the circle', 'cuts the circle in two points', 'passes through the centre'], 0,
                'Distance from the centre = 5/√2 ≈ 3.54 > 3 = radius, so the line misses the circle.'),

            Q('Coordinate Geometry', 'The equation of the tangent to the circle x² + y² = 25 at the point (3, 4) is:', ['3x + 4y = 25', '4x + 3y = 25', '3x − 4y = 25', '3x + 4y = 5'], 0,
                'Tangent at (x₁, y₁) to x² + y² = a² is xx₁ + yy₁ = a², i.e. 3x + 4y = 25.'),

            Q('Coordinate Geometry', 'The equation of a tangent of slope m to the circle x² + y² = a² is:', ['y = mx ± a√(1 + m²)', 'y = mx ± a(1 + m²)', 'y = mx ± a√(1 − m²)', 'y = mx ± a√m'], 0,
                'Applying the tangency condition c² = a²(1 + m²) to y = mx + c gives c = ±a√(1 + m²).'),

            Q('Coordinate Geometry', 'The equation of the circle with centre (3, 4) which passes through the origin is:', ['x² + y² − 6x − 8y = 0', 'x² + y² − 6x − 8y + 25 = 0', 'x² + y² + 6x + 8y = 0', 'x² + y² − 3x − 4y = 0'], 0,
                'Radius = 5, so (x − 3)² + (y − 4)² = 25 ⇒ x² + y² − 6x − 8y = 0 (constant term 0 since it passes through the origin).'),

            Q('Coordinate Geometry', 'The equation of the circle with centre (3, 4) which touches the x-axis is:', ['(x − 3)² + (y − 4)² = 16', '(x − 3)² + (y − 4)² = 9', '(x − 3)² + (y − 4)² = 25', '(x − 3)² + (y − 4)² = 5'], 0,
                'A circle touching the x-axis has radius equal to |y-coordinate of centre| = 4, so r² = 16.'),

            Q('Coordinate Geometry', 'The equation of the normal to the circle x² + y² = 25 at the point (3, 4) is:', ['4x − 3y = 0', '3x + 4y = 25', '4x + 3y = 0', '3x − 4y = 0'], 0,
                'The normal passes through the centre (0, 0) and (3, 4), so its equation is y = (4/3)x, i.e. 4x − 3y = 0.'),

            Q('Coordinate Geometry', 'If the line y = 2x + c touches the circle x² + y² = 5, then c equals:', ['±5', '±√5', '±2√5', '±1'], 0,
                'c² = a²(1 + m²) = 5(1 + 4) = 25 ⇒ c = ±5.'),

            Q('Coordinate Geometry', 'The equation of the circle passing through (0, 0), (a, 0) and (0, b) is:', ['x² + y² − ax − by = 0', 'x² + y² + ax + by = 0', 'x² + y² − ax − by + ab = 0', 'x² + y² − 2ax − 2by = 0'], 0,
                'Through the origin the constant term is 0; substituting (a, 0) and (0, b) fixes the coefficients as −a and −b.'),

            Q('Coordinate Geometry', 'The length of the intercept made by the circle x² + y² − 6x − 4y + 8 = 0 on the x-axis is:', ['2', '4', '6', '8'], 0,
                'Put y = 0: x² − 6x + 8 = 0 ⇒ x = 2, 4, so the intercept is 4 − 2 = 2.'),

            /* ---------- Parabola ---------- */
            Q('Coordinate Geometry', 'The focus of the parabola y² = 12x is:', ['(3, 0)', '(0, 3)', '(−3, 0)', '(12, 0)'], 0,
                'Comparing with y² = 4ax gives 4a = 12 ⇒ a = 3, so the focus is (3, 0).'),

            Q('Coordinate Geometry', 'The directrix of the parabola x² = 8y is:', ['y = −2', 'y = 2', 'x = −2', 'y = −8'], 0,
                'For x² = 4ay, 4a = 8 ⇒ a = 2, and the directrix is y = −a = −2.'),

            Q('Coordinate Geometry', 'The length of the latus rectum of the parabola y² = 16x is:', ['16', '8', '4', '32'], 0,
                'For y² = 4ax the latus rectum is 4a, which is 16 here.'),

            Q('Coordinate Geometry', 'The vertex of the parabola (y − 2)² = 8(x − 1) is:', ['(1, 2)', '(2, 1)', '(−1, −2)', '(3, 2)'], 0,
                'Shifting the origin to (1, 2) reduces it to Y² = 8X, so the vertex is (1, 2).'),

            Q('Coordinate Geometry', 'The equation of the parabola with vertex at the origin and focus at (0, 3) is:', ['x² = 12y', 'y² = 12x', 'x² = 3y', 'x² = 6y'], 0,
                'The focus is on the y-axis, so x² = 4ay with a = 3 gives x² = 12y.'),

            Q('Coordinate Geometry', 'The focus of the parabola y² = −8x is:', ['(−2, 0)', '(2, 0)', '(0, −2)', '(−8, 0)'], 0,
                'Comparing with y² = −4ax gives a = 2; the parabola opens leftwards with focus (−2, 0).'),

            Q('Coordinate Geometry', 'The axis of the parabola x² = 4ay is:', ['the y-axis', 'the x-axis', 'the line y = x', 'the line x = a'], 0,
                'The equation is unchanged when x is replaced by −x, so the curve is symmetric about the y-axis.'),

            Q('Coordinate Geometry', 'The equation of the parabola with focus (2, 0) and directrix x + 2 = 0 is:', ['y² = 8x', 'y² = 4x', 'x² = 8y', 'y² = 2x'], 0,
                'Here a = 2 and the vertex is the origin, so y² = 4ax = 8x.'),

            /* ---------- Ellipse ---------- */
            Q('Coordinate Geometry', 'The eccentricity of the ellipse x²/25 + y²/16 = 1 is:', ['3/5', '4/5', '5/3', '9/25'], 0,
                'e = √(1 − b²/a²) = √(1 − 16/25) = 3/5.'),

            Q('Coordinate Geometry', 'The foci of the ellipse x²/16 + y²/25 = 1 are:', ['(0, ±3)', '(±3, 0)', '(0, ±4)', '(±5, 0)'], 0,
                'Here the major axis is along y with a² = 25, b² = 16, so c = √(25 − 16) = 3 and the foci are (0, ±3).'),

            Q('Coordinate Geometry', 'The length of the major axis of the ellipse x²/9 + y²/4 = 1 is:', ['6', '3', '4', '9'], 0,
                'a² = 9 ⇒ a = 3, and the major axis has length 2a = 6.'),

            Q('Coordinate Geometry', 'The length of the latus rectum of the ellipse x²/25 + y²/16 = 1 is:', ['32/5', '16/5', '25/4', '8/5'], 0,
                'Latus rectum = 2b²/a = 2(16)/5 = 32/5.'),

            Q('Coordinate Geometry', 'The eccentricity of the ellipse 9x² + 16y² = 144 is:', ['√7/4', '√7/3', '3/4', '7/16'], 0,
                'Divide by 144: x²/16 + y²/9 = 1 ⇒ e = √(1 − 9/16) = √7/4.'),

            Q('Coordinate Geometry', 'The equation of the ellipse whose foci are (±4, 0) and whose eccentricity is 1/2 is:', ['x²/64 + y²/48 = 1', 'x²/48 + y²/64 = 1', 'x²/16 + y²/12 = 1', 'x²/64 + y²/16 = 1'], 0,
                'ae = 4 with e = 1/2 gives a = 8, a² = 64 and b² = a²(1 − e²) = 48.'),

            Q('Coordinate Geometry', 'For any point P on the ellipse x²/25 + y²/9 = 1, the sum of the distances of P from the two foci is:', ['10', '6', '8', '5'], 0,
                'The focal distance property gives the sum as 2a = 2 × 5 = 10.'),

            Q('Coordinate Geometry', 'The distance between the foci of the ellipse x²/100 + y²/64 = 1 is:', ['12', '6', '16', '20'], 0,
                'c² = 100 − 64 = 36 ⇒ c = 6, so the distance 2c = 12.'),

            /* ---------- Hyperbola ---------- */
            Q('Coordinate Geometry', 'The eccentricity of the hyperbola x²/16 − y²/9 = 1 is:', ['5/4', '4/5', '5/3', '3/4'], 0,
                'e = √(1 + b²/a²) = √(1 + 9/16) = 5/4.'),

            Q('Coordinate Geometry', 'The foci of the hyperbola x²/25 − y²/144 = 1 are:', ['(±13, 0)', '(0, ±13)', '(±12, 0)', '(±5, 0)'], 0,
                'c² = 25 + 144 = 169 ⇒ c = 13, and the transverse axis is along x.'),

            Q('Coordinate Geometry', 'The asymptotes of the hyperbola x²/16 − y²/9 = 1 are:', ['y = ±(3/4)x', 'y = ±(4/3)x', 'y = ±(9/16)x', 'y = ±x'], 0,
                'Asymptotes of x²/a² − y²/b² = 1 are y = ±(b/a)x = ±(3/4)x.'),

            Q('Coordinate Geometry', 'The eccentricity of a rectangular hyperbola is:', ['√2', '1', '2', '√3'], 0,
                'A rectangular hyperbola has a = b, so e = √(1 + b²/a²) = √2.'),

            Q('Coordinate Geometry', 'The length of the latus rectum of the hyperbola x²/9 − y²/16 = 1 is:', ['32/3', '8', '16/3', '9/2'], 0,
                'Latus rectum = 2b²/a = 2(16)/3 = 32/3.'),

            Q('Coordinate Geometry', 'The distance between the foci of the hyperbola 16x² − 9y² = 144 is:', ['10', '5', '8', '6'], 0,
                'Divide by 144: x²/9 − y²/16 = 1 ⇒ c² = 9 + 16 = 25, so 2c = 10.')
        ]
    });
})();
