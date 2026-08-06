/* ===========================================================
   NIMCET Prep 2027 — Chapter test: Boolean Algebra & Truth Tables
   100 original pattern-based questions covering every topic
   the official syllabus lists for this unit.
   =========================================================== */
(function () {
    const App = window.NIMCET;
    const Q = (topic, q, a, c, why) => ({ section: 'computer', topic, q, a, c, why });

    App.registerChapterTest({
        section: 'computer',
        unit: 'boolean',
        durationMin: 85,
        blurb: 'Gate behaviour, Boolean identities, De Morgan, simplification, K-maps and combinational logic across 100 questions — a memorised identity list turns every item into a one-line substitution.',
        questions: [

            /* ---------- Basic gates and truth tables ---------- */

            Q('Boolean Algebra & Truth Tables', 'The output of an AND gate is 1 only when:',
                ['All inputs are 1', 'Any input is 1', 'All inputs are 0', 'The inputs differ'], 0,
                'AND requires every input to be high; a single 0 forces the output to 0.'),

            Q('Boolean Algebra & Truth Tables', 'The output of an OR gate is 0 only when:',
                ['All inputs are 0', 'All inputs are 1', 'Any one input is 0', 'The inputs are equal'], 0,
                'OR is 1 if at least one input is 1, so it is 0 only on the all-zero row.'),

            Q('Boolean Algebra & Truth Tables', 'A NOT gate (inverter) with input A produces:',
                ['A′', 'A', '1', '0'], 0,
                'The inverter complements its input: 0 becomes 1 and 1 becomes 0.'),

            Q('Boolean Algebra & Truth Tables', 'The output of a 2-input NAND gate is 0 only when:',
                ['Both inputs are 1', 'Both inputs are 0', 'Exactly one input is 1', 'The inputs are unequal'], 0,
                'NAND = (AB)′, so the output is 0 only on the row where AB = 1.'),

            Q('Boolean Algebra & Truth Tables', 'The output of a 2-input NOR gate is 1 only when:',
                ['Both inputs are 0', 'Both inputs are 1', 'Exactly one input is 1', 'The inputs are unequal'], 0,
                'NOR = (A + B)′, which is 1 only when A + B = 0, i.e. A = B = 0.'),

            Q('Boolean Algebra & Truth Tables', 'A 2-input XOR gate gives output 1 when:',
                ['The two inputs are different', 'The two inputs are the same', 'Both inputs are 1', 'Both inputs are 0'], 0,
                'A ⊕ B = AB′ + A′B, which is 1 exactly on the two unequal rows.'),

            Q('Boolean Algebra & Truth Tables', 'A 2-input XNOR gate gives output 1 when:',
                ['The two inputs are equal', 'The two inputs are different', 'Any input is 1', 'Both inputs are 0 only'], 0,
                'XNOR is the complement of XOR, so it is 1 for the rows 00 and 11.'),

            Q('Boolean Algebra & Truth Tables', 'The truth table of a 3-input logic gate has how many rows?',
                ['8', '6', '9', '3'], 0,
                'Rows = 2<sup>n</sup> = 2<sup>3</sup> = 8 for three input variables.'),

            Q('Boolean Algebra & Truth Tables', 'The expression A ⊕ 0 equals:',
                ['A', 'A′', '0', '1'], 0,
                'XOR with 0 leaves the variable unchanged: 0 ⊕ 0 = 0 and 1 ⊕ 0 = 1.'),

            Q('Boolean Algebra & Truth Tables', 'The expression A ⊕ 1 equals:',
                ['A′', 'A', '1', '0'], 0,
                'XOR with 1 inverts the variable: 0 ⊕ 1 = 1 and 1 ⊕ 1 = 0.'),

            Q('Boolean Algebra & Truth Tables', 'The expression A ⊕ A equals:',
                ['0', '1', 'A', 'A′'], 0,
                'Equal inputs give XOR output 0, both for A = 0 and for A = 1.'),

            Q('Boolean Algebra & Truth Tables', 'A gate whose output is 1 whenever the number of 1s at its inputs is odd is a:',
                ['XOR gate', 'XNOR gate', 'NAND gate', 'NOR gate'], 0,
                'The multi-input XOR is precisely the odd-parity function.'),

            Q('Boolean Algebra & Truth Tables', 'The XNOR gate is also called the:',
                ['Equivalence (coincidence) gate', 'Universal gate', 'Inhibit gate', 'Buffer gate'], 0,
                'XNOR outputs 1 when the inputs coincide, hence the name equivalence gate.'),

            /* ---------- Universal gates ---------- */

            Q('Boolean Algebra & Truth Tables', 'Which of the following pairs are called universal gates?',
                ['NAND and NOR', 'AND and OR', 'XOR and XNOR', 'NOT and AND'], 0,
                'Any Boolean function can be realised using only NAND gates or only NOR gates.'),

            Q('Boolean Algebra & Truth Tables', 'The minimum number of NAND gates required to realise a NOT gate is:',
                ['1', '2', '3', '4'], 0,
                'Tying both inputs together gives (A·A)′ = A′ by the idempotent law.'),

            Q('Boolean Algebra & Truth Tables', 'The minimum number of NAND gates required to realise an AND gate is:',
                ['2', '1', '3', '4'], 0,
                'One NAND gives (AB)′ and a second NAND wired as an inverter restores AB.'),

            Q('Boolean Algebra & Truth Tables', 'The minimum number of NAND gates required to realise an OR gate is:',
                ['3', '2', '4', '5'], 0,
                'Invert A and B (2 NANDs), then NAND them: (A′B′)′ = A + B by De Morgan\'s theorem.'),

            Q('Boolean Algebra & Truth Tables', 'The minimum number of 2-input NAND gates required to implement an XOR gate is:',
                ['4', '3', '5', '6'], 0,
                'The standard NAND realisation of A ⊕ B uses exactly four 2-input NAND gates.'),

            Q('Boolean Algebra & Truth Tables', 'A NOR gate with both its inputs tied together behaves as:',
                ['A NOT gate', 'An OR gate', 'An AND gate', 'A buffer'], 0,
                '(A + A)′ = A′, so the gate becomes an inverter.'),

            Q('Boolean Algebra & Truth Tables', 'The minimum number of NOR gates required to realise an OR gate is:',
                ['2', '1', '3', '4'], 0,
                'One NOR gives (A + B)′ and a second NOR wired as an inverter returns A + B.'),

            /* ---------- Boolean postulates and identities ---------- */

            Q('Boolean Algebra & Truth Tables', 'The identity law states that A + 0 equals:',
                ['A', '0', '1', 'A′'], 0,
                'ORing with 0 leaves the variable unchanged — 0 is the additive identity.'),

            Q('Boolean Algebra & Truth Tables', 'The identity law states that A · 1 equals:',
                ['A', '1', '0', 'A′'], 0,
                'ANDing with 1 leaves the variable unchanged — 1 is the multiplicative identity.'),

            Q('Boolean Algebra & Truth Tables', 'According to the null (dominance) law, A + 1 equals:',
                ['1', 'A', '0', 'A′'], 0,
                'A 1 on any OR input forces the output to 1 regardless of A.'),

            Q('Boolean Algebra & Truth Tables', 'According to the null (dominance) law, A · 0 equals:',
                ['0', 'A', '1', 'A′'], 0,
                'A 0 on any AND input forces the output to 0 regardless of A.'),

            Q('Boolean Algebra & Truth Tables', 'The idempotent law states that A + A equals:',
                ['A', '2A', '1', '0'], 0,
                'Boolean OR of a variable with itself reproduces the variable; there is no arithmetic doubling.'),

            Q('Boolean Algebra & Truth Tables', 'The idempotent law states that A · A equals:',
                ['A', 'A<sup>2</sup>', '1', '0'], 0,
                'Since 0·0 = 0 and 1·1 = 1, the product of a variable with itself is the variable.'),

            Q('Boolean Algebra & Truth Tables', 'The complement law states that A + A′ equals:',
                ['1', '0', 'A', 'A′'], 0,
                'Exactly one of A and A′ is 1 in every row, so their OR is always 1.'),

            Q('Boolean Algebra & Truth Tables', 'The complement law states that A · A′ equals:',
                ['0', '1', 'A', 'A′'], 0,
                'Exactly one of A and A′ is 0 in every row, so their AND is always 0.'),

            Q('Boolean Algebra & Truth Tables', 'The involution law states that (A′)′ equals:',
                ['A', 'A′', '1', '0'], 0,
                'Complementing twice restores the original variable.'),

            Q('Boolean Algebra & Truth Tables', 'By the distributive law, A + BC equals:',
                ['(A + B)(A + C)', 'AB + AC', '(A + B)C', 'A + B + C'], 0,
                'OR distributes over AND in Boolean algebra — a rule with no ordinary arithmetic counterpart.'),

            Q('Boolean Algebra & Truth Tables', 'By the distributive law, A(B + C) equals:',
                ['AB + AC', 'A + BC', '(A + B)(A + C)', 'ABC'], 0,
                'AND distributes over OR exactly as multiplication distributes over addition.'),

            Q('Boolean Algebra & Truth Tables', 'The relation (A + B) + C = A + (B + C) illustrates the:',
                ['Associative law', 'Commutative law', 'Absorption law', 'Consensus theorem'], 0,
                'Regrouping terms without changing their order is the associative property.'),

            /* ---------- Absorption and consensus ---------- */

            Q('Boolean Algebra & Truth Tables', 'The absorption law states that A + AB equals:',
                ['A', 'B', 'AB', 'A + B'], 0,
                'A + AB = A(1 + B) = A·1 = A.'),

            Q('Boolean Algebra & Truth Tables', 'The dual of the absorption law gives A(A + B) equal to:',
                ['A', 'B', 'AB', 'A + B'], 0,
                'A(A + B) = AA + AB = A + AB = A.'),

            Q('Boolean Algebra & Truth Tables', 'The Boolean expression A + A′B simplifies to:',
                ['A + B', 'A', 'B', 'AB'], 0,
                'A + A′B = (A + A′)(A + B) = 1·(A + B) = A + B.'),

            Q('Boolean Algebra & Truth Tables', 'The Boolean expression A(A′ + B) simplifies to:',
                ['AB', 'A', 'B', 'A + B'], 0,
                'A(A′ + B) = AA′ + AB = 0 + AB = AB.'),

            Q('Boolean Algebra & Truth Tables', 'By the consensus theorem, AB + A′C + BC equals:',
                ['AB + A′C', 'AB + BC', 'A′C + BC', 'ABC'], 0,
                'The consensus term BC is redundant: whenever BC = 1, either AB or A′C is already 1.'),

            /* ---------- De Morgan theorems ---------- */

            Q('Boolean Algebra & Truth Tables', 'According to De Morgan\'s theorem, (A·B)′ equals:',
                ['A′ + B′', 'A′B′', 'A + B', 'AB'], 0,
                'Break the bar and change the operator: the complement of a product is the sum of the complements.'),

            Q('Boolean Algebra & Truth Tables', 'According to De Morgan\'s theorem, (A + B)′ equals:',
                ['A′B′', 'A′ + B′', 'AB', 'A + B'], 0,
                'The complement of a sum is the product of the complements.'),

            Q('Boolean Algebra & Truth Tables', 'The expression (A + B + C)′ equals:',
                ['A′B′C′', 'A′ + B′ + C′', 'ABC', 'A′B′ + C′'], 0,
                'The n-variable form of De Morgan\'s theorem turns the OR into an AND of complements.'),

            Q('Boolean Algebra & Truth Tables', 'The expression (ABC)′ equals:',
                ['A′ + B′ + C′', 'A′B′C′', 'A + B + C', 'A′B′ + C′'], 0,
                'The n-variable De Morgan rule turns the AND into an OR of complements.'),

            Q('Boolean Algebra & Truth Tables', 'A NAND gate is equivalent to which bubbled gate?',
                ['An OR gate with both inputs inverted', 'An AND gate with both inputs inverted', 'An OR gate with only the output inverted', 'An XOR gate with inverted inputs'], 0,
                '(AB)′ = A′ + B′, which is a bubbled-input OR gate.'),

            Q('Boolean Algebra & Truth Tables', 'A NOR gate is equivalent to which bubbled gate?',
                ['An AND gate with both inputs inverted', 'An OR gate with both inputs inverted', 'An AND gate with only the output inverted', 'An XNOR gate with inverted inputs'], 0,
                '(A + B)′ = A′B′, which is a bubbled-input AND gate.'),

            Q('Boolean Algebra & Truth Tables', 'The complement of the expression A′ + B is:',
                ['AB′', 'A′B′', 'A + B′', 'A′B'], 0,
                '(A′ + B)′ = (A′)′·B′ = AB′, using De Morgan\'s theorem and involution.'),

            /* ---------- Duality ---------- */

            Q('Boolean Algebra & Truth Tables', 'The dual of the Boolean identity A + 1 = 1 is:',
                ['A · 0 = 0', 'A + 0 = A', 'A · 1 = A', 'A + A′ = 1'], 0,
                'Interchange OR with AND and 1 with 0; the variables are left as they are.'),

            Q('Boolean Algebra & Truth Tables', 'The dual of a Boolean expression is obtained by:',
                ['Interchanging AND with OR and 0 with 1, keeping the variables unchanged', 'Complementing every variable only', 'Complementing the entire expression', 'Interchanging AND with OR and complementing every variable'], 0,
                'Duality changes only operators and constants; also complementing the variables would give the De Morgan complement instead.'),

            Q('Boolean Algebra & Truth Tables', 'The dual of A(B + C) = AB + AC is:',
                ['A + BC = (A + B)(A + C)', 'A + BC = AB + AC', 'A(B + C) = (A + B)(A + C)', 'A′(B + C) = A′B + A′C'], 0,
                'Swapping · with + converts one distributive law into the other.'),

            /* ---------- Simplification of expressions ---------- */

            Q('Boolean Algebra & Truth Tables', 'The expression AB + AB′ simplifies to:',
                ['A', 'B', 'AB', 'A + B'], 0,
                'AB + AB′ = A(B + B′) = A·1 = A.'),

            Q('Boolean Algebra & Truth Tables', 'The expression (A + B)(A + B′) simplifies to:',
                ['A', 'B', 'A + B', 'AB'], 0,
                '(A + B)(A + B′) = A + BB′ = A + 0 = A, using the distributive law.'),

            Q('Boolean Algebra & Truth Tables', 'The expression (A + B)(A′ + B) simplifies to:',
                ['B', 'A', 'AB', 'A + B'], 0,
                '(A + B)(A′ + B) = B + AA′ = B + 0 = B.'),

            Q('Boolean Algebra & Truth Tables', 'The expression AB′ + A′B is equivalent to:',
                ['A ⊕ B', 'A ⊙ B', 'AB', 'A + B'], 0,
                'This is the canonical sum-of-products form of the XOR function.'),

            Q('Boolean Algebra & Truth Tables', 'The expression A + A′B′ simplifies to:',
                ['A + B′', 'A + B', 'AB′', 'B′'], 0,
                'Apply A + A′X = A + X with X = B′, which gives A + B′.'),

            Q('Boolean Algebra & Truth Tables', 'The expression ABC + ABC′ + AB′ simplifies to:',
                ['A', 'AB', 'AB′', 'A + B'], 0,
                'ABC + ABC′ = AB(C + C′) = AB; then AB + AB′ = A(B + B′) = A.'),

            Q('Boolean Algebra & Truth Tables', 'The expression A′B′C + A′BC + AB′C + ABC simplifies to:',
                ['C', 'A', 'B', 'AC'], 0,
                'Factor out C: C(A′B′ + A′B + AB′ + AB) = C·1 = C, since the bracket covers all four AB rows.'),

            Q('Boolean Algebra & Truth Tables', 'The expression XY + X(Y + Z) + Y(Y + Z) simplifies to:',
                ['Y + XZ', 'X + YZ', 'XY + Z', 'Y + Z'], 0,
                'Expanding gives XY + XY + XZ + Y + YZ; Y absorbs both XY and YZ, leaving Y + XZ.'),

            Q('Boolean Algebra & Truth Tables', 'The expression A′ + AB + A′B′ simplifies to:',
                ['A′ + B', 'A + B', 'A′B', 'B′'], 0,
                'A′ + AB = A′ + B, and A′B′ is already contained in A′, so the result is A′ + B.'),

            Q('Boolean Algebra & Truth Tables', 'The expression AB + A′B′ + A′B simplifies to:',
                ['A′ + B', 'A + B′', 'A ⊕ B', 'A′B′'], 0,
                'AB + A′B = B; then B + A′B′ = (B + A′)(B + B′) = A′ + B.'),

            /* ---------- Truth tables and expression derivation ---------- */

            Q('Boolean Algebra & Truth Tables', 'A truth table for a Boolean function of n variables has how many rows?',
                ['2<sup>n</sup>', 'n<sup>2</sup>', '2n', 'n!'], 0,
                'Each of the n variables takes two values, giving 2<sup>n</sup> input combinations.'),

            Q('Boolean Algebra & Truth Tables', 'The truth table of a function of 5 variables contains:',
                ['32 rows', '25 rows', '10 rows', '64 rows'], 0,
                '2<sup>5</sup> = 32 input combinations.'),

            Q('Boolean Algebra & Truth Tables', 'The number of distinct Boolean functions of two variables is:',
                ['16', '4', '8', '64'], 0,
                'A 2-variable truth table has 4 rows, so there are 2<sup>4</sup> = 16 possible output columns.'),

            Q('Boolean Algebra & Truth Tables', 'A function F of A and B is 1 only when A = 0 and B = 1. Then F equals:',
                ['A′B', 'AB′', 'AB', 'A′B′'], 0,
                'The single 1-row contributes the minterm A′B — A complemented, B uncomplemented.'),

            Q('Boolean Algebra & Truth Tables', 'A function F of A and B is 1 for the rows AB = 00 and AB = 11 only. F is:',
                ['A ⊙ B (XNOR)', 'A ⊕ B (XOR)', 'AB', 'A + B'], 0,
                'Output 1 exactly when the inputs are equal is the definition of XNOR.'),

            /* ---------- Minterms, maxterms, SOP and POS ---------- */

            Q('Boolean Algebra & Truth Tables', 'For three variables A, B, C the minterm corresponding to A = 1, B = 0, C = 1 is:',
                ['AB′C', 'A′BC′', 'ABC', 'A′B′C′'], 0,
                'In a minterm a variable appears uncomplemented for a 1 and complemented for a 0.'),

            Q('Boolean Algebra & Truth Tables', 'For three variables A, B, C the maxterm M<sub>3</sub> is:',
                ['A + B′ + C′', 'A′ + B + C', 'A′BC', 'AB′C′'], 0,
                'Index 3 = 011, and in a maxterm a variable is complemented when its bit is 1, giving A + B′ + C′.'),

            Q('Boolean Algebra & Truth Tables', 'The number of possible minterms for a function of n variables is:',
                ['2<sup>n</sup>', 'n<sup>2</sup>', '2n', '2<sup>n</sup> − 1'], 0,
                'There is exactly one minterm for each of the 2<sup>n</sup> rows of the truth table.'),

            Q('Boolean Algebra & Truth Tables', 'The canonical sum-of-products form of a function is a sum of its:',
                ['Minterms', 'Maxterms', 'Prime implicants', 'Don\'t-care terms'], 0,
                'Canonical SOP lists one minterm for every row on which the function is 1.'),

            Q('Boolean Algebra & Truth Tables', 'The function F(A, B) = Σm(1, 3) simplifies to:',
                ['B', 'A', 'A′', 'A + B'], 0,
                'm<sub>1</sub> = A′B and m<sub>3</sub> = AB, so F = A′B + AB = B(A′ + A) = B.'),

            Q('Boolean Algebra & Truth Tables', 'If F(A, B, C) = Σm(0, 2, 5, 7), then in product-of-sums notation F equals:',
                ['ΠM(1, 3, 4, 6)', 'ΠM(0, 2, 5, 7)', 'ΠM(1, 2, 4, 7)', 'ΠM(0, 1, 3, 6)'], 0,
                'The POS form uses exactly those maxterm indices that are missing from the minterm list.'),

            /* ---------- Karnaugh maps ---------- */

            Q('Boolean Algebra & Truth Tables', 'A 4-variable K-map has how many cells?',
                ['16', '8', '4', '32'], 0,
                'One cell per truth-table row: 2<sup>4</sup> = 16.'),

            Q('Boolean Algebra & Truth Tables', 'A 3-variable K-map has how many cells?',
                ['8', '6', '9', '16'], 0,
                'Cells = 2<sup>3</sup> = 8.'),

            Q('Boolean Algebra & Truth Tables', 'In a K-map, two adjacent cells differ in:',
                ['Exactly one variable', 'Exactly two variables', 'All the variables', 'No variable'], 0,
                'Rows and columns are labelled in Gray code so that neighbouring cells change one bit only.'),

            Q('Boolean Algebra & Truth Tables', 'A group of 8 adjacent 1s in a 4-variable K-map yields a product term containing:',
                ['1 literal', '2 literals', '3 literals', '4 literals'], 0,
                'Grouping 2<sup>k</sup> cells removes k variables, so 8 = 2<sup>3</sup> removes 3 of the 4 variables.'),

            Q('Boolean Algebra & Truth Tables', 'Grouping 4 adjacent 1s in a K-map eliminates how many variables?',
                ['2', '1', '3', '4'], 0,
                '4 = 2<sup>2</sup>, so two variables change within the group and are cancelled.'),

            Q('Boolean Algebra & Truth Tables', 'A don\'t-care condition in a K-map may be treated as:',
                ['Either 0 or 1, whichever gives the simpler expression', 'Always 1', 'Always 0', 'A separate third logic level'], 0,
                'Don\'t-cares are input combinations that never occur, so they may be assigned freely.'),

            Q('Boolean Algebra & Truth Tables', 'A prime implicant is a group of 1s in a K-map that:',
                ['Cannot be combined with any other group to form a larger group', 'Contains exactly one cell', 'Covers all the 1s of the map', 'Contains only don\'t-care cells'], 0,
                'A prime implicant is a maximal product term that implies the function.'),

            Q('Boolean Algebra & Truth Tables', 'An essential prime implicant is one that:',
                ['Covers at least one minterm covered by no other prime implicant', 'Covers only don\'t-care cells', 'Is the largest group on the map', 'Contains exactly four cells'], 0,
                'Such a group must appear in every minimal cover, hence the name essential.'),

            /* ---------- Combinational circuits: adders and subtractors ---------- */

            Q('Boolean Algebra & Truth Tables', 'The SUM output of a half adder with inputs A and B is:',
                ['A ⊕ B', 'AB', 'A + B', 'A ⊙ B'], 0,
                'The sum bit is 1 when exactly one input is 1, which is the XOR function.'),

            Q('Boolean Algebra & Truth Tables', 'The CARRY output of a half adder with inputs A and B is:',
                ['AB', 'A ⊕ B', 'A + B', 'A′B'], 0,
                'A carry is generated only when both bits are 1.'),

            Q('Boolean Algebra & Truth Tables', 'The SUM output of a full adder with inputs A, B and carry-in C is:',
                ['A ⊕ B ⊕ C', 'ABC', 'A + B + C', '(A ⊕ B)C'], 0,
                'The sum bit is the odd-parity function of the three input bits.'),

            Q('Boolean Algebra & Truth Tables', 'The CARRY-OUT of a full adder with inputs A, B and carry-in C is:',
                ['AB + BC + CA', 'ABC', 'A ⊕ B ⊕ C', 'A + B + C'], 0,
                'A carry appears whenever at least two of the three input bits are 1 — the majority function.'),

            Q('Boolean Algebra & Truth Tables', 'A full adder can be built from:',
                ['Two half adders and one OR gate', 'Two half adders only', 'One half adder and one AND gate', 'Three half adders'], 0,
                'The carries produced by the two half adders are ORed together to give the final carry-out.'),

            Q('Boolean Algebra & Truth Tables', 'The BORROW output of a half subtractor computing A − B is:',
                ['A′B', 'AB′', 'AB', 'A ⊕ B'], 0,
                'A borrow is needed only when A = 0 and B = 1.'),

            Q('Boolean Algebra & Truth Tables', 'For a full subtractor computing A − B with borrow-in D, the BORROW output is:',
                ['A′B + A′D + BD', 'AB + AD + BD', 'A ⊕ B ⊕ D', 'A′B′D'], 0,
                'A borrow is produced whenever at least two of A′, B and D are 1.'),

            Q('Boolean Algebra & Truth Tables', 'A 4-bit parallel binary adder requires how many full adders?',
                ['4', '3', '8', '5'], 0,
                'One full adder per bit position; the least significant stage simply has its carry-in tied to 0.'),

            /* ---------- MUX, DEMUX, encoders, decoders, comparators, parity ---------- */

            Q('Boolean Algebra & Truth Tables', 'The number of select lines required for an 8-to-1 multiplexer is:',
                ['3', '2', '4', '8'], 0,
                '2<sup>n</sup> = 8 gives n = 3 select lines.'),

            Q('Boolean Algebra & Truth Tables', 'A multiplexer with n select lines can choose from how many data inputs?',
                ['2<sup>n</sup>', 'n<sup>2</sup>', '2n', 'n + 1'], 0,
                'Each select combination routes exactly one input, so 2<sup>n</sup> inputs are addressable.'),

            Q('Boolean Algebra & Truth Tables', 'The number of select lines required for a 1-to-16 demultiplexer is:',
                ['4', '3', '8', '16'], 0,
                '2<sup>n</sup> = 16 gives n = 4 select lines.'),

            Q('Boolean Algebra & Truth Tables', 'A 3-to-8 line decoder has how many output lines?',
                ['8', '3', '6', '16'], 0,
                'A decoder with n inputs activates one of 2<sup>n</sup> = 8 outputs.'),

            Q('Boolean Algebra & Truth Tables', 'An octal-to-binary encoder has:',
                ['8 inputs and 3 outputs', '3 inputs and 8 outputs', '8 inputs and 8 outputs', '4 inputs and 2 outputs'], 0,
                'An encoder is the reverse of a decoder, compressing 2<sup>n</sup> lines into n lines.'),

            Q('Boolean Algebra & Truth Tables', 'In a 1-bit magnitude comparator, the output indicating A > B is:',
                ['AB′', 'A′B', 'A ⊕ B', 'A ⊙ B'], 0,
                'A exceeds B only in the row A = 1, B = 0.'),

            Q('Boolean Algebra & Truth Tables', 'A parity generator or parity checker circuit is normally built using:',
                ['XOR gates', 'AND gates only', 'OR gates only', 'NOT gates only'], 0,
                'A cascade of XOR gates computes the odd or even parity of the data bits.'),

            /* ---------- Sequential logic basics ---------- */

            Q('Boolean Algebra & Truth Tables', 'In an SR flip-flop, the input combination S = 1, R = 1 is:',
                ['Forbidden (invalid)', 'The reset condition', 'The set condition', 'The no-change condition'], 0,
                'Both outputs would go to the same level, leaving the next state indeterminate.'),

            Q('Boolean Algebra & Truth Tables', 'In a JK flip-flop, applying J = 1, K = 1 causes the output to:',
                ['Toggle', 'Set to 1', 'Reset to 0', 'Remain unchanged'], 0,
                'The JK flip-flop replaces the forbidden SR combination with the toggle operation.'),

            Q('Boolean Algebra & Truth Tables', 'For a D flip-flop the next-state equation is:',
                ['Q<sub>n+1</sub> = D', 'Q<sub>n+1</sub> = D′', 'Q<sub>n+1</sub> = D ⊕ Q<sub>n</sub>', 'Q<sub>n+1</sub> = DQ<sub>n</sub>'], 0,
                'The D (data or delay) flip-flop transfers its input to the output at the active clock edge.'),

            Q('Boolean Algebra & Truth Tables', 'A T flip-flop held at T = 1 behaves at each clock pulse as a:',
                ['Toggle (divide-by-2) circuit', 'Latch that holds its state', 'Circuit permanently set to 1', 'Circuit permanently reset to 0'], 0,
                'The output changes state on every clock pulse, halving the input frequency.'),

            Q('Boolean Algebra & Truth Tables', 'A MOD-16 ripple counter requires how many flip-flops?',
                ['4', '3', '8', '16'], 0,
                '2<sup>n</sup> ≥ 16 gives n = 4 flip-flops.'),

            Q('Boolean Algebra & Truth Tables', 'The race-around condition in a level-triggered JK flip-flop is avoided by using:',
                ['A master-slave or edge-triggered configuration', 'A wider clock pulse', 'Only NAND gates', 'A larger supply voltage'], 0,
                'Master-slave or edge triggering allows the output to change only once per clock pulse.'),

            Q('Boolean Algebra & Truth Tables', 'The essential difference between a latch and a flip-flop is that:',
                ['A latch is level-sensitive while a flip-flop is clock-edge triggered', 'A latch stores two bits while a flip-flop stores one', 'A latch has no feedback path', 'A flip-flop cannot store data'], 0,
                'Latches respond throughout the active level of the enable; flip-flops respond only at the clock transition.'),

            /* ---------- Shift registers and circuit analysis ---------- */

            Q('Boolean Algebra & Truth Tables', 'In a 4-bit serial-in serial-out shift register, the number of clock pulses required to enter 4 bits of data is:',
                ['4', '1', '2', '8'], 0,
                'Serial loading shifts in one bit per clock pulse, so 4 bits need 4 clock pulses.'),

            Q('Boolean Algebra & Truth Tables', 'Inputs A and B are applied to a NAND gate; its output together with B is applied to a second NAND gate. The final output is:',
                ['A + B′', 'A′ + B', 'AB', 'A ⊕ B'], 0,
                'First output = (AB)′; second = ((AB)′·B)′ = AB + B′ = A + B′ by the redundancy law.')
        ]
    });
})();
