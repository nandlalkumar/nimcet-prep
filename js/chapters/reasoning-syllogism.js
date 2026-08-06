/* ===========================================================
   NIMCET Prep 2027 — Chapter test: Syllogisms & Logical Deduction
   100 original pattern-based questions covering every topic
   the official syllabus lists for this unit.
   =========================================================== */
(function () {
    const App = window.NIMCET;
    const Q = (topic, q, a, c, why) => ({ section: 'reasoning', topic, q, a, c, why });

    App.registerChapterTest({
        section: 'reasoning',
        unit: 'syllogism',
        durationMin: 100,
        blurb: 'All/some/no statements, possibility cases, assumptions, courses of action and argument strength across 100 questions — fully rule-based, so accuracy can approach 100%.',
        questions: [

            /* ---------- Two statements, one conclusion (1-25) ---------- */

            Q('Syllogisms & Logical Deduction', 'Statements: All A are B. No B is C.<br>Conclusion: No A is C.',
                ['Follows', 'Does not follow', 'Cannot be determined', 'Only partially follows'], 0,
                'A lies wholly inside B, and B is wholly outside C, so no A can be C.'),

            Q('Syllogisms & Logical Deduction', 'Statements: All cats are dogs. All dogs are birds.<br>Conclusion: All cats are birds.',
                ['Follows', 'Does not follow', 'Cannot be determined', 'Only partially follows'], 0,
                'Cats sit inside dogs and dogs sit inside birds, so the cat circle lies wholly inside the bird circle.'),

            Q('Syllogisms & Logical Deduction', 'Statements: Some A are B. All B are C.<br>Conclusion: Some A are C.',
                ['Follows', 'Does not follow', 'Cannot be determined', 'Only partially follows'], 0,
                'The overlap of A and B is non-empty, and every B is inside C, so that overlap also lies inside C.'),

            Q('Syllogisms & Logical Deduction', 'Statements: All A are B. Some B are C.<br>Conclusion: Some A are C.',
                ['Does not follow', 'Follows', 'Cannot be determined', 'Only partially follows'], 0,
                'The B that are C may lie entirely in the part of B outside A, so the overlap of A and C is not guaranteed.'),

            Q('Syllogisms & Logical Deduction', 'Statements: No A is B. Some B are C.<br>Conclusion: Some C are not A.',
                ['Follows', 'Does not follow', 'Cannot be determined', 'Only partially follows'], 0,
                'Some C fall inside B, and the whole of B is outside A, so those C are certainly not A.'),

            Q('Syllogisms & Logical Deduction', 'Statements: Some A are B. Some B are C.<br>Conclusion: Some A are C.',
                ['Does not follow', 'Follows', 'Cannot be determined', 'Only partially follows'], 0,
                'Two particular premises never give a definite conclusion; the A-part of B and the C-part of B may be different parts of B.'),

            Q('Syllogisms & Logical Deduction', 'Statements: All pens are books. All books are papers.<br>Conclusion: Some papers are pens.',
                ['Follows', 'Does not follow', 'Cannot be determined', 'Only partially follows'], 0,
                'Pens lie inside books which lie inside papers, so all pens are papers, and that converts to "some papers are pens".'),

            Q('Syllogisms & Logical Deduction', 'Statements: No A is B. All B are C.<br>Conclusion: Some C are not A.',
                ['Follows', 'Does not follow', 'Cannot be determined', 'Only partially follows'], 0,
                'The whole B circle lies inside C and wholly outside A, so that portion of C is definitely not A.'),

            Q('Syllogisms & Logical Deduction', 'Statements: All A are B. No C is B.<br>Conclusion: No C is A.',
                ['Follows', 'Does not follow', 'Cannot be determined', 'Only partially follows'], 0,
                'C is wholly outside B, and A is wholly inside B, so C and A cannot overlap anywhere.'),

            Q('Syllogisms & Logical Deduction', 'Statements: Some A are not B. All B are C.<br>Conclusion: Some A are not C.',
                ['Does not follow', 'Follows', 'Cannot be determined', 'Only partially follows'], 0,
                'The A that are outside B may still lie inside C, since C is larger than B; nothing forces them out of C.'),

            Q('Syllogisms & Logical Deduction', 'Statements: All roses are flowers. Some roses are red.<br>Conclusion: Some flowers are red.',
                ['Follows', 'Does not follow', 'Cannot be determined', 'Only partially follows'], 0,
                'The red roses are inside the rose circle, which lies wholly inside the flower circle, so those items are red flowers.'),

            Q('Syllogisms & Logical Deduction', 'Statements: No teacher is a doctor. Some graduates are teachers.<br>Conclusion: Some graduates are not doctors.',
                ['Follows', 'Does not follow', 'Cannot be determined', 'Only partially follows'], 0,
                'Those graduates who are teachers lie inside the teacher circle, which is wholly outside the doctor circle.'),

            Q('Syllogisms & Logical Deduction', 'Statements: All squares are rectangles. No circle is a square.<br>Conclusion: No circle is a rectangle.',
                ['Does not follow', 'Follows', 'Cannot be determined', 'Only partially follows'], 0,
                'Circles are excluded only from the square part of the rectangle circle; they may still lie in the rest of the rectangle circle.'),

            Q('Syllogisms & Logical Deduction', 'Statements: Some books are pens. No pen is a pencil.<br>Conclusion: Some books are not pencils.',
                ['Follows', 'Does not follow', 'Cannot be determined', 'Only partially follows'], 0,
                'The books that are pens lie inside the pen circle, and that circle is wholly outside the pencil circle.'),

            Q('Syllogisms & Logical Deduction', 'Statements: All A are B. All C are B.<br>Conclusion: Some A are C.',
                ['Does not follow', 'Follows', 'Cannot be determined', 'Only partially follows'], 0,
                'A and C are both inside B but can be drawn as two separate non-touching circles within B.'),

            Q('Syllogisms & Logical Deduction', 'Statements: No A is B. No B is C.<br>Conclusion: No A is C.',
                ['Does not follow', 'Follows', 'Cannot be determined', 'Only partially follows'], 0,
                'Two negative premises yield no valid conclusion; A and C are both outside B but may overlap each other freely.'),

            Q('Syllogisms & Logical Deduction', 'Statements: Some A are B. No A is C.<br>Conclusion: Some B are not C.',
                ['Follows', 'Does not follow', 'Cannot be determined', 'Only partially follows'], 0,
                'The B that are A lie inside A, and the entire A circle is outside C, so those B are certainly not C.'),

            Q('Syllogisms & Logical Deduction', 'Statements: Some A are not B. All A are C.<br>Conclusion: Some C are not B.',
                ['Follows', 'Does not follow', 'Cannot be determined', 'Only partially follows'], 0,
                'The A lying outside B are inside C by the second premise, so that part of C is definitely outside B.'),

            Q('Syllogisms & Logical Deduction', 'Statements: No student is lazy. All lazy people are poor.<br>Conclusion: No student is poor.',
                ['Does not follow', 'Follows', 'Cannot be determined', 'Only partially follows'], 0,
                'Students are excluded only from the lazy circle; the poor circle is wider and may still cover students.'),

            Q('Syllogisms & Logical Deduction', 'Statements: All fruits are sweet things. All sweet things are costly.<br>Conclusion: All fruits are costly.',
                ['Follows', 'Does not follow', 'Cannot be determined', 'Only partially follows'], 0,
                'Chained inclusion: the fruit circle is inside the sweet circle, which is inside the costly circle.'),

            Q('Syllogisms & Logical Deduction', 'Statements: Some doctors are engineers. All engineers are graduates.<br>Conclusion: Some graduates are doctors.',
                ['Follows', 'Does not follow', 'Cannot be determined', 'Only partially follows'], 0,
                'The doctor-engineers lie inside the graduate circle, so that region is both graduate and doctor; "some" converts both ways.'),

            Q('Syllogisms & Logical Deduction', 'Statements: All papers are files. Some files are books.<br>Conclusion: Some books are papers.',
                ['Does not follow', 'Follows', 'Cannot be determined', 'Only partially follows'], 0,
                'The books may touch only the part of the file circle that lies outside the paper circle.'),

            Q('Syllogisms & Logical Deduction', 'Statements: No metal is wood. All chairs are wood.<br>Conclusion: No chair is metal.',
                ['Follows', 'Does not follow', 'Cannot be determined', 'Only partially follows'], 0,
                'The chair circle lies wholly inside wood, and the wood circle is wholly outside metal.'),

            Q('Syllogisms & Logical Deduction', 'Statements: Some pens are inks. All inks are liquids.<br>Conclusion: All pens are liquids.',
                ['Does not follow', 'Follows', 'Cannot be determined', 'Only partially follows'], 0,
                'Only the ink-part of the pen circle is forced inside liquids; the remaining pens can lie outside the liquid circle.'),

            Q('Syllogisms & Logical Deduction', 'Statements: All A are B. Some C are A.<br>Conclusion: Some C are B.',
                ['Follows', 'Does not follow', 'Cannot be determined', 'Only partially follows'], 0,
                'The C that are A lie inside the A circle, and the whole A circle lies inside B.'),

            /* ---------- Two statements, two conclusions (26-50) ---------- */

            Q('Syllogisms & Logical Deduction', 'Statements: All A are B. All B are C.<br>Conclusions: I. All A are C. II. Some C are A.',
                ['Both I and II follow', 'Only I follows', 'Only II follows', 'Neither I nor II follows'], 0,
                'Chained inclusion gives A inside C, so I holds; and "All A are C" converts to "Some C are A", so II holds too.'),

            Q('Syllogisms & Logical Deduction', 'Statements: Some A are B. All B are C.<br>Conclusions: I. Some A are C. II. All A are C.',
                ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither I nor II follows'], 0,
                'The A-B overlap lies inside C, giving I; but the A outside B need not be in C, so II fails.'),

            Q('Syllogisms & Logical Deduction', 'Statements: No A is B. All B are C.<br>Conclusions: I. Some C are not A. II. No A is C.',
                ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither I nor II follows'], 0,
                'B is inside C and outside A, so part of C is definitely non-A; but A may still overlap the rest of C, so II fails.'),

            Q('Syllogisms & Logical Deduction', 'Statements: Some A are B. Some B are C.<br>Conclusions: I. Some A are C. II. All C are B.',
                ['Neither I nor II follows', 'Only I follows', 'Only II follows', 'Both I and II follow'], 0,
                'Two particular premises give nothing definite: A and C may touch different parts of B, and C need not lie inside B.'),

            Q('Syllogisms & Logical Deduction', 'Statements: All cats are dogs. No dog is a rat.<br>Conclusions: I. No cat is a rat. II. No rat is a dog.',
                ['Both I and II follow', 'Only I follows', 'Only II follows', 'Neither I nor II follows'], 0,
                'Cats lie inside dogs which lie outside rats, giving I; and "No dog is a rat" converts directly to II.'),

            Q('Syllogisms & Logical Deduction', 'Statements: All flowers are red things. All red things are bright.<br>Conclusions: I. All flowers are bright. II. Some bright things are flowers.',
                ['Both I and II follow', 'Only I follows', 'Only II follows', 'Neither I nor II follows'], 0,
                'Flowers sit inside red things inside bright things, so I holds, and its conversion gives II.'),

            Q('Syllogisms & Logical Deduction', 'Statements: Some books are pens. No pen is a pencil.<br>Conclusions: I. Some books are not pencils. II. No book is a pencil.',
                ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither I nor II follows'], 0,
                'The pen-books lie outside pencils, so I holds; the remaining books may still be pencils, so II fails.'),

            Q('Syllogisms & Logical Deduction', 'Statements: All A are B. No C is B.<br>Conclusions: I. No C is A. II. No A is C.',
                ['Both I and II follow', 'Only I follows', 'Only II follows', 'Neither I nor II follows'], 0,
                'A is inside B and C is wholly outside B, so A and C are disjoint; a universal negative converts, so both forms hold.'),

            Q('Syllogisms & Logical Deduction', 'Statements: Some A are not B. All B are C.<br>Conclusions: I. Some A are not C. II. Some C are not A.',
                ['Neither I nor II follows', 'Only I follows', 'Only II follows', 'Both I and II follow'], 0,
                'The non-B part of A may still lie inside C, and the whole of C may lie inside A, so neither exclusion is guaranteed.'),

            Q('Syllogisms & Logical Deduction', 'Statements: All teachers are graduates. Some graduates are doctors.<br>Conclusions: I. Some teachers are doctors. II. Some doctors are teachers.',
                ['Neither I nor II follows', 'Only I follows', 'Only II follows', 'Both I and II follow'], 0,
                'The doctors may touch only the part of the graduate circle lying outside teachers, so no overlap is forced either way.'),

            Q('Syllogisms & Logical Deduction', 'Statements: No A is B. Some B are C.<br>Conclusions: I. Some C are not A. II. All C are A.',
                ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither I nor II follows'], 0,
                'The C inside B are outside A, so I holds; II is directly contradicted by that same region.'),

            Q('Syllogisms & Logical Deduction', 'Statements: All pens are pencils. Some pencils are erasers.<br>Conclusions: I. Some pens are erasers. II. Some erasers are pencils.',
                ['Only II follows', 'Only I follows', 'Both I and II follow', 'Neither I nor II follows'], 0,
                'The erasers may meet only the non-pen part of the pencil circle, so I fails; II is the valid conversion of the second premise.'),

            Q('Syllogisms & Logical Deduction', 'Statements: Some A are B. All A are C.<br>Conclusions: I. Some C are B. II. Some B are C.',
                ['Both I and II follow', 'Only I follows', 'Only II follows', 'Neither I nor II follows'], 0,
                'The A-B overlap lies inside C, so that region is both B and C; a particular affirmative converts, so both forms hold.'),

            Q('Syllogisms & Logical Deduction', 'Statements: All doctors are rich. All rich people are happy.<br>Conclusions: I. All doctors are happy. II. Some happy people are doctors.',
                ['Both I and II follow', 'Only I follows', 'Only II follows', 'Neither I nor II follows'], 0,
                'Doctors lie inside rich inside happy, giving I, and the conversion of I gives II.'),

            Q('Syllogisms & Logical Deduction', 'Statements: No dog is a cat. All cats are animals.<br>Conclusions: I. Some animals are not dogs. II. All dogs are animals.',
                ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither I nor II follows'], 0,
                'The cat circle sits inside animals and outside dogs, so I holds; nothing places dogs inside the animal circle, so II fails.'),

            Q('Syllogisms & Logical Deduction', 'Statements: Some A are B. All B are C.<br>Conclusions: I. All A are C. II. Some C are A.',
                ['Only II follows', 'Only I follows', 'Both I and II follow', 'Neither I nor II follows'], 0,
                'The A-B overlap lies inside C, so some C are A; but the A outside B need not enter C, so I fails.'),

            Q('Syllogisms & Logical Deduction', 'Statements: All windows are doors. No door is a wall.<br>Conclusions: I. No window is a wall. II. Some doors are windows.',
                ['Both I and II follow', 'Only I follows', 'Only II follows', 'Neither I nor II follows'], 0,
                'Windows lie inside doors which lie outside walls, giving I; and "All windows are doors" converts to II.'),

            Q('Syllogisms & Logical Deduction', 'Statements: All A are B. Some B are not C.<br>Conclusions: I. Some A are not C. II. All A are C.',
                ['Neither I nor II follows', 'Only I follows', 'Only II follows', 'Both I and II follow'], 0,
                'The non-C part of B may lie entirely outside A, so I is not forced; and nothing pushes A inside C, so II is not forced either.'),

            Q('Syllogisms & Logical Deduction', 'Statements: Some students are boys. All boys are players.<br>Conclusions: I. Some students are players. II. All players are students.',
                ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither I nor II follows'], 0,
                'The student-boys lie inside players, giving I; a universal affirmative never converts into a universal, so II fails.'),

            Q('Syllogisms & Logical Deduction', 'Statements: No fan is a light. All lights are bulbs.<br>Conclusions: I. Some bulbs are not fans. II. No fan is a bulb.',
                ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither I nor II follows'], 0,
                'The light circle is inside bulbs and outside fans, giving I; fans may still occupy the rest of the bulb circle, so II fails.'),

            Q('Syllogisms & Logical Deduction', 'Statements: All A are B. All C are A.<br>Conclusions: I. All C are B. II. Some B are C.',
                ['Both I and II follow', 'Only I follows', 'Only II follows', 'Neither I nor II follows'], 0,
                'C lies inside A which lies inside B, giving I, and the conversion of I gives II.'),

            Q('Syllogisms & Logical Deduction', 'Statements: Some tables are chairs. No chair is a bench.<br>Conclusions: I. Some tables are not benches. II. Some benches are tables.',
                ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither I nor II follows'], 0,
                'The chair-tables lie outside the bench circle, giving I; no overlap of benches with tables is ever forced, so II fails.'),

            Q('Syllogisms & Logical Deduction', 'Statements: All rivers are lakes. Some lakes are ponds.<br>Conclusions: I. All ponds are rivers. II. Some lakes are rivers.',
                ['Only II follows', 'Only I follows', 'Both I and II follow', 'Neither I nor II follows'], 0,
                'The rivers lie inside lakes, so II is the valid conversion; the ponds may sit in the non-river part of the lake circle, so I fails.'),

            Q('Syllogisms & Logical Deduction', 'Statements: No A is B. All A are C.<br>Conclusions: I. Some C are not B. II. All C are B.',
                ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither I nor II follows'], 0,
                'The A circle lies inside C and wholly outside B, so that part of C is non-B, which also refutes II.'),

            Q('Syllogisms & Logical Deduction', 'Statements: All mangoes are fruits. Some fruits are sour.<br>Conclusions: I. Some mangoes are sour. II. Some sour things are fruits.',
                ['Only II follows', 'Only I follows', 'Both I and II follow', 'Neither I nor II follows'], 0,
                'II is simply the conversion of the second premise; the sour items may avoid the mango part of the fruit circle, so I fails.'),

            /* ---------- Three statements (51-58) ---------- */

            Q('Syllogisms & Logical Deduction', 'Statements: All A are B. All B are C. All C are D.<br>Conclusion: All A are D.',
                ['Follows', 'Does not follow', 'Cannot be determined', 'Only partially follows'], 0,
                'Nested circles: A inside B inside C inside D, so every A is a D.'),

            Q('Syllogisms & Logical Deduction', 'Statements: All pens are books. All books are copies. Some copies are files.<br>Conclusions: I. Some pens are files. II. Some copies are pens.',
                ['Only II follows', 'Only I follows', 'Both I and II follow', 'Neither I nor II follows'], 0,
                'Pens lie inside copies, so II follows by conversion; the files may touch only the non-pen part of the copy circle, so I fails.'),

            Q('Syllogisms & Logical Deduction', 'Statements: Some A are B. All B are C. All C are D.<br>Conclusions: I. Some A are D. II. Some D are A.',
                ['Both I and II follow', 'Only I follows', 'Only II follows', 'Neither I nor II follows'], 0,
                'The A-B overlap lies inside C and therefore inside D, and a particular affirmative converts, so both hold.'),

            Q('Syllogisms & Logical Deduction', 'Statements: All cats are dogs. All dogs are rats. No rat is a cow.<br>Conclusions: I. No cat is a cow. II. No dog is a cow.',
                ['Both I and II follow', 'Only I follows', 'Only II follows', 'Neither I nor II follows'], 0,
                'Cats and dogs both lie inside the rat circle, and that circle is wholly outside the cow circle.'),

            Q('Syllogisms & Logical Deduction', 'Statements: Some flowers are trees. All trees are plants. No plant is an animal.<br>Conclusions: I. Some flowers are not animals. II. All flowers are plants.',
                ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither I nor II follows'], 0,
                'The tree-flowers lie inside plants and hence outside animals, giving I; the remaining flowers need not be plants, so II fails.'),

            Q('Syllogisms & Logical Deduction', 'Statements: All A are B. Some B are C. All C are D.<br>Conclusions: I. Some A are D. II. Some B are D.',
                ['Only II follows', 'Only I follows', 'Both I and II follow', 'Neither I nor II follows'], 0,
                'The B-C overlap lies inside D, giving II; those items may lie outside the A circle, so I is not forced.'),

            Q('Syllogisms & Logical Deduction', 'Statements: All boys are students. All students are humans. Some humans are teachers.<br>Conclusions: I. Some boys are teachers. II. All boys are humans.',
                ['Only II follows', 'Only I follows', 'Both I and II follow', 'Neither I nor II follows'], 0,
                'Boys lie inside students inside humans, giving II; the teachers may occupy only the non-boy part of the human circle, so I fails.'),

            Q('Syllogisms & Logical Deduction', 'Statements: No A is B. All B are C. All C are D.<br>Conclusion: Some D are not A.',
                ['Follows', 'Does not follow', 'Cannot be determined', 'Only partially follows'], 0,
                'The B circle lies inside C inside D and is wholly outside A, so that region of D is definitely non-A.'),

            /* ---------- Possibility cases (59-64) ---------- */

            Q('Syllogisms & Logical Deduction', 'Statements: All A are B. Some B are C.<br>Conclusion: All A being C is a possibility.',
                ['Follows', 'Does not follow', 'Cannot be determined', 'Only partially follows'], 0,
                'Nothing forbids the C circle from covering the whole A circle inside B, so the arrangement can be drawn.'),

            Q('Syllogisms & Logical Deduction', 'Statements: All A are B. No B is C.<br>Conclusion: Some A being C is a possibility.',
                ['Does not follow', 'Follows', 'Cannot be determined', 'Only partially follows'], 0,
                'A lies inside B and B is wholly outside C, so no diagram can ever place an A inside C.'),

            Q('Syllogisms & Logical Deduction', 'Statements: Some pens are books. All books are copies.<br>Conclusion: All pens being copies is a possibility.',
                ['Follows', 'Does not follow', 'Cannot be determined', 'Only partially follows'], 0,
                'The pens outside the book circle are unrestricted, so the copy circle may be drawn large enough to enclose all pens.'),

            Q('Syllogisms & Logical Deduction', 'Statements: All dogs are cats. Some cats are rats.<br>Conclusion: No dog being a rat is a possibility.',
                ['Follows', 'Does not follow', 'Cannot be determined', 'Only partially follows'], 0,
                'The rats can be drawn touching only the non-dog part of the cat circle, so complete separation of dogs and rats is possible.'),

            Q('Syllogisms & Logical Deduction', 'Statements: Some A are B. Some B are C.<br>Conclusion: All A being C is a possibility.',
                ['Follows', 'Does not follow', 'Cannot be determined', 'Only partially follows'], 0,
                'No premise excludes A from C, so a diagram with the whole A circle inside C still satisfies both particular premises.'),

            Q('Syllogisms & Logical Deduction', 'Statements: No A is B. All C are B.<br>Conclusion: Some C being A is a possibility.',
                ['Does not follow', 'Follows', 'Cannot be determined', 'Only partially follows'], 0,
                'C lies wholly inside B and B is wholly outside A, so no C can ever be placed inside A.'),

            /* ---------- Either-or complementary pairs (65-68) ---------- */

            Q('Syllogisms & Logical Deduction', 'Statements: Some A are B. All B are C.<br>Conclusions: I. All A are C. II. Some A are not C.',
                ['Either I or II follows', 'Only I follows', 'Only II follows', 'Neither I nor II follows'], 0,
                'Neither holds in every diagram, but they are contradictories about the same A circle, so exactly one of them must be true.'),

            Q('Syllogisms & Logical Deduction', 'Statements: All pens are books. Some books are red.<br>Conclusions: I. Some pens are red. II. No pen is red.',
                ['Either I or II follows', 'Only I follows', 'Only II follows', 'Neither I nor II follows'], 0,
                'Both diagrams are drawable, but "some are" and "none is" exhaust all cases, so they form a complementary pair.'),

            Q('Syllogisms & Logical Deduction', 'Statements: Some A are B. Some B are C.<br>Conclusions: I. Some A are C. II. No A is C.',
                ['Either I or II follows', 'Only I follows', 'Only II follows', 'Neither I nor II follows'], 0,
                'Two particular premises fix nothing, yet the two conclusions are contradictories covering every possible diagram.'),

            Q('Syllogisms & Logical Deduction', 'Statements: All flowers are leaves. Some leaves are stems.<br>Conclusions: I. All flowers are stems. II. Some flowers are not stems.',
                ['Either I or II follows', 'Only I follows', 'Only II follows', 'Neither I nor II follows'], 0,
                'Neither is individually certain, but "all are" and "some are not" are contradictories, so one of them must hold.'),

            /* ---------- Conversion and immediate inference (69-74) ---------- */

            Q('Syllogisms & Logical Deduction', 'Which immediate inference is valid from the statement "All A are B"?',
                ['Some B are A', 'All B are A', 'No B is A', 'Some B are not A'], 0,
                'A universal affirmative converts only partially: A lies inside B, so at least part of B is A.'),

            Q('Syllogisms & Logical Deduction', 'Which immediate inference is valid from the statement "Some A are B"?',
                ['Some B are A', 'All B are A', 'No B is A', 'Some B are not A'], 0,
                'A particular affirmative converts fully: the shaded overlap of A and B is the same region read from either side.'),

            Q('Syllogisms & Logical Deduction', 'Which immediate inference is valid from the statement "No A is B"?',
                ['No B is A', 'Some B are A', 'All B are A', 'Some A are B'], 0,
                'A universal negative converts fully: if the two circles do not touch, the separation reads the same both ways.'),

            Q('Syllogisms & Logical Deduction', 'What valid conversion can be drawn from the statement "Some A are not B"?',
                ['No valid conversion is possible', 'Some B are not A', 'Some B are A', 'No B is A'], 0,
                'A particular negative has no valid converse; the A outside B tells nothing about whether any B lies outside A.'),

            Q('Syllogisms & Logical Deduction', 'Given that "All doctors are graduates" is true, which statement must be FALSE?',
                ['No graduate is a doctor', 'Some graduates are doctors', 'Some graduates are not doctors', 'Some doctors are graduates'], 0,
                'The doctor circle lies inside the graduate circle, so the graduate and doctor regions certainly overlap; total separation is impossible.'),

            Q('Syllogisms & Logical Deduction', 'Given that "No pen is a book" is true, which statement does NOT follow?',
                ['Some books are pens', 'No book is a pen', 'Some pens are not books', 'Some books are not pens'], 0,
                'The two circles are completely separate, so any overlap statement is ruled out while the exclusions all hold.'),

            /* ---------- Statement and conclusion (75-82) ---------- */

            Q('Syllogisms & Logical Deduction', 'Statement: Students who fail to submit the project by Friday will not be allowed to appear in the practical examination.<br>Conclusion: Submitting the project is a condition for appearing in the practical examination.',
                ['Follows', 'Does not follow', 'Data inadequate', 'Only partially follows'], 0,
                'The class of non-submitters is entirely excluded from the class of eligible candidates, which is exactly what a condition means.'),

            Q('Syllogisms & Logical Deduction', 'Statement: A company advertises — buy our product and get a free insurance cover of one lakh rupees.<br>Conclusion: The company expects the offer to attract more buyers.',
                ['Follows', 'Does not follow', 'Data inadequate', 'Only partially follows'], 0,
                'The offer is placed inside the class of advertising actions, whose declared purpose is to increase the buyer set.'),

            Q('Syllogisms & Logical Deduction', 'Statement: The hospital has decided to remain open on all days, including public holidays.<br>Conclusion: Patients can get treatment on holidays as well.',
                ['Follows', 'Does not follow', 'Data inadequate', 'Only partially follows'], 0,
                'Holidays are included in the class "all days", and on every day of that class the hospital is open.'),

            Q('Syllogisms & Logical Deduction', 'Statement: Only candidates scoring above 90 marks will be called for the interview. Ravi scored 85 marks.<br>Conclusion: Ravi will not be called for the interview.',
                ['Follows', 'Does not follow', 'Data inadequate', 'Only partially follows'], 0,
                'The called set lies wholly inside the above-90 set, and Ravi is outside that set, so he is outside the called set.'),

            Q('Syllogisms & Logical Deduction', 'Statement: The railway has announced that all trains on this route will be cancelled for three days for track repair.<br>Conclusion: No train will run on this route during those three days.',
                ['Follows', 'Does not follow', 'Data inadequate', 'Only partially follows'], 0,
                'The cancelled class covers all trains on the route, leaving the running class empty for that period.'),

            Q('Syllogisms & Logical Deduction', 'Statement: Most of the students in the class scored more than 80 marks in mathematics.<br>Conclusion: All the students in the class are good at mathematics.',
                ['Does not follow', 'Follows', 'Data inadequate', 'Only partially follows'], 0,
                '"Most" is a particular claim, so the high-scoring set need not cover the whole class; a universal cannot be drawn from it.'),

            Q('Syllogisms & Logical Deduction', 'Statement: The city recorded the highest number of dengue cases this year.<br>Conclusion: The city had no dengue cases in previous years.',
                ['Does not follow', 'Follows', 'Data inadequate', 'Only partially follows'], 0,
                'Being the largest member of a set says nothing about the other members being empty; earlier years may still contain cases.'),

            Q('Syllogisms & Logical Deduction', 'Statement: The library remains closed on the second Saturday of every month.<br>Conclusion: The library is open on the first Saturday of every month.',
                ['Does not follow', 'Follows', 'Data inadequate', 'Only partially follows'], 0,
                'Only the second-Saturday subset is declared closed; nothing is stated about the remaining Saturdays, so they are undetermined.'),

            /* ---------- Statement and assumption (83-90) ---------- */

            Q('Syllogisms & Logical Deduction', 'Statement: Notice — please use the staircase, the lift is out of order.<br>Assumption: The staircase is usable.',
                ['Implicit', 'Not implicit', 'Cannot be determined', 'Partially implicit'], 0,
                'The advice belongs to the class of workable suggestions only if the staircase is usable, so that is taken for granted.'),

            Q('Syllogisms & Logical Deduction', 'Statement: Book your tickets online and avoid standing in a queue.<br>Assumption: Online booking is available to customers.',
                ['Implicit', 'Not implicit', 'Cannot be determined', 'Partially implicit'], 0,
                'The suggested action can be a member of the set of possible actions only if the online facility exists.'),

            Q('Syllogisms & Logical Deduction', 'Statement: Notice in a park — do not pluck the flowers.<br>Assumption: Visitors might otherwise pluck the flowers.',
                ['Implicit', 'Not implicit', 'Cannot be determined', 'Partially implicit'], 0,
                'A prohibition is issued only for behaviour that falls in the set of behaviours actually likely to occur.'),

            Q('Syllogisms & Logical Deduction', 'Statement: Join our coaching institute for guaranteed success in NIMCET.<br>Assumption: Students are attracted by promises of success.',
                ['Implicit', 'Not implicit', 'Cannot be determined', 'Partially implicit'], 0,
                'The appeal works only if the target group belongs to the class of people influenced by such promises.'),

            Q('Syllogisms & Logical Deduction', 'Statement: The government has decided to give free laptops to all college students.<br>Assumption: No college student currently has access to a computer.',
                ['Not implicit', 'Implicit', 'Cannot be determined', 'Partially implicit'], 0,
                'The scheme covers the whole student set but nowhere claims the set of computer owners among them is empty.'),

            Q('Syllogisms & Logical Deduction', 'Statement: Take an umbrella with you, it may rain today.<br>Assumption: An umbrella gives protection from rain.',
                ['Implicit', 'Not implicit', 'Cannot be determined', 'Partially implicit'], 0,
                'The advice is meaningful only if umbrellas belong to the class of things that protect against rain.'),

            Q('Syllogisms & Logical Deduction', 'Statement: The principal announced that the annual day function will be held in the school auditorium.<br>Assumption: The auditorium can accommodate the expected gathering.',
                ['Implicit', 'Not implicit', 'Cannot be determined', 'Partially implicit'], 0,
                'Choosing a venue places it inside the set of adequate venues, so sufficiency of space is taken for granted.'),

            Q('Syllogisms & Logical Deduction', 'Statement: Drink our health drink daily and stay fit.<br>Assumption: No other health drink is available in the market.',
                ['Not implicit', 'Implicit', 'Cannot be determined', 'Partially implicit'], 0,
                'The claim only places this product inside the set of useful drinks; it never asserts that the set has no other members.'),

            /* ---------- Course of action (91-94) ---------- */

            Q('Syllogisms & Logical Deduction', 'Statement: A large number of students failed in mathematics in the annual examination.<br>Courses of action: I. Remedial classes should be arranged for the weak students. II. All students should be promoted without any examination.',
                ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither I nor II follows'], 0,
                'I attacks the cause of the failures, so it lies in the set of practical remedies; II removes the measuring tool instead of the problem.'),

            Q('Syllogisms & Logical Deduction', 'Statement: Several accidents have occurred at a sharp turn on the highway.<br>Courses of action: I. Warning signboards and speed breakers should be installed at the turn. II. The highway should be permanently closed to traffic.',
                ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither I nor II follows'], 0,
                'I removes the hazard while keeping the road usable; II is an extreme step far outside the class of proportionate responses.'),

            Q('Syllogisms & Logical Deduction', 'Statement: The city faces an acute shortage of drinking water every summer.<br>Courses of action: I. Rainwater harvesting should be made compulsory in the city. II. Water supply should be rationed during the summer months.',
                ['Both I and II follow', 'Only I follows', 'Only II follows', 'Neither I nor II follows'], 0,
                'I is a long-term supply measure and II a short-term demand measure; both fall inside the set of workable remedies.'),

            Q('Syllogisms & Logical Deduction', 'Statement: Many people fall ill after eating at roadside food stalls in the city.<br>Courses of action: I. All roadside stalls should be demolished immediately. II. People should be advised never to eat outside their homes.',
                ['Neither I nor II follows', 'Only I follows', 'Only II follows', 'Both I and II follow'], 0,
                'Both are extreme blanket steps; hygiene inspection is the proportionate remedy, so neither belongs to the set of advisable actions.'),

            /* ---------- Cause and effect (95-97) ---------- */

            Q('Syllogisms & Logical Deduction', 'Statement I: The government reduced the tax on electric vehicles last month.<br>Statement II: Sales of electric vehicles rose sharply this month.',
                ['Statement I is the cause and statement II is its effect', 'Statement II is the cause and statement I is its effect', 'Both are independent causes', 'Both are effects of independent causes'], 0,
                'The tax cut precedes the rise in sales and directly lowers prices, so the earlier event is the cause of the later one.'),

            Q('Syllogisms & Logical Deduction', 'Statement I: A large number of trees in the town were cut down last year.<br>Statement II: The town recorded its highest ever summer temperature this year.',
                ['Statement I is the cause and statement II is its effect', 'Statement II is the cause and statement I is its effect', 'Both are independent causes', 'Both are effects of independent causes'], 0,
                'Loss of tree cover precedes and plausibly produces the temperature rise, so the felling is the cause and the heat the effect.'),

            Q('Syllogisms & Logical Deduction', 'Statement I: The prices of vegetables have shot up in the city this week.<br>Statement II: Heavy rains damaged the standing crop in the nearby districts last week.',
                ['Statement II is the cause and statement I is its effect', 'Statement I is the cause and statement II is its effect', 'Both are independent causes', 'Both are effects of independent causes'], 0,
                'The crop damage happened earlier and reduced supply, so it is the cause and the price rise is the effect.'),

            /* ---------- Strength of arguments (98-100) ---------- */

            Q('Syllogisms & Logical Deduction', 'Statement: Should the use of mobile phones be banned inside school classrooms?<br>Arguments: I. Yes, they distract students from learning. II. No, because some students like using them.',
                ['Only argument I is strong', 'Only argument II is strong', 'Both arguments are strong', 'Neither argument is strong'], 0,
                'I addresses the core purpose of a classroom, so it belongs to the class of relevant arguments; II rests only on personal liking.'),

            Q('Syllogisms & Logical Deduction', 'Statement: Should public transport be made completely free for all citizens?<br>Arguments: I. No, the huge cost would have to be met by cutting other public services. II. Yes, because everybody likes free things.',
                ['Only argument I is strong', 'Only argument II is strong', 'Both arguments are strong', 'Neither argument is strong'], 0,
                'I points to a concrete trade-off and so is relevant and weighty; II appeals to general liking and carries no logical force.'),

            Q('Syllogisms & Logical Deduction', 'Statement: Should the use of plastic carry bags be completely banned in the country?<br>Arguments: I. Yes, plastic waste severely damages soil, water bodies and animal life. II. No, small shopkeepers need affordable alternatives and time before a total ban.',
                ['Both arguments are strong', 'Only argument I is strong', 'Only argument II is strong', 'Neither argument is strong'], 0,
                'Both raise substantive and relevant consequences — environmental harm and practical feasibility — so each belongs to the set of strong arguments.')
        ]
    });
})();
