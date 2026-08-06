/* ===========================================================
   NIMCET Prep 2027 — Chapter test: Data Sufficiency
   100 original pattern-based questions covering every topic
   the official syllabus lists for this unit.
   =========================================================== */
(function () {
    const App = window.NIMCET;
    const Q = (topic, q, a, c, why) => ({ section: 'reasoning', topic, q, a, c, why });

    App.registerChapterTest({
        section: 'reasoning',
        unit: 'datasuff',
        durationMin: 100,
        blurb: 'Two- and three-statement sufficiency across quantitative and reasoning contexts, 100 questions — the discipline of deciding solvability without solving is the entire skill.',
        questions: [

            /* ---------- A. Algebra and equations (1–8) ---------- */

            Q('Data Sufficiency', 'What is the value of x?<br>I. x + 3 = 7.<br>II. x is a positive integer.', ['I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is', 'Both statements together are still not sufficient'], 0,
                'Statement I fixes x = 4 by itself; statement II only says x belongs to an infinite set and pins nothing down.'),

            Q('Data Sufficiency', 'What is the value of x?<br>I. x&sup2; = 49.<br>II. x &gt; 0.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'I leaves x = 7 or x = -7; II alone gives no magnitude at all. Combined, the sign is settled and x = 7.'),

            Q('Data Sufficiency', 'What is the value of x?<br>I. 2x + 3y = 12.<br>II. 4x + 6y = 24.', ['Both statements together are still not sufficient', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is'], 0,
                'II is merely I multiplied by 2, so the two lines coincide. One equation in two unknowns never fixes x, however it is written.'),

            Q('Data Sufficiency', 'What is the value of x + y?<br>I. x + 2y = 10.<br>II. 2x + y = 14.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'Each statement alone is one equation in two unknowns. Together they give x = 6, y = 2, so x + y = 8 is unique.'),

            Q('Data Sufficiency', 'What is the value of x?<br>I. x is a root of x&sup2; - 5x + 6 = 0.<br>II. x is an even number.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'I narrows x to 2 or 3; II alone allows every even number. Together only x = 2 survives.'),

            Q('Data Sufficiency', 'What is the value of x?<br>I. x&sup3; = 27.<br>II. x&sup2; - 9 = 0.', ['I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is', 'Both statements together are still not sufficient'], 0,
                'A real cube root is unique, so I gives x = 3. The square in II admits both 3 and -3, so it cannot decide by itself.'),

            Q('Data Sufficiency', 'What is the value of x?<br>I. |x - 3| = 5.<br>II. x &lt; 0.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'I gives x = 8 or x = -2; II alone gives only a sign. Together the negative root x = -2 is forced.'),

            Q('Data Sufficiency', 'What is the value of x?<br>I. 5x = 45.<br>II. x/3 = 3.', ['Each statement alone is sufficient', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is'], 0,
                'Both statements independently reduce to x = 9, so either one on its own settles the value.'),

            /* ---------- B. Number properties (9–16) ---------- */

            Q('Data Sufficiency', 'Is the natural number n divisible by 6?<br>I. n is divisible by 3.<br>II. n is divisible by 4.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'n = 3 answers no and n = 6 answers yes under I; n = 4 answers no and n = 12 answers yes under II. Together n is a multiple of 12, hence certainly divisible by 6.'),

            Q('Data Sufficiency', 'Is the integer n even?<br>I. n&sup2; is even.<br>II. n + 1 is odd.', ['Each statement alone is sufficient', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is'], 0,
                'An even square forces an even n, and n + 1 odd forces n even. Each statement alone yields a definite yes.'),

            Q('Data Sufficiency', 'Is the integer p a prime number?<br>I. p is odd.<br>II. p has exactly two distinct positive factors.', ['II alone is sufficient, but I alone is not', 'I alone is sufficient, but II alone is not', 'Both statements together are sufficient, but neither alone is', 'Both statements together are still not sufficient'], 0,
                'I allows both 7 (prime) and 9 (composite), so it decides nothing. II is the definition of a prime, giving a definite yes.'),

            Q('Data Sufficiency', 'What is the two-digit number?<br>I. The sum of its digits is 9.<br>II. The number is divisible by 9.', ['Both statements together are still not sufficient', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is'], 0,
                'For two-digit numbers the two statements say exactly the same thing, and 18, 27, 36, 45, 54, 63, 72, 81 and 90 all qualify.'),

            Q('Data Sufficiency', 'What is the two-digit number?<br>I. The number is a multiple of 7 lying between 40 and 50.<br>II. The unit digit of the number is 2.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'I allows 42 and 49; II allows every number ending in 2. Together only 42 satisfies both.'),

            Q('Data Sufficiency', 'Is the integer n odd?<br>I. n is the sum of two consecutive integers.<br>II. n is divisible by 3.', ['I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is', 'Both statements together are still not sufficient'], 0,
                'The sum of two consecutive integers is k + (k + 1) = 2k + 1, always odd, so I gives a definite yes. II allows 6 (even) and 9 (odd).'),

            Q('Data Sufficiency', 'Is the product xy an even number, x and y being integers?<br>I. x is odd.<br>II. y is even.', ['II alone is sufficient, but I alone is not', 'I alone is sufficient, but II alone is not', 'Both statements together are sufficient, but neither alone is', 'Both statements together are still not sufficient'], 0,
                'I leaves y free, so xy may be odd or even. II makes one factor even, and an even factor forces an even product.'),

            Q('Data Sufficiency', 'Is the natural number n a perfect square?<br>I. n has exactly three positive divisors.<br>II. n is odd.', ['I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is', 'Both statements together are still not sufficient'], 0,
                'Exactly three divisors means n = p&sup2; for a prime p, so I gives a definite yes. II allows 9 (a square) and 15 (not a square).'),

            /* ---------- C. Averages (17–20) ---------- */

            Q('Data Sufficiency', 'What is the average age of a group of five friends?<br>I. The sum of their ages is 100 years.<br>II. The oldest friend is 30 years old.', ['I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is', 'Both statements together are still not sufficient'], 0,
                'The average needs only the total, which I supplies: 100/5 = 20 years. The largest value in II says nothing about the total.'),

            Q('Data Sufficiency', 'What is the average marks scored by a class?<br>I. The class has 40 students.<br>II. The highest marks scored is 95 and the lowest is 30.', ['Both statements together are still not sufficient', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is'], 0,
                'The count alone gives no total, and extreme values give no information about the 38 marks in between, so the total marks remain unknown even jointly.'),

            Q('Data Sufficiency', 'What is the average of ten consecutive even numbers?<br>I. The smallest of them is 12.<br>II. The largest of them is 30.', ['Each statement alone is sufficient', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is'], 0,
                'Ten consecutive even numbers are fixed once either end is known: the block is 12 to 30 and the average is (12 + 30)/2 = 21 in both cases.'),

            Q('Data Sufficiency', 'What is the average monthly income of a family of four members?<br>I. The father earns Rs 20,000 more than the mother.<br>II. The total annual income of the family is Rs 9,60,000.', ['II alone is sufficient, but I alone is not', 'I alone is sufficient, but II alone is not', 'Both statements together are sufficient, but neither alone is', 'Both statements together are still not sufficient'], 0,
                'II gives a monthly total of Rs 80,000, hence an average of Rs 20,000. I only relates two members and never yields the total.'),

            /* ---------- D. Percentages (21–24) ---------- */

            Q('Data Sufficiency', 'What is the number?<br>I. 30% of the number is 45.<br>II. The number, when increased by 20%, becomes 180.', ['Each statement alone is sufficient', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is'], 0,
                'I gives 0.30n = 45, so n = 150; II gives 1.20n = 180, so n = 150 again. Either statement alone settles it.'),

            Q('Data Sufficiency', 'By what percent was the price of an article increased?<br>I. The original price was Rs 200.<br>II. The new price is Rs 250.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'A percentage change needs both endpoints; each statement supplies only one. Together the rise is 50 on 200, that is 25%.'),

            Q('Data Sufficiency', 'What is the present population of a town?<br>I. Two years ago the population was 50,000.<br>II. The population grows at 10% per annum.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'I gives a base with no growth rate and II gives a rate with no base. Together the population is 50000 &times; 1.1&sup2; = 60,500.'),

            Q('Data Sufficiency', 'Is x greater than 50% of y?<br>I. x = 0.6y.<br>II. y &gt; 0.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'Under I alone a negative y reverses the comparison, since 0.6y &lt; 0.5y when y &lt; 0. II alone fixes no relation. Together x = 0.6y &gt; 0.5y, a definite yes.'),

            /* ---------- E. Profit and loss (25–28) ---------- */

            Q('Data Sufficiency', 'What is the profit percent earned on an article?<br>I. The cost price is Rs 400.<br>II. The selling price is Rs 500.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'Profit percent needs both prices; each statement gives only one of them. Together the profit is 100 on 400, that is 25%.'),

            Q('Data Sufficiency', 'What is the cost price of an article?<br>I. Sold at Rs 720 it fetches a profit of 20%.<br>II. Sold at Rs 540 it causes a loss of 10%.', ['Each statement alone is sufficient', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is'], 0,
                'I gives 1.2 &times; CP = 720, so CP = Rs 600; II gives 0.9 &times; CP = 540, again CP = Rs 600. Either alone is enough.'),

            Q('Data Sufficiency', 'Did the shopkeeper make a profit on the deal?<br>I. He sold the article for Rs 1,200.<br>II. He had bought the article for Rs 1,500.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'One price alone can never settle a comparison. Together the selling price is below the cost price, giving a definite no, which is itself sufficiency.'),

            Q('Data Sufficiency', 'What is the selling price of an article?<br>I. The profit is 25% of the cost price.<br>II. The profit is Rs 150.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'I gives only a ratio and II only an absolute amount. Together CP = Rs 600 and SP = 600 + 150 = Rs 750.'),

            /* ---------- F. Simple and compound interest (29–32) ---------- */

            Q('Data Sufficiency', 'What is the annual rate of simple interest?<br>I. The simple interest on Rs 5,000 for 2 years is Rs 800.<br>II. The principal is Rs 5,000.', ['I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is', 'Both statements together are still not sufficient'], 0,
                'I supplies principal, time and interest together, giving R = 800 &times; 100 / (5000 &times; 2) = 8%. II repeats only the principal.'),

            Q('Data Sufficiency', 'What is the compound interest earned on a sum?<br>I. Rs 10,000 is invested at 10% per annum compounded annually for 2 years.<br>II. The simple interest on the same sum for the same period and rate is Rs 2,000.', ['I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is', 'Both statements together are still not sufficient'], 0,
                'I fixes principal, rate and time, so CI = 10000(1.1&sup2; - 1) = Rs 2,100. II gives a product of three unknowns and cannot separate them.'),

            Q('Data Sufficiency', 'A sum amounts to Rs 6,050 in 2 years at compound interest. What is the sum?<br>I. The rate of interest is 10% per annum.<br>II. The simple interest on the same sum for the same period is Rs 1,000.', ['I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is', 'Both statements together are still not sufficient'], 0,
                'With the rate known, P = 6050/1.21 = Rs 5,000, so I is enough. II gives P &times; R &times; 2/100 = 1000, one equation in two unknowns.'),

            Q('Data Sufficiency', 'In how many years will a sum double itself at simple interest?<br>I. The rate of interest is 12.5% per annum.<br>II. The sum invested is Rs 4,000.', ['I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is', 'Both statements together are still not sufficient'], 0,
                'Doubling needs interest equal to the principal, so T = 100/R = 8 years from I. The size of the sum in II cancels out and is irrelevant.'),

            /* ---------- G. Time, speed and distance (33–38) ---------- */

            Q('Data Sufficiency', 'What is the speed of the train?<br>I. It crosses a pole in 12 seconds.<br>II. The train is 240 metres long.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'I gives time without distance and II gives length without time. Together the speed is 240/12 = 20 m/s.'),

            Q('Data Sufficiency', 'What is the length of the train?<br>I. It crosses a 150 metre long platform in 20 seconds.<br>II. Its speed is 36 km/h.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'I alone has two unknowns, length and speed; II alone gives no time at all. Together distance covered is 10 &times; 20 = 200 m, so the train is 200 - 150 = 50 m long.'),

            Q('Data Sufficiency', 'What is the speed of the boat in still water?<br>I. The speed of the stream is 3 km/h.<br>II. The boat covers 30 km downstream in 2 hours and the same 30 km upstream in 3 hours.', ['II alone is sufficient, but I alone is not', 'I alone is sufficient, but II alone is not', 'Both statements together are sufficient, but neither alone is', 'Each statement alone is sufficient'], 0,
                'II gives downstream 15 km/h and upstream 10 km/h, so still water speed is their average, 12.5 km/h. I alone gives only the current.'),

            Q('Data Sufficiency', 'What is the speed of the car?<br>I. It covers 150 km in 3 hours.<br>II. It covers 250 km in 5 hours.', ['Each statement alone is sufficient', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is'], 0,
                'Each statement is a complete distance-time pair and both give 50 km/h, so either alone answers the question.'),

            Q('Data Sufficiency', 'How long does the train take to cross a man standing on the platform?<br>I. The train is 180 metres long.<br>II. The train crosses a 320 metre long platform in 25 seconds.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'I gives length without speed; II mixes an unknown length with an unknown speed. Together speed is 500/25 = 20 m/s and the man is crossed in 180/20 = 9 seconds.'),

            Q('Data Sufficiency', 'Is the average speed of A greater than that of B?<br>I. A covers 100 metres in 12 seconds.<br>II. B covers 200 metres in 25 seconds.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'Each statement describes only one runner. Together A runs at 8.33 m/s and B at 8 m/s, giving a definite yes.'),

            /* ---------- H. Time and work (39–42) ---------- */

            Q('Data Sufficiency', 'In how many days can A and B working together complete the work?<br>I. A alone completes it in 12 days.<br>II. B alone completes it in 24 days.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'Each statement gives only one worker\'s rate. Together the combined rate is 1/12 + 1/24 = 1/8, so they finish in 8 days.'),

            Q('Data Sufficiency', 'In how many days can B alone complete the work?<br>I. A and B together complete it in 6 days.<br>II. A alone completes it in 10 days.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'Neither the joint rate nor A\'s rate alone isolates B. Together B\'s rate is 1/6 - 1/10 = 1/15, so B needs 15 days.'),

            Q('Data Sufficiency', 'How many men are needed to complete the work in 10 days?<br>I. 20 men complete the same work in 15 days.<br>II. Each man works 8 hours a day.', ['I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is', 'Both statements together are still not sufficient'], 0,
                'I fixes the job at 300 man-days, so 300/10 = 30 men are required. The daily hours in II are unchanged throughout and add nothing.'),

            Q('Data Sufficiency', 'In how many days can A alone complete the work?<br>I. A is twice as efficient as B and the two together finish the work in 8 days.<br>II. B is half as efficient as A.', ['I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is', 'Both statements together are still not sufficient'], 0,
                'In I the ratio 2 : 1 makes A responsible for two-thirds of the joint rate 1/8, so A alone takes 12 days. II restates the ratio with no timing.'),

            /* ---------- I. Ratio and proportion (43–46) ---------- */

            Q('Data Sufficiency', 'How many boys are there in the class?<br>I. The ratio of boys to girls is 3 : 2.<br>II. There are 40 girls in the class.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'A ratio alone has no scale and a girls\' count alone has no ratio. Together one part equals 20, so the boys number 60.'),

            Q('Data Sufficiency', 'Two numbers are in the ratio 5 : 7. What is the larger number?<br>I. The sum of the numbers is 72.<br>II. The difference between the numbers is 12.', ['Each statement alone is sufficient', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is'], 0,
                'With parts 5k and 7k, the sum 12k = 72 gives k = 6 and the difference 2k = 12 also gives k = 6. Either way the larger number is 42.'),

            Q('Data Sufficiency', 'What is the value of x?<br>I. x : y = 4 : 5.<br>II. y is a multiple of 5.', ['Both statements together are still not sufficient', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is'], 0,
                'I fixes only the proportion and II only a divisibility property of y. Together x = 4k for every positive integer k, so x is never pinned down.'),

            Q('Data Sufficiency', 'Rs 900 is divided among A, B and C. How much does C receive?<br>I. The money is divided in the ratio 2 : 3 : 4.<br>II. B receives Rs 300.', ['I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is', 'Both statements together are still not sufficient'], 0,
                'With the total already given in the stem, I makes one part Rs 100 and C\'s share Rs 400. II leaves the remaining Rs 600 split between A and C in an unknown way.'),

            /* ---------- J. Mensuration and geometry (47–50) ---------- */

            Q('Data Sufficiency', 'What is the area of the circle?<br>I. Its circumference is 44 cm.<br>II. Its diameter is 14 cm.', ['Each statement alone is sufficient', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is'], 0,
                'Circumference 44 gives r = 7 and diameter 14 gives r = 7, so each statement independently produces an area of 154 cm&sup2;.'),

            Q('Data Sufficiency', 'What is the area of the right-angled triangle?<br>I. The hypotenuse measures 10 cm.<br>II. One of the legs measures 6 cm.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'One side alone leaves the shape free. Together the other leg is 8 cm by Pythagoras and the area is 24 cm&sup2;.'),

            Q('Data Sufficiency', 'What is the curved surface area of the cylinder?<br>I. Its radius is 7 cm and its height is 10 cm.<br>II. Its volume is 1540 cm&sup3;.', ['I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is', 'Both statements together are still not sufficient'], 0,
                'I gives 2&pi;rh = 440 cm&sup2; directly. II fixes only the product r&sup2;h, which many different radius-height pairs satisfy with different curved surfaces.'),

            Q('Data Sufficiency', 'Is the given quadrilateral a square?<br>I. All four sides are equal in length.<br>II. One of its angles measures 90&deg;.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'I permits any rhombus and II permits many irregular quadrilaterals. A rhombus with one right angle has all angles right, so together the answer is a definite yes.'),

            /* ---------- K. Problems on ages (51–54) ---------- */

            Q('Data Sufficiency', 'What is the present age of the father?<br>I. The father is 30 years older than his son.<br>II. The sum of their present ages is more than 50 years.', ['Both statements together are still not sufficient', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is'], 0,
                'I gives only a difference and II only an inequality. Ages 45 and 15 as well as 50 and 20 satisfy both, so no unique value emerges.'),

            Q('Data Sufficiency', 'What is the present age of A?<br>I. Five years ago A was 20 years old.<br>II. A is 5 years older than B.', ['I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is', 'Both statements together are still not sufficient'], 0,
                'I gives A = 20 + 5 = 25 years. II ties A to an unknown B and therefore fixes nothing.'),

            Q('Data Sufficiency', 'What is the present age of the son?<br>I. The father is four times as old as the son.<br>II. Five years ago the son was 7 years old.', ['II alone is sufficient, but I alone is not', 'I alone is sufficient, but II alone is not', 'Both statements together are sufficient, but neither alone is', 'Each statement alone is sufficient'], 0,
                'II gives the son\'s present age as 7 + 5 = 12 years. I is only a ratio between two unknown ages.'),

            Q('Data Sufficiency', 'What is the present age of A?<br>I. A is twice as old as B.<br>II. Ten years ago A was three times as old as B.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'Each statement is one equation in two unknowns. Together 2b - 10 = 3(b - 10) gives b = 20 and A = 40 years.'),

            /* ---------- L. Blood relations (55–60) ---------- */

            Q('Data Sufficiency', 'How is P related to Q?<br>I. P is the son of Q\'s father.<br>II. Q is a female.', ['I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is', 'Both statements together are still not sufficient'], 0,
                'A son of Q\'s father is Q\'s brother whatever Q\'s gender may be, so I settles the relation. II alone gives no link between the two.'),

            Q('Data Sufficiency', 'How is M related to N?<br>I. N is the mother of M\'s son.<br>II. M is a male.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'Under I alone M could be the boy\'s father or his mother, in which case M and N would be the same person. II removes that branch, making M the husband of N.'),

            Q('Data Sufficiency', 'How is R related to S?<br>I. R\'s mother is the sister of S\'s father.<br>II. S is the son of a doctor.', ['I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is', 'Both statements together are still not sufficient'], 0,
                'I makes R the child of S\'s aunt, that is R and S are cousins. The occupation in II carries no relationship information.'),

            Q('Data Sufficiency', 'How many sons does A have?<br>I. A has four children in all.<br>II. A has three daughters.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'I gives the total without the split and II gives the daughters without the total. Together the number of sons is 4 - 3 = 1.'),

            Q('Data Sufficiency', 'How is K related to L?<br>I. L is the daughter of K\'s brother.<br>II. K has only one brother.', ['Both statements together are still not sufficient', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is'], 0,
                'Both statements make L the niece of K, but neither fixes K\'s gender, so K may be L\'s uncle or L\'s aunt even when the two are combined.'),

            Q('Data Sufficiency', 'Who is the father of T?<br>I. T is the brother of U and U is the child of V.<br>II. V is married to W, and W is a woman.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'I makes V a parent of T but leaves V\'s gender open. II shows V\'s spouse is a woman, so V is male and is therefore T\'s father.'),

            /* ---------- M. Seating, ordering and ranking (61–67) ---------- */

            Q('Data Sufficiency', 'Five friends A, B, C, D and E sit in a row facing north. Who sits at the extreme right end?<br>I. A sits third from the left and B sits immediately to the right of A.<br>II. C sits at the extreme left and D sits immediately to the right of C.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'I fixes seats 3 and 4 only; II fixes seats 1 and 2 only. Together four seats are occupied and E is left with the fifth seat, the extreme right.'),

            Q('Data Sufficiency', 'In a row of 40 students, what is the position of X from the left end?<br>I. X is 15th from the right end.<br>II. Y is 10th from the left end and exactly 15 students stand between Y and X, with X to the right of Y.', ['Each statement alone is sufficient', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is'], 0,
                'From I, X is 40 - 15 + 1 = 26th from the left. From II, X stands at 10 + 15 + 1 = 26th from the left. Either statement alone answers it.'),

            Q('Data Sufficiency', 'Six persons A, B, C, D, E and F sit around a circular table facing the centre. Is D seated exactly opposite A?<br>I. A sits between B and C.<br>II. D sits between E and F.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'Each statement places only one person relative to two neighbours. Together B and C flank A, leaving D the only seat with E and F on both sides, which is the seat facing A, a definite yes.'),

            Q('Data Sufficiency', 'Five boys P, Q, R, S and T have different heights. Who is the tallest?<br>I. P is taller than Q but shorter than R.<br>II. S is taller than R and T is shorter than Q.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'I orders only R &gt; P &gt; Q and II only S &gt; R with T &gt; nobody. Together S &gt; R &gt; P &gt; Q &gt; T, so S is the tallest.'),

            Q('Data Sufficiency', 'Among P, Q, R and S, who is the shortest?<br>I. Q is taller than both P and R.<br>II. S is shorter than P, and P is shorter than R.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'I says nothing about S and II says nothing about Q. Together Q &gt; R &gt; P &gt; S, so S is the shortest.'),

            Q('Data Sufficiency', 'Four candidates A, B, C and D scored different marks. Who scored the highest?<br>I. A scored more than B and C.<br>II. D scored more than A.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'I leaves D out of the picture and II compares only two candidates. Together D &gt; A &gt; B and D &gt; A &gt; C, so D is on top.'),

            Q('Data Sufficiency', 'Thirty students are arranged by height. What is M\'s rank from the tallest end?<br>I. M is 12th from the shortest end.<br>II. Exactly 18 students are shorter than M.', ['Each statement alone is sufficient', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is'], 0,
                'From I, M is 30 - 12 + 1 = 19th from the tallest end. From II, 18 students below M make M the 19th from the top as well.'),

            /* ---------- N. Directions and distances (68–72) ---------- */

            Q('Data Sufficiency', 'In which direction is the school from the house?<br>I. The school is 5 km north of the market.<br>II. The market is 5 km east of the house.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'Each statement links only one pair of points. Together the school lies 5 km east and 5 km north of the house, that is to its north-east.'),

            Q('Data Sufficiency', 'In which direction is Ravi facing at the end of his turns?<br>I. He starts facing north, turns 90&deg; clockwise and then turns 180&deg; clockwise.<br>II. He starts facing north and turns 270&deg; clockwise.', ['Each statement alone is sufficient', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is'], 0,
                'I gives a net rotation of 270&deg; clockwise from north, and II gives the same 270&deg; clockwise. Each alone leaves him facing west.'),

            Q('Data Sufficiency', 'How far is point B from point A?<br>I. A man walks 6 km east from A and then 8 km north to reach B.<br>II. B lies 10 km from A.', ['Each statement alone is sufficient', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is'], 0,
                'I gives legs 6 and 8, so the straight-line gap is 10 km; II states the same 10 km outright. Either statement alone answers the question asked.'),

            Q('Data Sufficiency', 'In which direction is the temple from the library?<br>I. The temple is to the west of the park.<br>II. The library is to the east of the park.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'Each statement ties one building to the park only. Together the temple is west of the park and the park is west of the library, so the temple lies to the west of the library.'),

            Q('Data Sufficiency', 'Point P lies in which direction with respect to point Q?<br>I. Point R is 4 m north of Q, and P is 4 m east of R.<br>II. Point S is 4 m east of Q, and P is 4 m north of S.', ['Each statement alone is sufficient', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is'], 0,
                'Both routes end 4 m east and 4 m north of Q, so each statement alone places P to the north-east of Q.'),

            /* ---------- O. Coding and decoding (73–77) ---------- */

            Q('Data Sufficiency', 'In a certain code language, what is the code for \'BOOK\'?<br>I. In that code \'GOOD BOOK\' is written as \'la pa\'.<br>II. In that code \'GOOD NIGHT\' is written as \'pa ta\'.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'I alone cannot say which of \'la\' and \'pa\' belongs to BOOK. II shows \'pa\' is common to both lines and so stands for GOOD, leaving \'la\' for BOOK.'),

            Q('Data Sufficiency', 'In a certain code language, what does \'sa\' stand for?<br>I. \'sa ri ga\' means \'flowers are beautiful\'.<br>II. \'ri ma pa\' means \'roses are red\'.', ['Both statements together are still not sufficient', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is'], 0,
                'The only shared word is \'are\', which pins \'ri\'. Nothing distinguishes \'sa\' from \'ga\', so \'sa\' may mean flowers or beautiful even after both statements.'),

            Q('Data Sufficiency', 'In a certain code language, how is \'CAT\' written?<br>I. In that code every letter is replaced by the letter two places later in the alphabet.<br>II. In that code \'DOG\' is written as \'FQI\'.', ['Each statement alone is sufficient', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is'], 0,
                'I states the +2 rule outright and II demonstrates the same +2 rule on three letters. Either alone gives CAT as ECV.'),

            Q('Data Sufficiency', 'In a certain code language, what is the code for \'sky\'?<br>I. \'blue sky\' is coded as \'mn op\' and \'sky high\' is coded as \'op qr\'.<br>II. \'blue high\' is coded as \'mn qr\'.', ['I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is', 'Both statements together are still not sufficient'], 0,
                'Within I the token \'op\' is common to the two phrases whose only common word is \'sky\', so \'sky\' is \'op\'. II never mentions \'sky\' at all.'),

            Q('Data Sufficiency', 'In a certain code language, what is the code for \'water\'?<br>I. \'water is life\' is coded as \'7 3 9\'.<br>II. \'life is short\' is coded as \'9 3 5\'.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'I alone gives three codes for three words in no order. Together \'3\' and \'9\' must cover \'is\' and \'life\', so the leftover \'7\' is the code for water.'),

            /* ---------- P. Days, dates and calendars (78–82) ---------- */

            Q('Data Sufficiency', 'On which day of the week was the meeting held?<br>I. The meeting was held on the 15th of a month that began on a Monday.<br>II. The meeting was held three days before Thursday.', ['Each statement alone is sufficient', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is'], 0,
                'If the 1st is Monday, so are the 8th and the 15th. Three days before Thursday is also Monday, so each statement alone gives the day.'),

            Q('Data Sufficiency', 'On which date of the month was the examination held?<br>I. The examination was held on the second Saturday of the month.<br>II. The month began on a Friday.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'I names a weekday position without a starting day and II names a starting day without the event. Together the 2nd is the first Saturday and the 9th is the second.'),

            Q('Data Sufficiency', 'How many Sundays occur in a particular month?<br>I. The month has 31 days.<br>II. The month begins on a Sunday.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'A 31-day month has four or five Sundays depending on its first day, and a month beginning on Sunday may have 28, 30 or 31 days. Together the Sundays fall on 1, 8, 15, 22 and 29, that is five of them.'),

            Q('Data Sufficiency', 'On which day of the week did Ram arrive?<br>I. Ram arrived two days after Shyam, who arrived on Tuesday.<br>II. Ram arrived on the day immediately before Friday.', ['Each statement alone is sufficient', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is'], 0,
                'Two days after Tuesday is Thursday, and the day before Friday is Thursday, so each statement alone fixes the arrival day.'),

            Q('Data Sufficiency', 'In which month of the year was the conference held?<br>I. The conference was held in a month having 30 days.<br>II. The conference was held in the last quarter of the year.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'I allows April, June, September and November; II allows October, November and December. Only November appears in both lists.'),

            /* ---------- Q. Mixed reasoning and yes/no sufficiency (83–88) ---------- */

            Q('Data Sufficiency', 'Among five friends A, B, C, D and E, who earns the most?<br>I. A earns more than B and C but less than D.<br>II. E earns less than B.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'I leaves E unplaced and II leaves A, C and D unplaced. Together D &gt; A &gt; B &gt; E and D &gt; A &gt; C, so D earns the most.'),

            Q('Data Sufficiency', 'Seven persons sit in a row facing north. Who occupies the middle seat?<br>I. P sits fourth from the left end.<br>II. Exactly three persons sit to the right of P.', ['Each statement alone is sufficient', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is'], 0,
                'In a row of seven the middle seat is the fourth from either end. I places P there directly and II makes P fourth from the right, again the middle seat.'),

            Q('Data Sufficiency', 'Five books are stacked one above another. Which book lies at the bottom?<br>I. Book C lies immediately above book D, and D is the lowest book in the stack.<br>II. Book A lies at the top of the stack.', ['I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is', 'Both statements together are still not sufficient'], 0,
                'I states outright that D is lowest, so the question is answered. II fixes only the topmost book and leaves the bottom open among three books.'),

            Q('Data Sufficiency', 'Is P the wife of Q?<br>I. Q is the father of R, and R is the daughter of P.<br>II. P is a woman.', ['Both statements together are sufficient, but neither alone is', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are still not sufficient'], 0,
                'I makes P a parent of R without settling P\'s gender, and II gives gender without any family link. Together P is R\'s mother and hence Q\'s wife, a definite yes.'),

            Q('Data Sufficiency', 'Are there more girls than boys in the class?<br>I. The class strength is 45.<br>II. The ratio of boys to girls in the class is 4 : 5.', ['II alone is sufficient, but I alone is not', 'I alone is sufficient, but II alone is not', 'Both statements together are sufficient, but neither alone is', 'Each statement alone is sufficient'], 0,
                'II makes the girls\' share larger than the boys\' share whatever the strength, a definite yes. The bare total in I decides nothing.'),

            Q('Data Sufficiency', 'Nine persons stand in a queue. Is S standing exactly in the middle of the queue?<br>I. Exactly four persons stand ahead of S.<br>II. S is fifth from the end of the queue.', ['Each statement alone is sufficient', 'I alone is sufficient, but II alone is not', 'II alone is sufficient, but I alone is not', 'Both statements together are sufficient, but neither alone is'], 0,
                'Four persons ahead make S fifth from the front, and fifth from the end of nine is also fifth from the front. Either statement alone gives a definite yes.'),

            /* ---------- R. Three-statement data sufficiency (89–100) ---------- */

            Q('Data Sufficiency', 'What is the two-digit number?<br>I. The sum of its digits is 8.<br>II. The number is a multiple of 4.<br>III. The tens digit is greater than the units digit.', ['All three statements together are required', 'Only I and II together are sufficient', 'Only II and III together are sufficient', 'Any two of the three are sufficient'], 0,
                'I gives 17, 26, 35, 44, 53, 62, 71 and 80; adding II leaves 44 and 80; only III separates them and fixes 80. Dropping any one statement leaves at least two candidates.'),

            Q('Data Sufficiency', 'What is the value of x?<br>I. x + y = 10.<br>II. y = 4.<br>III. x - y = 2.', ['Any two of the three are sufficient', 'All three statements together are required', 'Only I and II together are sufficient', 'Only I and III together are sufficient'], 0,
                'I with II gives x = 6, II with III gives x = 6, and I with III added together give 2x = 12, again x = 6. No single statement alone is enough.'),

            Q('Data Sufficiency', 'What is the speed of the train?<br>I. The train crosses a pole in 9 seconds.<br>II. The train is 180 metres long.<br>III. The train crosses a 270 metre long platform in 22.5 seconds.', ['Any two of the three are sufficient', 'All three statements together are required', 'Only I and II together are sufficient', 'Only II and III together are sufficient'], 0,
                'I with II gives 180/9 = 20 m/s, II with III gives 450/22.5 = 20 m/s, and I with III give L/9 = (L + 270)/22.5, whence L = 180 and the speed is again 20 m/s.'),

            Q('Data Sufficiency', 'What is the cost price of the article?<br>I. The selling price of the article is Rs 660.<br>II. The article was sold at a profit.<br>III. The profit percent earned is 10.', ['Only I and III together are sufficient', 'Only I and II together are sufficient', 'All three statements together are required', 'Any two of the three are sufficient'], 0,
                'I with III gives CP = 660/1.1 = Rs 600. II merely repeats what III already implies and adds no number, so I with II or II with III remain insufficient.'),

            Q('Data Sufficiency', 'What is the present age of the son?<br>I. The father is 30 years older than his son.<br>II. The father\'s present age is a multiple of 5.<br>III. Five years hence the father will be four times as old as his son.', ['Only I and III together are sufficient', 'Only I and II together are sufficient', 'All three statements together are required', 'Any two of the three are sufficient'], 0,
                'I with III gives s + 35 = 4(s + 5), so s = 5 years. II with III allows sons aged 5, 10, 15 and so on, and I with II fixes nothing numerically.'),

            Q('Data Sufficiency', 'What is the average monthly salary of A, B and C?<br>I. A and B together earn Rs 40,000 per month.<br>II. B and C together earn Rs 50,000 per month.<br>III. A and C together earn Rs 45,000 per month.', ['All three statements together are required', 'Only I and II together are sufficient', 'Only II and III together are sufficient', 'Any two of the three are sufficient'], 0,
                'Any two pair-sums involve four of the six unknown occurrences and leave one salary free. All three add to twice the total, giving Rs 67,500 and an average of Rs 22,500.'),

            Q('Data Sufficiency', 'In how many days can A, B and C together complete the work?<br>I. A and B together complete it in 12 days.<br>II. B and C together complete it in 15 days.<br>III. A and C together complete it in 20 days.', ['All three statements together are required', 'Only I and II together are sufficient', 'Only I and III together are sufficient', 'Any two of the three are sufficient'], 0,
                'Two pair-rates always leave one worker\'s rate undetermined. All three sum to 1/12 + 1/15 + 1/20 = 1/5, which is twice the joint rate, so the three together take 10 days.'),

            Q('Data Sufficiency', 'On which day of the week was the seminar held?<br>I. The seminar was held in a month that began on a Wednesday.<br>II. The seminar was held on the 17th of that month.<br>III. The month in question was not February.', ['Only I and II together are sufficient', 'Only II and III together are sufficient', 'All three statements together are required', 'Any two of the three are sufficient'], 0,
                'With the 1st a Wednesday the 15th is also a Wednesday, so the 17th is a Friday. III only rules out a month and never affects the weekday count.'),

            Q('Data Sufficiency', 'Who among P, Q, R, S and T is the tallest?<br>I. P is taller than Q and R.<br>II. S is taller than P.<br>III. T is shorter than R.', ['All three statements together are required', 'Only I and II together are sufficient', 'Only II and III together are sufficient', 'Any two of the three are sufficient'], 0,
                'I with II leaves T unplaced, I with III leaves S unplaced and II with III leaves Q unplaced. All three give S &gt; P &gt; R &gt; T with Q below P, so S is the tallest.'),

            Q('Data Sufficiency', 'How is A related to D?<br>I. A is the father of B.<br>II. B is the sister of C.<br>III. C is the mother of D.', ['All three statements together are required', 'Only I and II together are sufficient', 'Only II and III together are sufficient', 'Only I and III together are sufficient'], 0,
                'I and III describe two disconnected families and II is the only bridge between B and C. Using all three, C is A\'s child and D is C\'s child, so A is D\'s grandfather.'),

            Q('Data Sufficiency', 'In a certain code language, what is the code for \'river\'?<br>I. \'river flows east\' is written as \'pi qa ro\'.<br>II. \'flows east fast\' is written as \'qa ro tu\'.<br>III. \'fast car speed\' is written as \'tu la mo\'.', ['Only I and II together are sufficient', 'Only II and III together are sufficient', 'All three statements together are required', 'Any two of the three are sufficient'], 0,
                'I and II share the words flows and east and the codes \'qa\' and \'ro\', so the leftover \'pi\' in I must be river. III never mentions river and only confirms that \'tu\' is fast.'),

            Q('Data Sufficiency', 'In which direction is the school situated with respect to the hospital?<br>I. The school is 4 km north of the market.<br>II. The market is 3 km east of the hospital.<br>III. The park is 2 km south of the school.', ['Only I and II together are sufficient', 'Only I and III together are sufficient', 'All three statements together are required', 'Any two of the three are sufficient'], 0,
                'I and II chain the hospital to the market to the school, placing the school 3 km east and 4 km north of the hospital, that is to its north-east. III introduces a park that is never asked about.')
        ]
    });
})();
