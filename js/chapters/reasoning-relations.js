/* ===========================================================
   NIMCET Prep 2027 — Chapter test: Blood Relations & Direction Sense
   100 original pattern-based questions covering every topic
   the official syllabus lists for this unit.
   =========================================================== */
(function () {
    const App = window.NIMCET;
    const Q = (topic, q, a, c, why) => ({ section: 'reasoning', topic, q, a, c, why });

    App.registerChapterTest({
        section: 'reasoning',
        unit: 'relations',
        durationMin: 90,
        blurb: 'Family trees, coded relations, compass turns and displacement across 100 questions — short, mechanical and near-guaranteed marks if you draw rather than reason verbally.',
        questions: [

            /* ---------- Direct blood relations (1-16) ---------- */

            Q('Blood Relations & Direction Sense', 'A is the mother of B. B is the sister of C. How is A related to C?',
                ['Mother', 'Aunt', 'Sister', 'Grandmother'], 0,
                'B and C are siblings, so A is mother to both.'),

            Q('Blood Relations & Direction Sense', 'P is the father of Q. Q is the son of R. How is R related to P?',
                ['Wife', 'Sister', 'Mother', 'Daughter'], 0,
                'Q has two parents: P (father) and R. So R is Q\'s mother, i.e. the wife of P.'),

            Q('Blood Relations & Direction Sense', 'X is the brother of Y. Y is the daughter of Z. How is X related to Z?',
                ['Son', 'Brother', 'Father', 'Nephew'], 0,
                'X and Y are siblings, so X is also a child of Z; X is male, hence son.'),

            Q('Blood Relations & Direction Sense', 'A is the son of B. C is the daughter of B. How is C related to A?',
                ['Sister', 'Mother', 'Aunt', 'Cousin'], 0,
                'A and C share the parent B, so they are siblings; C is female, hence sister.'),

            Q('Blood Relations & Direction Sense', 'M is the father of N. N is the father of O. How is M related to O?',
                ['Grandfather', 'Father', 'Uncle', 'Brother'], 0,
                'M → N → O is a three-generation chain, so M is O\'s grandfather.'),

            Q('Blood Relations & Direction Sense', 'Rita is the daughter of Sunil. Sunil is the brother of Kavita. How is Kavita related to Rita?',
                ['Aunt', 'Mother', 'Sister', 'Niece'], 0,
                'Kavita is Rita\'s father\'s sister, i.e. her paternal aunt.'),

            Q('Blood Relations & Direction Sense', 'A is the husband of B. C is the daughter of A. How is B related to C?',
                ['Mother', 'Aunt', 'Sister', 'Daughter'], 0,
                'B is the wife of C\'s father, so B is C\'s mother.'),

            Q('Blood Relations & Direction Sense', 'Ram\'s mother is the sister of Shyam\'s father. How is Shyam related to Ram?',
                ['Cousin', 'Nephew', 'Uncle', 'Brother'], 0,
                'Shyam\'s father is Ram\'s maternal uncle, so Ram and Shyam are cousins.'),

            Q('Blood Relations & Direction Sense', 'P is the sister of Q. Q is the wife of R. How is P related to R?',
                ['Sister-in-law', 'Sister', 'Wife', 'Mother-in-law'], 0,
                'P is the sister of R\'s wife, i.e. R\'s sister-in-law.'),

            Q('Blood Relations & Direction Sense', 'A is the mother of B and C. D is the husband of A. How is D related to B?',
                ['Father', 'Uncle', 'Brother', 'Grandfather'], 0,
                'D is married to B\'s mother and is therefore B\'s father.'),

            Q('Blood Relations & Direction Sense', 'K is the son of L. L is the sister of M. How is M related to K?',
                ['Cannot be determined', 'Maternal uncle', 'Maternal aunt', 'Father'], 0,
                'M is K\'s mother\'s sibling, but the sex of M is never stated, so uncle or aunt cannot be decided.'),

            Q('Blood Relations & Direction Sense', 'Suresh is the brother of Anil. Anil is the son of Vijay. Vijay is married to Sunita. How is Sunita related to Suresh?',
                ['Mother', 'Aunt', 'Sister', 'Grandmother'], 0,
                'Sunita is Vijay\'s wife, hence mother of both Anil and his brother Suresh.'),

            Q('Blood Relations & Direction Sense', 'A is the daughter of B. B is the wife of C. How is C related to A?',
                ['Father', 'Uncle', 'Brother', 'Son'], 0,
                'C is the husband of A\'s mother, so C is A\'s father.'),

            Q('Blood Relations & Direction Sense', 'X is the grandson of Y, and Y is the wife of Z. How is Z related to X?',
                ['Grandfather', 'Father', 'Uncle', 'Brother'], 0,
                'Y is X\'s grandmother; her husband Z is therefore X\'s grandfather.'),

            Q('Blood Relations & Direction Sense', 'Deepak is the son of Ravi. Meena is the daughter of Ravi\'s only brother. How is Meena related to Deepak?',
                ['Cousin', 'Sister', 'Niece', 'Aunt'], 0,
                'Meena\'s father is Deepak\'s paternal uncle, so the two are cousins.'),

            Q('Blood Relations & Direction Sense', 'A is the father of B. B is the mother of C. C is the son of D. How is D related to A?',
                ['Son-in-law', 'Son', 'Grandson', 'Brother'], 0,
                'C\'s parents are B and D, so D is B\'s husband. B is A\'s daughter, hence D is A\'s son-in-law.'),

            /* ---------- Photograph and conversation based (17-26) ---------- */

            Q('Blood Relations & Direction Sense', 'Pointing to a photograph, a man said, "She is the daughter of my grandfather\'s only son." How is the girl in the photograph related to the man?',
                ['Sister', 'Daughter', 'Niece', 'Cousin'], 0,
                'Grandfather\'s only son is the man\'s own father; his daughter is the man\'s sister.'),

            Q('Blood Relations & Direction Sense', 'Pointing to a man, a woman said, "His mother is the only daughter of my mother." How is the woman related to the man?',
                ['Mother', 'Sister', 'Aunt', 'Grandmother'], 0,
                'The only daughter of the woman\'s mother is the woman herself, so she is the man\'s mother.'),

            Q('Blood Relations & Direction Sense', 'Pointing to a photograph, a woman said, "He is the only son of the mother of my brother." How is he related to the woman?',
                ['Brother', 'Son', 'Father', 'Cousin'], 0,
                'The mother of her brother is her own mother; that lady\'s only son is the woman\'s brother.'),

            Q('Blood Relations & Direction Sense', 'Pointing to a lady, Rajan said, "She is the only daughter of my mother\'s mother." How is the lady related to Rajan?',
                ['Mother', 'Aunt', 'Sister', 'Grandmother'], 0,
                'Rajan\'s mother\'s mother is his maternal grandmother; her only daughter is Rajan\'s own mother.'),

            Q('Blood Relations & Direction Sense', 'Introducing a man, a woman said, "His wife is the only daughter of my father." How is the man related to the woman?',
                ['Husband', 'Brother', 'Father', 'Son'], 0,
                'The only daughter of her father is the woman herself, so the man is her husband.'),

            Q('Blood Relations & Direction Sense', 'Pointing to a boy, Seema said, "He is the son of my grandfather\'s only child." How is the boy related to Seema?',
                ['Brother', 'Son', 'Nephew', 'Cousin'], 0,
                'Her grandfather\'s only child is Seema\'s own parent, so that parent\'s son is Seema\'s brother.'),

            Q('Blood Relations & Direction Sense', 'A man, pointing to a woman, said, "Her only brother is the father of my daughter\'s father." How is the woman related to the man?',
                ['Paternal aunt', 'Mother', 'Sister', 'Grandmother'], 0,
                'His daughter\'s father is the man himself, so the woman\'s only brother is the man\'s father. She is therefore his father\'s sister.'),

            Q('Blood Relations & Direction Sense', 'Pointing to a photograph, a girl said, "He is the husband of my mother\'s only daughter." How is the man in the photograph related to the girl?',
                ['Her husband', 'Her brother', 'Her father', 'Her son'], 0,
                'Her mother\'s only daughter is the girl herself, so the man is her husband.'),

            Q('Blood Relations & Direction Sense', 'Looking at a portrait, Rakesh said, "His mother is the wife of my father\'s son. I have no brothers or sisters." Whose portrait was Rakesh looking at?',
                ['His son', 'His nephew', 'His father', 'His cousin'], 0,
                'Having no siblings, "my father\'s son" is Rakesh himself; his wife\'s son is Rakesh\'s son.'),

            Q('Blood Relations & Direction Sense', 'A woman introduced a man as the son of the brother of her mother. How is the man related to the woman?',
                ['Cousin', 'Nephew', 'Uncle', 'Son'], 0,
                'Her mother\'s brother is her maternal uncle; his son is her cousin.'),

            /* ---------- Coded blood relations (27-40) ---------- */

            Q('Blood Relations & Direction Sense', 'If A + B means A is the father of B and A − B means A is the mother of B, then what does P + Q − R mean?',
                ['P is the maternal grandfather of R', 'P is the paternal grandfather of R', 'P is the father of R', 'P is the maternal uncle of R'], 0,
                'P is Q\'s father and Q is R\'s mother, so P is the father of R\'s mother — the maternal grandfather.'),

            Q('Blood Relations & Direction Sense', 'If A × B means A is the brother of B and A ÷ B means A is the sister of B, then what does M × N ÷ O mean?',
                ['M is the brother of O', 'M is the sister of O', 'M is the father of O', 'M is the uncle of O'], 0,
                'M, N and O are siblings; since M is male, M is the brother of O.'),

            Q('Blood Relations & Direction Sense', 'If P + Q means P is the husband of Q, P − Q means P is the sister of Q, and P × Q means P is the daughter of Q, then which expression shows that A is the son-in-law of B?',
                ['A + C × B', 'A × C + B', 'A − C × B', 'B + C × A'], 0,
                'A + C × B reads: A is the husband of C and C is the daughter of B, so A is B\'s son-in-law.'),

            Q('Blood Relations & Direction Sense', 'If A @ B means A is the mother of B and A % B means A is the brother of B, then what does P @ Q % R mean?',
                ['P is the mother of R', 'P is the aunt of R', 'P is the grandmother of R', 'P is the sister of R'], 0,
                'Q is R\'s brother, so P, the mother of Q, is also the mother of R.'),

            Q('Blood Relations & Direction Sense', 'If A ÷ B means A is the son of B and A × B means A is the wife of B, then what does M ÷ N × O mean?',
                ['M is the son of O', 'M is the son-in-law of O', 'M is the grandson of O', 'M is the brother of O'], 0,
                'N is the wife of O and M is the son of N, so M is the son of O as well.'),

            Q('Blood Relations & Direction Sense', 'If A − B means A is the daughter of B and A + B means A is the son of B, then what does X − Y + Z mean?',
                ['X is the granddaughter of Z', 'X is the grandson of Z', 'X is the daughter of Z', 'X is the niece of Z'], 0,
                'Y is the son of Z and X is the daughter of Y, so X is Z\'s granddaughter.'),

            Q('Blood Relations & Direction Sense', 'If P $ Q means P is the sister of Q and P # Q means P is the husband of Q, then what does A # B $ C mean?',
                ['A is the brother-in-law of C', 'A is the brother of C', 'A is the father of C', 'A is the uncle of C'], 0,
                'B is C\'s sister and A is B\'s husband, so A is C\'s brother-in-law.'),

            Q('Blood Relations & Direction Sense', 'If A * B means A is the father of B and A / B means A is the mother of B, then which expression shows that M is the paternal grandmother of N?',
                ['M / X * N', 'M * X / N', 'M / X / N', 'M * X * N'], 0,
                'M / X * N reads: M is the mother of X and X is the father of N, so M is N\'s father\'s mother.'),

            Q('Blood Relations & Direction Sense', 'If A + B means A is the brother of B, A − B means A is the sister of B and A × B means A is the father of B, then what does P × Q + R − S mean?',
                ['P is the father of S', 'P is the grandfather of S', 'P is the uncle of S', 'P is the brother of S'], 0,
                'Q, R and S are siblings, and P is the father of Q, hence the father of S too.'),

            Q('Blood Relations & Direction Sense', 'If M ! N means M is the wife of N and M ? N means M is the daughter of N, then what does P ? Q ! R mean?',
                ['P is the daughter of R', 'P is the sister of R', 'P is the granddaughter of R', 'P is the wife of R'], 0,
                'Q is the wife of R and P is Q\'s daughter, so P is the daughter of R.'),

            Q('Blood Relations & Direction Sense', 'If X @ Y means X is the son of Y and X & Y means X is the sister of Y, then what does P @ Q & R mean?',
                ['P is the nephew of R', 'P is the son of R', 'P is the cousin of R', 'P is the brother of R'], 0,
                'Q is R\'s sister and P is Q\'s son, so P is R\'s nephew.'),

            Q('Blood Relations & Direction Sense', 'If P + Q means P is the father of Q, P × Q means P is the sister of Q and P ÷ Q means P is the wife of Q, then which expression shows that A is the mother of B?',
                ['A ÷ C + B', 'A + C ÷ B', 'A × C + B', 'A ÷ C × B'], 0,
                'A ÷ C + B reads: A is the wife of C and C is the father of B, so A is B\'s mother.'),

            Q('Blood Relations & Direction Sense', 'If A − B means A is the brother of B and A + B means A is the mother of B, then which expression shows that M is the maternal uncle of N?',
                ['M − X + N', 'M + X − N', 'M − X − N', 'M + X + N'], 0,
                'M − X + N reads: M is the brother of X and X is the mother of N, so M is N\'s mother\'s brother.'),

            Q('Blood Relations & Direction Sense', 'If A % B means A is the father of B and A ^ B means A is the son of B, then what does P % Q ^ R indicate (P and R being different persons)?',
                ['P is the husband of R', 'P is the son of R', 'P is the brother of R', 'P is the father of R'], 0,
                'Q\'s father is P, so the other parent R must be Q\'s mother; therefore P is R\'s husband.'),

            /* ---------- Family tree from multiple statements (41-50) ---------- */

            Q('Blood Relations & Direction Sense', 'A is the father of B. C is the daughter of B. D is the brother of B. E is the mother of D. How is E related to C?',
                ['Grandmother', 'Mother', 'Aunt', 'Sister'], 0,
                'E is the mother of D, hence of D\'s brother B as well; C is B\'s daughter, so E is C\'s grandmother.'),

            Q('Blood Relations & Direction Sense', 'P is the mother of Q. Q is the sister of R. R is the son of S. S is the husband of P. How is Q related to S?',
                ['Daughter', 'Son', 'Sister', 'Wife'], 0,
                'S and P are a couple, and Q is their child; Q is female (sister of R), so Q is S\'s daughter.'),

            Q('Blood Relations & Direction Sense', 'A and B are brothers. C is the wife of A. D is the son of B. How is D related to C?',
                ['Nephew', 'Son', 'Cousin', 'Brother'], 0,
                'D is the son of C\'s husband\'s brother, so D is C\'s nephew.'),

            Q('Blood Relations & Direction Sense', 'M is the son of N. N is the daughter of O. O is the wife of P. How is P related to M?',
                ['Maternal grandfather', 'Paternal grandfather', 'Father', 'Maternal uncle'], 0,
                'N is M\'s mother and P is N\'s father, so P is M\'s mother\'s father.'),

            Q('Blood Relations & Direction Sense', 'X is the brother of Y. Z is the father of X. W is the mother of Z. How is W related to Y?',
                ['Grandmother', 'Mother', 'Aunt', 'Sister'], 0,
                'Z is father of both X and Y; W is Z\'s mother, hence Y\'s grandmother.'),

            Q('Blood Relations & Direction Sense', 'A is the son of B. B is married to C. C is the daughter of D. How is D related to A?',
                ['Maternal grandfather', 'Paternal grandfather', 'Maternal uncle', 'Father'], 0,
                'C is female and is A\'s mother; D is C\'s father, so D is A\'s maternal grandfather.'),

            Q('Blood Relations & Direction Sense', 'Ravi is the son of Ajay. Meena is the daughter of Ajay. Sonu is the son of Meena. How is Ravi related to Sonu?',
                ['Maternal uncle', 'Paternal uncle', 'Brother', 'Father'], 0,
                'Ravi and Meena are siblings; Sonu is Meena\'s son, so Ravi is Sonu\'s mother\'s brother.'),

            Q('Blood Relations & Direction Sense', 'A is the father of C, and D is the son of B. E is the brother of A. If C is the sister of D, how is B related to E?',
                ['Sister-in-law', 'Sister', 'Wife', 'Cousin'], 0,
                'C and D are siblings, so B is also C\'s parent, i.e. A\'s wife. E is A\'s brother, so B is E\'s sister-in-law.'),

            Q('Blood Relations & Direction Sense', 'P is the brother of Q. R is the sister of Q. S is the father of P. T is the mother of R. How many children do S and T have?',
                ['Three', 'Two', 'Four', 'Five'], 0,
                'S and T are the parents of the sibling group P, Q and R — three children.'),

            Q('Blood Relations & Direction Sense', 'A is the mother of B and C. D is the husband of C. E is the daughter of D. How is A related to E?',
                ['Grandmother', 'Mother', 'Aunt', 'Sister'], 0,
                'E is the daughter of C and D; C is A\'s daughter, so A is E\'s grandmother.'),

            /* ---------- Relation naming and in-laws (51-58) ---------- */

            Q('Blood Relations & Direction Sense', 'Your mother\'s brother\'s son is your:',
                ['Cousin', 'Nephew', 'Uncle', 'Brother-in-law'], 0,
                'Mother\'s brother is the maternal uncle; his son is a cousin.'),

            Q('Blood Relations & Direction Sense', 'Your father\'s sister is your:',
                ['Paternal aunt', 'Maternal aunt', 'Sister-in-law', 'Cousin'], 0,
                'A sister on the father\'s side is called the paternal aunt.'),

            Q('Blood Relations & Direction Sense', 'Your sister\'s husband is your:',
                ['Brother-in-law', 'Son-in-law', 'Nephew', 'Cousin'], 0,
                'A husband acquired through a sibling is a brother-in-law.'),

            Q('Blood Relations & Direction Sense', 'Your wife\'s brother\'s son is your:',
                ['Nephew', 'Cousin', 'Brother-in-law', 'Son-in-law'], 0,
                'Your wife\'s brother is your brother-in-law; his son is your nephew.'),

            Q('Blood Relations & Direction Sense', 'Your brother\'s daughter is your:',
                ['Niece', 'Cousin', 'Daughter-in-law', 'Sister'], 0,
                'A sibling\'s daughter is a niece.'),

            Q('Blood Relations & Direction Sense', 'Your mother\'s mother\'s only son is your:',
                ['Maternal uncle', 'Paternal uncle', 'Father', 'Cousin'], 0,
                'Your maternal grandmother\'s son is your mother\'s brother — the maternal uncle.'),

            Q('Blood Relations & Direction Sense', 'The mother of your wife is your:',
                ['Mother-in-law', 'Aunt', 'Grandmother', 'Sister-in-law'], 0,
                'A spouse\'s mother is the mother-in-law.'),

            Q('Blood Relations & Direction Sense', 'Your son\'s wife is your:',
                ['Daughter-in-law', 'Sister-in-law', 'Niece', 'Granddaughter'], 0,
                'A son\'s wife is the daughter-in-law.'),

            /* ---------- Direction and distance, multi-leg journeys (59-72) ---------- */

            Q('Blood Relations & Direction Sense', 'A man walks 5 km towards north, then 3 km towards east and then 5 km towards south. How far and in which direction is he from the starting point?',
                ['3 km towards east', '3 km towards west', '5 km towards east', '8 km towards east'], 0,
                'The 5 km north and 5 km south cancel; only the 3 km east leg remains.'),

            Q('Blood Relations & Direction Sense', 'Ravi walks 10 m towards south, turns left and walks 5 m, then turns left and walks 10 m. How far and in which direction is he from the starting point?',
                ['5 m towards east', '5 m towards west', '10 m towards east', '15 m towards north'], 0,
                'Facing south, left is east (5 m east); the next left faces north and cancels the 10 m south leg, leaving 5 m east.'),

            Q('Blood Relations & Direction Sense', 'A person goes 4 km towards east, then 3 km towards north and then 4 km towards west. How far and in which direction is he from the start?',
                ['3 km towards north', '4 km towards north', '3 km towards south', '11 km towards north'], 0,
                'The east and west legs of 4 km cancel, leaving the 3 km north leg.'),

            Q('Blood Relations & Direction Sense', 'Rahul walks 20 m towards north, turns right and walks 30 m, turns right and walks 35 m, turns left and walks 15 m, then turns left and walks 15 m. How far and in which direction is he from the starting point?',
                ['45 m towards east', '30 m towards east', '45 m towards west', '15 m towards north'], 0,
                'Vertically: 20 north − 35 south + 15 north = 0. Horizontally: 30 east + 15 east = 45 m east.'),

            Q('Blood Relations & Direction Sense', 'A man travels 8 km towards west, then 6 km towards north and then 8 km towards east. How far is he from the starting point?',
                ['6 km towards north', '8 km towards north', '10 km towards north', '6 km towards south'], 0,
                'The 8 km west and 8 km east cancel, leaving 6 km north.'),

            Q('Blood Relations & Direction Sense', 'Starting from a point, Sunil walked 12 m towards north, turned left and walked 8 m, turned left and walked 12 m, then turned right and walked 6 m. How far and in which direction is he from the starting point?',
                ['14 m towards west', '8 m towards west', '14 m towards east', '6 m towards west'], 0,
                'North 12 and south 12 cancel; west legs of 8 m and 6 m add to 14 m west.'),

            Q('Blood Relations & Direction Sense', 'A boy cycles 15 km towards east, 10 km towards north, 5 km towards west and 10 km towards south. Where is he now with respect to the start?',
                ['10 km towards east', '5 km towards east', '20 km towards east', '10 km towards west'], 0,
                'North and south legs cancel; 15 km east − 5 km west = 10 km east.'),

            Q('Blood Relations & Direction Sense', 'Ramesh walks 25 m towards south, turns right and walks 20 m, turns right and walks 25 m, then turns left and walks 15 m. How far and in which direction is he from the start?',
                ['35 m towards west', '20 m towards west', '35 m towards east', '15 m towards west'], 0,
                'Facing south, right is west (20 m); the next right faces north and cancels 25 m south; the final left is west again, giving 20 + 15 = 35 m west.'),

            Q('Blood Relations & Direction Sense', 'A man walks 6 km towards north, turns right and walks 4 km, turns right and walks 6 km, then turns left and walks 3 km. How far and in which direction is he from the start?',
                ['7 km towards east', '4 km towards east', '7 km towards west', '3 km towards south'], 0,
                'North 6 and south 6 cancel; east legs 4 km and 3 km add to 7 km east.'),

            Q('Blood Relations & Direction Sense', 'A man goes 10 km towards north, 6 km towards east, 4 km towards south and 6 km towards west. How far and in which direction is he from the starting point?',
                ['6 km towards north', '4 km towards north', '6 km towards east', '10 km towards north'], 0,
                'East and west legs cancel; 10 km north − 4 km south = 6 km north.'),

            Q('Blood Relations & Direction Sense', 'Village Q is 20 km to the east of village P. Village R is 15 km to the north of Q. Village S is 20 km to the west of R. Where is S with respect to P?',
                ['15 km towards north', '15 km towards south', '20 km towards east', '35 km towards north'], 0,
                'The 20 km east and 20 km west cancel, so S lies exactly 15 km north of P.'),

            Q('Blood Relations & Direction Sense', 'From his house Rohan went 15 km to the north, then turned west and covered 10 km, then turned south and covered 5 km, and finally turned east and covered 10 km. How far and in which direction is he from his house?',
                ['10 km towards north', '10 km towards south', '20 km towards north', '10 km towards west'], 0,
                'West 10 and east 10 cancel; 15 km north − 5 km south = 10 km north.'),

            Q('Blood Relations & Direction Sense', 'A man walks 4 km towards north, then turns 90° clockwise and walks 3 km, then turns 90° clockwise and walks 4 km. How far and in which direction is he from the start?',
                ['3 km towards east', '3 km towards west', '5 km towards east', '4 km towards north'], 0,
                'The first turn faces him east (3 km), the second faces him south, cancelling the 4 km north leg.'),

            Q('Blood Relations & Direction Sense', 'Ankit drives 12 km towards east, turns left and drives 9 km, then turns left and drives 12 km. How far and in which direction is he from the starting point?',
                ['9 km towards north', '9 km towards south', '12 km towards north', '21 km towards north'], 0,
                'Facing east, left is north (9 km); the next left faces west and cancels the 12 km east leg.'),

            /* ---------- Shortest distance using Pythagoras (73-82) ---------- */

            Q('Blood Relations & Direction Sense', 'A man walks 4 km towards north and then 3 km towards east. How far is he from the starting point?',
                ['5 km', '7 km', '1 km', '12 km'], 0,
                'The legs are perpendicular, so distance = √(4² + 3²) = √25 = 5 km.'),

            Q('Blood Relations & Direction Sense', 'A person walks 6 m towards south and then 8 m towards west. What is his shortest distance from the starting point?',
                ['10 m', '14 m', '2 m', '12 m'], 0,
                'Distance = √(6² + 8²) = √100 = 10 m.'),

            Q('Blood Relations & Direction Sense', 'Ramu walks 5 km towards east and then 12 km towards north. How far is he from the point where he started?',
                ['13 km', '17 km', '7 km', '15 km'], 0,
                'Distance = √(5² + 12²) = √169 = 13 km.'),

            Q('Blood Relations & Direction Sense', 'A man goes 9 m towards north and then 12 m towards east. What is the straight-line distance from his starting point?',
                ['15 m', '21 m', '3 m', '18 m'], 0,
                'Distance = √(9² + 12²) = √225 = 15 m.'),

            Q('Blood Relations & Direction Sense', 'A man walks 10 m towards north, turns right and walks 5 m, turns right and walks 4 m, then turns left and walks 3 m. How far is he from the starting point?',
                ['10 m', '14 m', '8 m', '12 m'], 0,
                'Net displacement is 6 m north and 8 m east, so distance = √(6² + 8²) = 10 m.'),

            Q('Blood Relations & Direction Sense', 'Ravi walks 12 m towards west, turns left and walks 4 m, turns left and walks 7 m, then turns right and walks 8 m. How far is he from the starting point?',
                ['13 m', '17 m', '11 m', '15 m'], 0,
                'Net displacement is 5 m west (12 − 7) and 12 m south (4 + 8), so distance = √(5² + 12²) = 13 m.'),

            Q('Blood Relations & Direction Sense', 'A cyclist rides 6 km towards south and then turns east and rides 8 km. What is the shortest distance he must cover to return to the start?',
                ['10 km', '14 km', '7 km', '12 km'], 0,
                'Distance = √(6² + 8²) = 10 km along the straight line back.'),

            Q('Blood Relations & Direction Sense', 'A man walks 15 m towards north, then turns right and walks 20 m. How far is he from the starting point?',
                ['25 m', '35 m', '5 m', '30 m'], 0,
                'The two legs are perpendicular, so distance = √(15² + 20²) = √625 = 25 m.'),

            Q('Blood Relations & Direction Sense', 'From point A, Ram walks 20 m towards east to reach B, then 15 m towards north to reach C. What is the distance AC and the direction of C from A?',
                ['25 m, north-east', '35 m, north-east', '25 m, south-east', '20 m, north'], 0,
                'AC = √(20² + 15²) = 25 m, and C lies east as well as north of A, i.e. north-east.'),

            Q('Blood Relations & Direction Sense', 'A man walks 20 m towards north, turns right and walks 12 m, then turns right and walks 4 m. How far is he from the starting point?',
                ['20 m', '36 m', '16 m', '24 m'], 0,
                'Net displacement is 16 m north (20 − 4) and 12 m east, so distance = √(16² + 12²) = 20 m.'),

            /* ---------- Final facing direction after turns (83-92) ---------- */

            Q('Blood Relations & Direction Sense', 'A man is facing north. He turns 90° clockwise, then 180°, and then 90° anticlockwise. Which direction is he facing now?',
                ['South', 'North', 'East', 'West'], 0,
                'North → east (90° cw) → west (180°) → south (90° acw).'),

            Q('Blood Relations & Direction Sense', 'A man facing south turns 270° in the clockwise direction. Which direction is he facing now?',
                ['East', 'West', 'North', 'South'], 0,
                'South → west (90°) → north (180°) → east (270°) clockwise.'),

            Q('Blood Relations & Direction Sense', 'A boy facing west turns 90° anticlockwise and then 180° clockwise. Which direction is he facing now?',
                ['North', 'South', 'East', 'West'], 0,
                'West → south (90° acw) → north (180° cw from south).'),

            Q('Blood Relations & Direction Sense', 'A boy is facing north-west. He turns 180°. Which direction is he facing now?',
                ['South-east', 'North-east', 'South-west', 'North-west'], 0,
                'A 180° turn always gives the opposite direction, and the opposite of north-west is south-east.'),

            Q('Blood Relations & Direction Sense', 'A man starts walking facing north, takes a right turn, then a left turn, and then two successive right turns. Which direction is he facing now?',
                ['South', 'North', 'East', 'West'], 0,
                'North → east → north → east → south.'),

            Q('Blood Relations & Direction Sense', 'Facing east, a man turns left, then left again and then right. Which direction is he facing now?',
                ['North', 'South', 'East', 'West'], 0,
                'East → north → west → north.'),

            Q('Blood Relations & Direction Sense', 'A man facing south turns left, walks a while, turns right, walks again and then turns right once more. Which direction is he facing now?',
                ['West', 'East', 'North', 'South'], 0,
                'South → east (left) → south (right) → west (right).'),

            Q('Blood Relations & Direction Sense', 'If the compass is rotated so that south-east becomes north and north-east becomes west, then what will west become?',
                ['South-east', 'North-west', 'South', 'North-east'], 0,
                'The rotation is 135° anticlockwise; rotating west by 135° anticlockwise gives south-east.'),

            Q('Blood Relations & Direction Sense', 'A man facing north turns 135° clockwise and then 180° anticlockwise. Which direction is he facing now?',
                ['North-west', 'South-east', 'South-west', 'North-east'], 0,
                'North → south-east (135° cw); turning 180° anticlockwise from south-east gives north-west.'),

            Q('Blood Relations & Direction Sense', 'Rita is facing west. She turns 90° clockwise, then 270° clockwise and then 90° anticlockwise. Which direction is she facing now?',
                ['South', 'North', 'East', 'West'], 0,
                'West → north (90° cw) → west (270° cw) → south (90° acw).'),

            /* ---------- Shadow based direction (93-96) ---------- */

            Q('Blood Relations & Direction Sense', 'One morning just after sunrise, Vikram was standing facing a pole. The shadow of the pole fell exactly to his right. Which direction was he facing?',
                ['South', 'North', 'East', 'West'], 0,
                'At sunrise the sun is in the east, so shadows fall towards the west. West on his right means he faces south.'),

            Q('Blood Relations & Direction Sense', 'One evening before sunset, Rekha was walking and her shadow fell exactly in front of her. In which direction was she walking?',
                ['East', 'West', 'North', 'South'], 0,
                'In the evening the sun is in the west, so shadows fall towards the east; the shadow being in front means she walked east.'),

            Q('Blood Relations & Direction Sense', 'One morning just after sunrise, Ravi and Ajay were talking to each other face to face. If Ajay\'s shadow fell exactly to the left of Ravi, which direction was Ajay facing?',
                ['North', 'South', 'East', 'West'], 0,
                'Shadows fall west at sunrise; west on Ravi\'s left means Ravi faces south, so Ajay, facing him, faces north.'),

            Q('Blood Relations & Direction Sense', 'At sunrise a man noticed that his shadow fell exactly behind him. Which direction was he facing?',
                ['East', 'West', 'North', 'South'], 0,
                'The shadow points west at sunrise; if it is behind him, he must be facing east — towards the sun.'),

            /* ---------- Displacement where legs cancel (97-100) ---------- */

            Q('Blood Relations & Direction Sense', 'A man walks 5 km towards east and then 5 km towards west. How far is he from the starting point?',
                ['0 km', '10 km', '5 km', '2.5 km'], 0,
                'The two legs are equal and opposite, so the net displacement is zero.'),

            Q('Blood Relations & Direction Sense', 'A person walks 8 m towards north, 6 m towards east, 8 m towards south and 6 m towards west. What is his displacement from the starting point?',
                ['0 m', '28 m', '14 m', '2 m'], 0,
                'He traces a closed rectangle and returns to the start, so displacement is zero (though the path length is 28 m).'),

            Q('Blood Relations & Direction Sense', 'A boy runs 12 m towards north, turns right and runs 5 m, turns right and runs 12 m, then turns right and runs 5 m. Where is he now?',
                ['At the starting point', '5 m east of the start', '12 m north of the start', '10 m from the start'], 0,
                'Four right turns with matching leg lengths complete a rectangle, bringing him back to the start.'),

            Q('Blood Relations & Direction Sense', 'A car moves 20 km towards north, 15 km towards east, 20 km towards south and 25 km towards west. How far and in which direction is it from the starting point?',
                ['10 km towards west', '10 km towards east', '40 km towards west', '0 km'], 0,
                'North and south legs cancel; 25 km west − 15 km east leaves 10 km west.')
        ]
    });
})();
