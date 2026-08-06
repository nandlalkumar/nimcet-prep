/* ===========================================================
   NIMCET Prep 2027 — Chapter test: Logical Venn & Set Reasoning
   100 original pattern-based questions covering every topic
   the official syllabus lists for this unit.
   =========================================================== */
(function () {
    const App = window.NIMCET;
    const Q = (topic, q, a, c, why) => ({ section: 'reasoning', topic, q, a, c, why });

    App.registerChapterTest({
        section: 'reasoning',
        unit: 'venn',
        durationMin: 90,
        blurb: 'Class-inclusion diagrams, two- and three-set counting and maximum/minimum overlap across 100 questions — shares its whole toolkit with Set Theory in Mathematics.',
        questions: [

            /* ---------- A. Logical Venn diagrams / class inclusion (1–22) ---------- */

            Q('Logical Venn & Set Reasoning', 'Which diagram best represents Doctors, Surgeons and Human Beings?', ['Surgeons inside Doctors, and Doctors inside Human Beings', 'Three separate circles', 'Three fully overlapping circles', 'Doctors inside Surgeons'], 0,
                'Every surgeon is a doctor and every doctor is a human being.'),

            Q('Logical Venn & Set Reasoning', 'Which of the following diagrams best represents the relationship between Pen, Pencil and Stationery?', ['Two separate circles for Pen and Pencil, both lying inside a larger circle for Stationery', 'Pen inside Pencil, and Pencil inside Stationery', 'Three circles overlapping one another', 'Stationery inside Pen, with Pencil kept separate'], 0,
                'A pen is never a pencil, so the two classes are disjoint, but both are kinds of stationery.'),

            Q('Logical Venn & Set Reasoning', 'Which of the following diagrams best represents the relationship between India, Kerala and Kochi?', ['Kochi inside Kerala, and Kerala inside India', 'India inside Kerala, and Kerala inside Kochi', 'Three separate circles', 'Kochi and Kerala overlapping, both lying outside India'], 0,
                'Kochi ⊆ Kerala ⊆ India, so the diagram is three concentric circles.'),

            Q('Logical Venn & Set Reasoning', 'Which of the following diagrams best represents the relationship between Males, Fathers and Brothers?', ['Fathers and Brothers as two overlapping circles, both lying entirely inside Males', 'Fathers inside Brothers, and Brothers inside Males', 'Three completely separate circles', 'Males and Fathers overlapping, with Brothers separate from both'], 0,
                'All fathers and all brothers are males, and a man can be both a father and a brother, so the two inner circles overlap.'),

            Q('Logical Venn & Set Reasoning', 'Which of the following diagrams best represents the relationship between Engineers, Cricket players and Human beings?', ['Engineers and Cricket players as two overlapping circles, both lying inside Human beings', 'Engineers inside Cricket players, and Cricket players inside Human beings', 'Three completely separate circles', 'Human beings inside Engineers, with Cricket players separate'], 0,
                'Some engineers play cricket, so those two classes overlap; both are subsets of human beings.'),

            Q('Logical Venn & Set Reasoning', 'Which of the following diagrams best represents the relationship between Dogs, Cats and Animals?', ['Two separate circles for Dogs and Cats, both lying inside Animals', 'Dogs and Cats as overlapping circles inside Animals', 'Dogs inside Cats, and Cats inside Animals', 'Three completely separate circles'], 0,
                'No dog is a cat, so the classes are disjoint; both are contained in Animals.'),

            Q('Logical Venn & Set Reasoning', 'Which of the following diagrams best represents the relationship between Vegetables, Potatoes and Fruits?', ['Potatoes inside Vegetables, with Fruits as a separate circle outside Vegetables', 'Potatoes inside Fruits, and Fruits inside Vegetables', 'Vegetables and Fruits overlapping, with Potatoes in the common part', 'Three mutually overlapping circles'], 0,
                'Potato is a vegetable; the class of fruits is disjoint from the class of vegetables.'),

            Q('Logical Venn & Set Reasoning', 'Which of the following diagrams best represents the relationship between Book, Novel and Dictionary?', ['Novel and Dictionary as two separate circles, both lying inside Book', 'Novel and Dictionary as overlapping circles inside Book', 'Book inside Novel, and Novel inside Dictionary', 'Three completely separate circles'], 0,
                'A novel is never a dictionary, but both are books.'),

            Q('Logical Venn & Set Reasoning', 'Which of the following diagrams best represents the relationship between Lion, Elephant and Carnivore?', ['Lion inside Carnivore, with Elephant as a separate circle outside Carnivore', 'Both Lion and Elephant inside Carnivore', 'Elephant inside Lion, and Lion inside Carnivore', 'Three mutually overlapping circles'], 0,
                'The lion is a carnivore; the elephant is a herbivore and therefore lies outside that circle.'),

            Q('Logical Venn & Set Reasoning', 'Which of the following diagrams best represents the relationship between Teachers, Women and Mothers?', ['Mothers lying wholly inside Women, with Teachers overlapping both Women and Mothers', 'Teachers inside Women, and Women inside Mothers', 'Three completely separate circles', 'Women and Mothers as separate circles, both lying inside Teachers'], 0,
                'Every mother is a woman; teachers may be men or women, and some teachers are mothers.'),

            Q('Logical Venn & Set Reasoning', 'Which of the following diagrams best represents the relationship between Delhi, India and Asia?', ['Delhi inside India, and India inside Asia', 'Asia inside India, and India inside Delhi', 'Delhi and India overlapping, both inside Asia', 'Three completely separate circles'], 0,
                'Delhi ⊆ India ⊆ Asia gives three nested circles.'),

            Q('Logical Venn & Set Reasoning', 'Which of the following diagrams best represents the relationship between Rectangle, Square and Rhombus?', ['Rectangle and Rhombus as two overlapping circles, with Square lying entirely in the common region', 'Square inside Rectangle, and Rectangle inside Rhombus', 'Rhombus inside Square, and Square inside Rectangle', 'Three completely separate circles'], 0,
                'A square is exactly a figure that is both a rectangle and a rhombus, so it occupies their intersection.'),

            Q('Logical Venn & Set Reasoning', 'Which of the following diagrams best represents the relationship between Students, Girls and Boys?', ['Girls and Boys as two separate circles, each partly overlapping the circle of Students', 'Girls and Boys as separate circles, both lying wholly inside Students', 'Students inside Girls, and Girls inside Boys', 'Three mutually overlapping circles'], 0,
                'Girls and boys are disjoint classes, and only some of them are students.'),

            Q('Logical Venn & Set Reasoning', 'Which of the following diagrams best represents the relationship between Bengaluru, Karnataka and Bihar?', ['Bengaluru inside Karnataka, with Bihar as a completely separate circle', 'Bengaluru inside Bihar, and Bihar inside Karnataka', 'Karnataka and Bihar overlapping, with Bengaluru in the common part', 'Three mutually overlapping circles'], 0,
                'Bengaluru is a city of Karnataka, while Bihar is a different state having nothing in common with either.'),

            Q('Logical Venn & Set Reasoning', 'In a Venn diagram, the circle for Poets lies wholly inside the circle for Writers, and the circle for Writers lies wholly inside the circle for Human beings. Which statement must be true?', ['Every poet is a human being', 'Every human being is a poet', 'Some writers are not human beings', 'No poet is a writer'], 0,
                'Nesting gives Poets ⊆ Writers ⊆ Human beings, so every poet is a human being.'),

            Q('Logical Venn & Set Reasoning', 'Which of the following diagrams best represents the relationship between Whale, Fish and Mammal?', ['Whale inside Mammal, with Fish as a separate circle not touching Mammal', 'Whale inside Fish, and Fish inside Mammal', 'Whale in the overlap of Fish and Mammal', 'Three completely separate circles'], 0,
                'A whale is a mammal, not a fish, and no fish is a mammal.'),

            Q('Logical Venn & Set Reasoning', 'Which of the following diagrams best represents the relationship between Nurses, Women and Human beings?', ['Nurses and Women as two overlapping circles, both lying inside Human beings', 'Nurses lying wholly inside Women, and Women inside Human beings', 'Three completely separate circles', 'Human beings inside Nurses, with Women separate'], 0,
                'Not every nurse is a woman and not every woman is a nurse, so the circles overlap; both are subsets of human beings.'),

            Q('Logical Venn & Set Reasoning', 'If A ⊆ B and B ⊆ C, which of the following must be true?', ['A ⊆ C', 'C ⊆ A', 'A and C are disjoint', 'A = C always'], 0,
                'Class inclusion is transitive, so every element of A lies in B and hence in C.'),

            Q('Logical Venn & Set Reasoning', 'All squares are rectangles and all rectangles are quadrilaterals. Which conclusion definitely follows?', ['All squares are quadrilaterals', 'All quadrilaterals are squares', 'Some rectangles are not quadrilaterals', 'No square is a quadrilateral'], 0,
                'Squares ⊆ Rectangles ⊆ Quadrilaterals, so all squares are quadrilaterals.'),

            Q('Logical Venn & Set Reasoning', 'Some pens are pencils. All pencils are erasers. Which conclusion definitely follows?', ['Some pens are erasers', 'All pens are erasers', 'No pen is an eraser', 'All erasers are pens'], 0,
                'The pens that are pencils must also be erasers, so at least some pens are erasers.'),

            Q('Logical Venn & Set Reasoning', 'All MCA students are graduates. No graduate is illiterate. Which conclusion definitely follows?', ['No MCA student is illiterate', 'Some MCA students are illiterate', 'All graduates are MCA students', 'Some illiterates are graduates'], 0,
                'MCA students lie inside Graduates, and the Graduates circle is disjoint from Illiterates.'),

            Q('Logical Venn & Set Reasoning', 'If X ⊆ Y, then which of the following is always true?', ['Y′ ⊆ X′', 'X′ ⊆ Y′', 'X ∩ Y = ∅', 'X ∪ Y = X'], 0,
                'Taking complements reverses inclusion: anything outside Y must also be outside X.'),

            /* ---------- B. Two-set counting (23–50) ---------- */

            Q('Logical Venn & Set Reasoning', 'In a class of 60 students, 35 play cricket, 30 play football and 15 play both. How many students play at least one of the two games?', ['50', '45', '55', '65'], 0,
                'n(C ∪ F) = 35 + 30 − 15 = 50.'),

            Q('Logical Venn & Set Reasoning', 'In a class of 60 students, 35 play cricket, 30 play football and 15 play both. How many students play neither game?', ['10', '15', '5', '20'], 0,
                'At least one = 35 + 30 − 15 = 50, so neither = 60 − 50 = 10.'),

            Q('Logical Venn & Set Reasoning', 'In a class of 60 students, 35 play cricket, 30 play football and 15 play both. How many play cricket only?', ['20', '15', '25', '35'], 0,
                'Only cricket = 35 − 15 = 20.'),

            Q('Logical Venn & Set Reasoning', 'In a class of 60 students, 35 play cricket, 30 play football and 15 play both. How many play football only?', ['15', '20', '10', '30'], 0,
                'Only football = 30 − 15 = 15.'),

            Q('Logical Venn & Set Reasoning', 'In a colony of 100 families, 60 read The Hindu, 50 read The Times of India and 20 read both. How many families read at least one newspaper?', ['90', '80', '110', '70'], 0,
                'n(H ∪ T) = 60 + 50 − 20 = 90.'),

            Q('Logical Venn & Set Reasoning', 'In a colony of 100 families, 60 read The Hindu, 50 read The Times of India and 20 read both. How many families read exactly one newspaper?', ['70', '90', '50', '80'], 0,
                'Exactly one = (60 − 20) + (50 − 20) = 40 + 30 = 70.'),

            Q('Logical Venn & Set Reasoning', 'In a survey of 200 people, 120 like tea and 100 like coffee. If every person likes at least one of them, how many like both?', ['20', '30', '40', '10'], 0,
                'n(T ∩ C) = 120 + 100 − 200 = 20.'),

            Q('Logical Venn & Set Reasoning', 'In a class of 40 students, 25 study Mathematics, 20 study Physics and 5 study neither. How many study both subjects?', ['10', '5', '15', '12'], 0,
                'At least one = 40 − 5 = 35, so both = 25 + 20 − 35 = 10.'),

            Q('Logical Venn & Set Reasoning', 'In a class of 40 students, 25 study Mathematics, 20 study Physics and 5 study neither. How many study Mathematics only?', ['15', '10', '20', '5'], 0,
                'Both = 10, so only Mathematics = 25 − 10 = 15.'),

            Q('Logical Venn & Set Reasoning', 'In a group of 80 people, 45 speak Hindi, 40 speak English and 10 speak neither language. How many speak both languages?', ['15', '5', '25', '20'], 0,
                'At least one = 80 − 10 = 70, so both = 45 + 40 − 70 = 15.'),

            Q('Logical Venn & Set Reasoning', 'In a group of 80 people, 45 speak Hindi, 40 speak English and 10 speak neither language. How many speak English only?', ['25', '30', '15', '20'], 0,
                'Both = 15, so only English = 40 − 15 = 25.'),

            Q('Logical Venn & Set Reasoning', 'Of 150 customers in a store, 90 bought soap, 70 bought shampoo and 30 bought both. How many customers bought neither item?', ['20', '30', '10', '40'], 0,
                'Buyers of at least one = 90 + 70 − 30 = 130, so neither = 150 − 130 = 20.'),

            Q('Logical Venn & Set Reasoning', 'Of 150 customers in a store, 90 bought soap, 70 bought shampoo and 30 bought both. How many bought exactly one of the two items?', ['100', '130', '90', '70'], 0,
                'Exactly one = (90 − 30) + (70 − 30) = 60 + 40 = 100.'),

            Q('Logical Venn & Set Reasoning', 'If n(A) = 40, n(B) = 30 and n(A ∪ B) = 60, then n(A ∩ B) is', ['10', '20', '30', '70'], 0,
                'n(A ∩ B) = 40 + 30 − 60 = 10.'),

            Q('Logical Venn & Set Reasoning', 'If n(A) = 25, n(B) = 35 and n(A ∩ B) = 12, then n(A ∪ B) is', ['48', '60', '72', '38'], 0,
                'n(A ∪ B) = 25 + 35 − 12 = 48.'),

            Q('Logical Venn & Set Reasoning', 'If n(A ∪ B) = 70, n(A ∩ B) = 15 and n(A) = 40, then n(B) is', ['45', '55', '30', '25'], 0,
                'n(B) = n(A ∪ B) + n(A ∩ B) − n(A) = 70 + 15 − 40 = 45.'),

            Q('Logical Venn & Set Reasoning', 'If n(A − B) = 18 and n(A ∩ B) = 7, then n(A) is', ['25', '11', '18', '32'], 0,
                'A is split into A − B and A ∩ B, so n(A) = 18 + 7 = 25.'),

            Q('Logical Venn & Set Reasoning', 'In a class of 50 students, 30 passed Mathematics, 25 passed English and 10 failed in both. How many passed in both subjects?', ['15', '10', '20', '5'], 0,
                'Passed at least one = 50 − 10 = 40, so both = 30 + 25 − 40 = 15.'),

            Q('Logical Venn & Set Reasoning', 'In a class of 50 students, 30 passed Mathematics, 25 passed English and 10 failed in both. How many passed in English only?', ['10', '15', '20', '25'], 0,
                'Both = 15, so English only = 25 − 15 = 10.'),

            Q('Logical Venn & Set Reasoning', 'In a group of 500 people, 285 can read Hindi, 195 can read English and 115 can read both. How many can read neither language?', ['135', '145', '115', '365'], 0,
                'At least one = 285 + 195 − 115 = 365, so neither = 500 − 365 = 135.'),

            Q('Logical Venn & Set Reasoning', 'In a survey of 60 people, 25 use brand A soap, 30 use brand B soap and 8 use both. How many use neither brand?', ['13', '5', '17', '10'], 0,
                'At least one = 25 + 30 − 8 = 47, so neither = 60 − 47 = 13.'),

            Q('Logical Venn & Set Reasoning', 'In a town, 65% of the people read newspaper A, 40% read newspaper B and 25% read both. What percentage reads at least one newspaper?', ['80%', '75%', '85%', '105%'], 0,
                '65 + 40 − 25 = 80 per cent.'),

            Q('Logical Venn & Set Reasoning', 'In a town, 65% of the people read newspaper A, 40% read newspaper B and 25% read both. What percentage reads newspaper A only?', ['40%', '25%', '65%', '15%'], 0,
                'Only A = 65 − 25 = 40 per cent.'),

            Q('Logical Venn & Set Reasoning', 'Among 90 students, 40 take Mathematics only, 25 take Physics only and 15 take both. How many students take neither subject?', ['10', '15', '20', '25'], 0,
                'Students taking at least one = 40 + 25 + 15 = 80, so neither = 90 − 80 = 10.'),

            Q('Logical Venn & Set Reasoning', 'Among 90 students, 40 take Mathematics only, 25 take Physics only and 15 take both. How many students take Mathematics?', ['55', '40', '65', '50'], 0,
                'n(M) = only Mathematics + both = 40 + 15 = 55.'),

            Q('Logical Venn & Set Reasoning', 'In a class every student plays cricket or hockey or both. If 24 play cricket, 18 play hockey and 8 play both, how many students are there in the class?', ['34', '42', '26', '50'], 0,
                'Total = 24 + 18 − 8 = 34, since nobody is left out.'),

            Q('Logical Venn & Set Reasoning', 'In a group of 45 people, 20 like apples, 18 like bananas and 12 like neither fruit. How many like both fruits?', ['5', '7', '10', '3'], 0,
                'At least one = 45 − 12 = 33, so both = 20 + 18 − 33 = 5.'),

            Q('Logical Venn & Set Reasoning', 'Two sets A and B satisfy n(A) = n(B) = 30 and n(A ∪ B) = 45. Then n(A ∩ B) equals', ['15', '10', '20', '25'], 0,
                'n(A ∩ B) = 30 + 30 − 45 = 15.'),

            /* ---------- C. Three-set counting (51–74) ---------- */

            Q('Logical Venn & Set Reasoning', 'In a class of 100 students, 45 study Mathematics, 42 study Physics, 40 study Chemistry, 12 study Mathematics and Physics, 15 study Physics and Chemistry, 10 study Mathematics and Chemistry and 5 study all three. How many study at least one subject?', ['95', '90', '100', '85'], 0,
                'Union = 45 + 42 + 40 − 12 − 15 − 10 + 5 = 95.'),

            Q('Logical Venn & Set Reasoning', 'In a class of 100 students, 45 study Mathematics, 42 study Physics, 40 study Chemistry, 12 study Mathematics and Physics, 15 study Physics and Chemistry, 10 study Mathematics and Chemistry and 5 study all three. How many study none of these subjects?', ['5', '10', '15', '0'], 0,
                'Union = 95, so none = 100 − 95 = 5.'),

            Q('Logical Venn & Set Reasoning', 'In a class of 100 students, 45 study Mathematics, 42 study Physics, 40 study Chemistry, 12 study Mathematics and Physics, 15 study Physics and Chemistry, 10 study Mathematics and Chemistry and 5 study all three. How many study Mathematics only?', ['28', '23', '33', '18'], 0,
                'Only Mathematics = 45 − 12 − 10 + 5 = 28.'),

            Q('Logical Venn & Set Reasoning', 'In a class of 100 students, 45 study Mathematics, 42 study Physics, 40 study Chemistry, 12 study Mathematics and Physics, 15 study Physics and Chemistry, 10 study Mathematics and Chemistry and 5 study all three. How many study Physics only?', ['20', '15', '25', '30'], 0,
                'Only Physics = 42 − 12 − 15 + 5 = 20.'),

            Q('Logical Venn & Set Reasoning', 'In a class of 100 students, 45 study Mathematics, 42 study Physics, 40 study Chemistry, 12 study Mathematics and Physics, 15 study Physics and Chemistry, 10 study Mathematics and Chemistry and 5 study all three. How many study Chemistry only?', ['20', '25', '15', '10'], 0,
                'Only Chemistry = 40 − 15 − 10 + 5 = 20.'),

            Q('Logical Venn & Set Reasoning', 'In a class of 100 students, 45 study Mathematics, 42 study Physics, 40 study Chemistry, 12 study Mathematics and Physics, 15 study Physics and Chemistry, 10 study Mathematics and Chemistry and 5 study all three. How many study exactly two subjects?', ['22', '37', '27', '17'], 0,
                'Exactly two = (12 − 5) + (15 − 5) + (10 − 5) = 7 + 10 + 5 = 22.'),

            Q('Logical Venn & Set Reasoning', 'In a class of 100 students, 45 study Mathematics, 42 study Physics, 40 study Chemistry, 12 study Mathematics and Physics, 15 study Physics and Chemistry, 10 study Mathematics and Chemistry and 5 study all three. How many study exactly one subject?', ['68', '73', '63', '58'], 0,
                'Exactly one = 28 + 20 + 20 = 68.'),

            Q('Logical Venn & Set Reasoning', 'In a class of 100 students, 45 study Mathematics, 42 study Physics, 40 study Chemistry, 12 study Mathematics and Physics, 15 study Physics and Chemistry, 10 study Mathematics and Chemistry and 5 study all three. How many study at least two subjects?', ['27', '22', '32', '37'], 0,
                'At least two = exactly two + all three = 22 + 5 = 27.'),

            Q('Logical Venn & Set Reasoning', 'In a survey of 120 people, 60 read The Hindu, 50 read The Times of India, 45 read The Indian Express, 25 read Hindu and TOI, 20 read TOI and Express, 22 read Hindu and Express, and 10 read all three. How many read at least one newspaper?', ['98', '88', '108', '92'], 0,
                'Union = 60 + 50 + 45 − 25 − 20 − 22 + 10 = 98.'),

            Q('Logical Venn & Set Reasoning', 'In a survey of 120 people, 60 read The Hindu, 50 read The Times of India, 45 read The Indian Express, 25 read Hindu and TOI, 20 read TOI and Express, 22 read Hindu and Express, and 10 read all three. How many read no newspaper?', ['22', '12', '32', '18'], 0,
                'Union = 98, so none = 120 − 98 = 22.'),

            Q('Logical Venn & Set Reasoning', 'In a survey of 120 people, 60 read The Hindu, 50 read The Times of India, 45 read The Indian Express, 25 read Hindu and TOI, 20 read TOI and Express, 22 read Hindu and Express, and 10 read all three. How many read The Hindu only?', ['23', '13', '33', '28'], 0,
                'Only Hindu = 60 − 25 − 22 + 10 = 23.'),

            Q('Logical Venn & Set Reasoning', 'In a survey of 120 people, 60 read The Hindu, 50 read The Times of India, 45 read The Indian Express, 25 read Hindu and TOI, 20 read TOI and Express, 22 read Hindu and Express, and 10 read all three. How many read The Times of India only?', ['15', '25', '20', '10'], 0,
                'Only TOI = 50 − 25 − 20 + 10 = 15.'),

            Q('Logical Venn & Set Reasoning', 'In a survey of 120 people, 60 read The Hindu, 50 read The Times of India, 45 read The Indian Express, 25 read Hindu and TOI, 20 read TOI and Express, 22 read Hindu and Express, and 10 read all three. How many read The Indian Express only?', ['13', '23', '18', '10'], 0,
                'Only Express = 45 − 20 − 22 + 10 = 13.'),

            Q('Logical Venn & Set Reasoning', 'In a survey of 120 people, 60 read The Hindu, 50 read The Times of India, 45 read The Indian Express, 25 read Hindu and TOI, 20 read TOI and Express, 22 read Hindu and Express, and 10 read all three. How many read exactly two newspapers?', ['37', '47', '27', '67'], 0,
                'Exactly two = (25 − 10) + (20 − 10) + (22 − 10) = 15 + 10 + 12 = 37.'),

            Q('Logical Venn & Set Reasoning', 'In a survey of 120 people, 60 read The Hindu, 50 read The Times of India, 45 read The Indian Express, 25 read Hindu and TOI, 20 read TOI and Express, 22 read Hindu and Express, and 10 read all three. How many read exactly one newspaper?', ['51', '61', '41', '47'], 0,
                'Exactly one = 23 + 15 + 13 = 51.'),

            Q('Logical Venn & Set Reasoning', 'Among 200 sportspersons, 100 play cricket, 90 play football, 80 play hockey, 40 play cricket and football, 30 play football and hockey, 35 play cricket and hockey, and 15 play all three. How many play at least one game?', ['180', '170', '190', '165'], 0,
                'Union = 100 + 90 + 80 − 40 − 30 − 35 + 15 = 180.'),

            Q('Logical Venn & Set Reasoning', 'Among 200 sportspersons, 100 play cricket, 90 play football, 80 play hockey, 40 play cricket and football, 30 play football and hockey, 35 play cricket and hockey, and 15 play all three. How many play none of these games?', ['20', '30', '10', '25'], 0,
                'Union = 180, so none = 200 − 180 = 20.'),

            Q('Logical Venn & Set Reasoning', 'Among 200 sportspersons, 100 play cricket, 90 play football, 80 play hockey, 40 play cricket and football, 30 play football and hockey, 35 play cricket and hockey, and 15 play all three. How many play cricket only?', ['40', '25', '50', '35'], 0,
                'Only cricket = 100 − 40 − 35 + 15 = 40.'),

            Q('Logical Venn & Set Reasoning', 'Among 200 sportspersons, 100 play cricket, 90 play football, 80 play hockey, 40 play cricket and football, 30 play football and hockey, 35 play cricket and hockey, and 15 play all three. How many play exactly two games?', ['60', '75', '45', '105'], 0,
                'Exactly two = (40 − 15) + (30 − 15) + (35 − 15) = 25 + 15 + 20 = 60.'),

            Q('Logical Venn & Set Reasoning', 'Among 200 sportspersons, 100 play cricket, 90 play football, 80 play hockey, 40 play cricket and football, 30 play football and hockey, 35 play cricket and hockey, and 15 play all three. How many play exactly one game?', ['105', '95', '115', '120'], 0,
                'Exactly one = 40 + 35 + 30 = 105, where only football = 90 − 40 − 30 + 15 = 35 and only hockey = 80 − 30 − 35 + 15 = 30.'),

            Q('Logical Venn & Set Reasoning', 'Among 200 sportspersons, 100 play cricket, 90 play football, 80 play hockey, 40 play cricket and football, 30 play football and hockey, 35 play cricket and hockey, and 15 play all three. How many play at least two games?', ['75', '60', '90', '45'], 0,
                'At least two = 60 + 15 = 75.'),

            Q('Logical Venn & Set Reasoning', 'If n(A) = 20, n(B) = 25, n(C) = 30, n(A ∩ B) = 10, n(B ∩ C) = 8, n(A ∩ C) = 12 and n(A ∩ B ∩ C) = 5, then n(A ∪ B ∪ C) equals', ['50', '45', '55', '60'], 0,
                'Union = 20 + 25 + 30 − 10 − 8 − 12 + 5 = 50.'),

            Q('Logical Venn & Set Reasoning', 'If n(A ∪ B ∪ C) = 52, n(A) = 25, n(B) = 30, n(C) = 28, n(A ∩ B) = 12, n(B ∩ C) = 14 and n(A ∩ C) = 10, then n(A ∩ B ∩ C) equals', ['5', '8', '3', '10'], 0,
                '52 = 83 − 36 + x gives x = 5; every region then stays non-negative.'),

            Q('Logical Venn & Set Reasoning', 'In a class of 50 students each student plays at least one of cricket, football and hockey. If 30 play cricket, 25 play football, 20 play hockey, 12 play cricket and football, 10 play football and hockey and 8 play cricket and hockey, how many play all three games?', ['5', '3', '7', '10'], 0,
                '50 = 75 − 30 + x gives x = 5.'),

            /* ---------- D. Reading counts from a described diagram (75–84) ---------- */

            Q('Logical Venn & Set Reasoning', 'In a Venn diagram of two circles, the Sports-only region contains 25, the common region contains 8 and the Music-only region contains 30. How many students take at least one of the two activities?', ['63', '55', '71', '47'], 0,
                'Total in the two circles = 25 + 8 + 30 = 63.'),

            Q('Logical Venn & Set Reasoning', 'In a Venn diagram of two circles, the Sports-only region contains 25, the common region contains 8 and the Music-only region contains 30. How many students take Sports?', ['33', '25', '38', '63'], 0,
                'n(Sports) = 25 + 8 = 33.'),

            Q('Logical Venn & Set Reasoning', 'In a Venn diagram of two circles, the Sports-only region contains 25, the common region contains 8 and the Music-only region contains 30. How many students take Music?', ['38', '30', '33', '55'], 0,
                'n(Music) = 30 + 8 = 38.'),

            Q('Logical Venn & Set Reasoning', 'A Venn diagram of three circles A, B and C shows: only A = 12, only B = 15, only C = 18, A and B only = 6, B and C only = 7, A and C only = 5, all three = 4, and 8 people lie outside all three circles. How many people were surveyed in all?', ['75', '67', '71', '83'], 0,
                'Inside the circles = 12 + 15 + 18 + 6 + 7 + 5 + 4 = 67; adding 8 outside gives 75.'),

            Q('Logical Venn & Set Reasoning', 'A Venn diagram of three circles A, B and C shows: only A = 12, only B = 15, only C = 18, A and B only = 6, B and C only = 7, A and C only = 5, all three = 4, and 8 people lie outside. What is n(A)?', ['27', '23', '18', '12'], 0,
                'n(A) = 12 + 6 + 5 + 4 = 27.'),

            Q('Logical Venn & Set Reasoning', 'A Venn diagram of three circles A, B and C shows: only A = 12, only B = 15, only C = 18, A and B only = 6, B and C only = 7, A and C only = 5, all three = 4, and 8 people lie outside. How many belong to exactly two of the sets?', ['18', '22', '14', '12'], 0,
                'Exactly two = 6 + 7 + 5 = 18.'),

            Q('Logical Venn & Set Reasoning', 'A Venn diagram of three circles A, B and C shows: only A = 12, only B = 15, only C = 18, A and B only = 6, B and C only = 7, A and C only = 5, all three = 4, and 8 people lie outside. What is n(B ∪ C)?', ['55', '66', '45', '50'], 0,
                'n(B ∪ C) = 15 + 18 + 6 + 7 + 5 + 4 = 55.'),

            Q('Logical Venn & Set Reasoning', 'A Venn diagram of three circles A, B and C shows: only A = 12, only B = 15, only C = 18, A and B only = 6, B and C only = 7, A and C only = 5, all three = 4, and 8 people lie outside. What is n(A ∩ B)?', ['10', '6', '4', '18'], 0,
                'n(A ∩ B) = (A and B only) + (all three) = 6 + 4 = 10.'),

            Q('Logical Venn & Set Reasoning', 'In a Venn diagram, the Cricket circle contains 40 in all, the Football circle contains 35 in all and the overlap contains 15. How many play Cricket only?', ['25', '20', '15', '40'], 0,
                'Cricket only = 40 − 15 = 25.'),

            Q('Logical Venn & Set Reasoning', 'In a Venn diagram drawn for a group of 70 students, the Cricket circle contains 40 in all, the Football circle contains 35 in all and the overlap contains 15. How many students lie outside both circles?', ['10', '15', '5', '20'], 0,
                'Inside the circles = 40 + 35 − 15 = 60, so outside = 70 − 60 = 10.'),

            /* ---------- E. Maximum / minimum overlap (85–94) ---------- */

            Q('Logical Venn & Set Reasoning', 'In a group of 100 people, 70 like tea and 60 like coffee. What is the maximum possible number of people who like both?', ['60', '70', '30', '100'], 0,
                'Maximum overlap = min(70, 60) = 60, obtained when every coffee-lover also likes tea.'),

            Q('Logical Venn & Set Reasoning', 'In a group of 100 people, 70 like tea and 60 like coffee. What is the minimum possible number of people who like both?', ['30', '0', '60', '40'], 0,
                'Minimum overlap = max(0, 70 + 60 − 100) = 30.'),

            Q('Logical Venn & Set Reasoning', 'In a class of 60 students, 40 passed Mathematics and 35 passed English. What is the least possible number of students who passed both subjects?', ['15', '0', '25', '35'], 0,
                'Minimum = max(0, 40 + 35 − 60) = 15.'),

            Q('Logical Venn & Set Reasoning', 'In a group of 200 people, 120 read newspaper A and 90 read newspaper B. What is the minimum possible number who read both?', ['10', '0', '30', '90'], 0,
                'Minimum = max(0, 120 + 90 − 200) = 10.'),

            Q('Logical Venn & Set Reasoning', 'Among 100 students, 80 like cricket and 65 like football. What is the smallest possible number who like both games?', ['45', '35', '65', '20'], 0,
                'Minimum = max(0, 80 + 65 − 100) = 45.'),

            Q('Logical Venn & Set Reasoning', 'In a group of 100 people, 70 like tea and 60 like coffee. What is the maximum possible number of people who like neither?', ['30', '40', '0', '20'], 0,
                'The union is smallest when the overlap is largest, i.e. union = 70; so neither can be at most 100 − 70 = 30.'),

            Q('Logical Venn & Set Reasoning', 'In a class of 100 students, 80 study Mathematics, 70 study Physics and 60 study Chemistry. What is the minimum possible number who study all three subjects?', ['10', '0', '20', '30'], 0,
                'Minimum = n(A) + n(B) + n(C) − 2 × total = 80 + 70 + 60 − 200 = 10.'),

            Q('Logical Venn & Set Reasoning', 'In a group of 60 people, 45 like apples and 40 like bananas. What is the maximum possible number who like exactly one of the two fruits?', ['35', '25', '45', '15'], 0,
                'Exactly one = 85 − 2 × (both); the overlap is at least 25, so the maximum is 85 − 50 = 35.'),

            Q('Logical Venn & Set Reasoning', 'In a group of 150 people, 90 speak Hindi and 80 speak Tamil. What is the maximum possible number who speak both languages?', ['80', '90', '20', '70'], 0,
                'Maximum overlap = min(90, 80) = 80.'),

            Q('Logical Venn & Set Reasoning', 'In a class of 50 students, 30 play cricket and 25 play hockey. The number of students who play both games must lie between', ['5 and 25', '0 and 25', '5 and 30', '0 and 30'], 0,
                'Minimum = max(0, 30 + 25 − 50) = 5 and maximum = min(30, 25) = 25.'),

            /* ---------- F. Set identities in reasoning (95–100) ---------- */

            Q('Logical Venn & Set Reasoning', 'By De Morgan\'s law, (A ∪ B)′ equals', ['A′ ∩ B′', 'A′ ∪ B′', 'A ∩ B', 'A − B'], 0,
                'A person outside A ∪ B is outside A and outside B, so the complement of a union is the intersection of complements.'),

            Q('Logical Venn & Set Reasoning', 'By De Morgan\'s law, (A ∩ B)′ equals', ['A′ ∪ B′', 'A′ ∩ B′', 'A ∪ B', 'B − A'], 0,
                'Not being in both means missing at least one of them, so the complement of an intersection is the union of complements.'),

            Q('Logical Venn & Set Reasoning', 'The set of people who read newspaper A but not newspaper B is represented by', ['A ∩ B′', 'A ∩ B', 'A′ ∩ B', 'A ∪ B′'], 0,
                'A − B = A ∩ B′, which is exactly the A-only region of the Venn diagram.'),

            Q('Logical Venn & Set Reasoning', 'If the universal set has 100 elements and n(A) = 60, then n(A′) is', ['40', '60', '100', '160'], 0,
                'n(A′) = n(U) − n(A) = 100 − 60 = 40.'),

            Q('Logical Venn & Set Reasoning', 'If n(A) = 40 and n(A ∩ B) = 15, then the number of people who belong to A but not to B is', ['25', '55', '15', '40'], 0,
                'n(A − B) = n(A) − n(A ∩ B) = 40 − 15 = 25.'),

            Q('Logical Venn & Set Reasoning', 'If A ⊆ B, then which pair of statements is correct?', ['A ∪ B = B and A ∩ B = A', 'A ∪ B = A and A ∩ B = B', 'A ∪ B = A and A ∩ B = ∅', 'A ∪ B = ∅ and A ∩ B = B'], 0,
                'When A lies wholly inside B, the union is the bigger set B and the intersection is the smaller set A.')
        ]
    });
})();
