/* ===========================================================
   NIMCET Prep 2027 — Chapter test: Number Systems & Data Representation
   100 original pattern-based questions covering every topic
   the official syllabus lists for this unit.
   =========================================================== */
(function () {
    const App = window.NIMCET;
    const Q = (topic, q, a, c, why) => ({ section: 'computer', topic, q, a, c, why });

    App.registerChapterTest({
        section: 'computer',
        unit: 'datarep',
        durationMin: 90,
        blurb: 'Base conversions, storage units, character codes and signed-number representations across 100 questions — all mechanical once the conversion method is automatic.',
        questions: [

            /* ---------- Decimal to binary / octal / hexadecimal (1-13) ---------- */

            Q('Number Systems & Data Representation', 'The binary equivalent of decimal 16 is:',
                ['10000', '1000', '1100', '10001'], 0,
                '16 is 2⁴, so a single 1 sits in the fifth position: 1×16 + 0 + 0 + 0 + 0 = 16.'),

            Q('Number Systems & Data Representation', 'The binary equivalent of (45)<sub>10</sub> is:',
                ['101101', '101011', '110101', '100101'], 0,
                '45 = 32 + 8 + 4 + 1, so the bits are 1×32 + 0×16 + 1×8 + 1×4 + 0×2 + 1×1 = 101101.'),

            Q('Number Systems & Data Representation', 'The binary equivalent of (100)<sub>10</sub> is:',
                ['1100100', '1100010', '1010100', '1110100'], 0,
                '100 = 64 + 32 + 4, so the bits for 64, 32 and 4 are set: 1100100.'),

            Q('Number Systems & Data Representation', 'The hexadecimal equivalent of (255)<sub>10</sub> is:',
                ['FF', 'F0', '1FF', 'EF'], 0,
                '255 ÷ 16 = 15 remainder 15, and 15 is written F, so the answer is FF (15×16 + 15 = 255).'),

            Q('Number Systems & Data Representation', 'The octal equivalent of (200)<sub>10</sub> is:',
                ['310', '301', '313', '210'], 0,
                '200 ÷ 8 = 25 r 0, 25 ÷ 8 = 3 r 1, 3 ÷ 8 = 0 r 3, giving 310. Check: 3×64 + 1×8 + 0 = 200.'),

            Q('Number Systems & Data Representation', 'The binary equivalent of (63)<sub>10</sub> is:',
                ['111111', '101111', '111110', '1111111'], 0,
                '63 = 2⁶ − 1, so all six bits are 1: 32 + 16 + 8 + 4 + 2 + 1 = 63.'),

            Q('Number Systems & Data Representation', 'The hexadecimal equivalent of (1000)<sub>10</sub> is:',
                ['3E8', '3D8', '2E8', '3E9'], 0,
                '1000 = 3×256 + 232, and 232 = 14×16 + 8 where 14 is E, so 3E8. Check: 768 + 224 + 8 = 1000.'),

            Q('Number Systems & Data Representation', 'The binary equivalent of (89)<sub>10</sub> is:',
                ['1011001', '1011010', '1010011', '1101001'], 0,
                '89 = 64 + 16 + 8 + 1, so the bits for 64, 16, 8 and 1 are set: 1011001.'),

            Q('Number Systems & Data Representation', 'The octal equivalent of (127)<sub>10</sub> is:',
                ['177', '176', '200', '127'], 0,
                '127 ÷ 8 = 15 r 7 and 15 ÷ 8 = 1 r 7, giving 177. Check: 1×64 + 7×8 + 7 = 127.'),

            Q('Number Systems & Data Representation', 'The hexadecimal equivalent of (4096)<sub>10</sub> is:',
                ['1000', '100', '10000', '400'], 0,
                '4096 = 16³, so it is 1 followed by three zeros in hexadecimal: 1×4096 = 4096.'),

            Q('Number Systems & Data Representation', 'The binary equivalent of (37)<sub>10</sub> is:',
                ['100101', '101001', '100111', '110101'], 0,
                '37 = 32 + 4 + 1 = 1×32 + 0×16 + 0×8 + 1×4 + 0×2 + 1×1 = 100101.'),

            Q('Number Systems & Data Representation', 'The octal equivalent of (350)<sub>10</sub> is:',
                ['536', '526', '546', '636'], 0,
                '350 ÷ 8 = 43 r 6, 43 ÷ 8 = 5 r 3, 5 ÷ 8 = 0 r 5, giving 536. Check: 5×64 + 3×8 + 6 = 350.'),

            Q('Number Systems & Data Representation', 'The hexadecimal equivalent of (250)<sub>10</sub> is:',
                ['FA', 'EA', 'FB', 'AF'], 0,
                '250 ÷ 16 = 15 r 10; 15 is F and 10 is A, so FA. Check: 15×16 + 10 = 240 + 10 = 250.'),

            /* ---------- Binary / octal / hexadecimal to decimal (14-26) ---------- */

            Q('Number Systems & Data Representation', 'The decimal value of (110101)<sub>2</sub> is:',
                ['53', '51', '43', '61'], 0,
                '1×32 + 1×16 + 0×8 + 1×4 + 0×2 + 1×1 = 32 + 16 + 4 + 1 = 53.'),

            Q('Number Systems & Data Representation', 'The decimal value of the hexadecimal number 2F is:',
                ['47', '31', '45', '79'], 0,
                '2×16 + 15×1 = 32 + 15 = 47, since F stands for 15.'),

            Q('Number Systems & Data Representation', 'The decimal value of (745)<sub>8</sub> is:',
                ['485', '475', '493', '745'], 0,
                '7×64 + 4×8 + 5×1 = 448 + 32 + 5 = 485.'),

            Q('Number Systems & Data Representation', 'The decimal value of (10110111)<sub>2</sub> is:',
                ['183', '187', '179', '191'], 0,
                '128 + 0 + 32 + 16 + 0 + 4 + 2 + 1 = 183.'),

            Q('Number Systems & Data Representation', 'The decimal value of the hexadecimal number ABC is:',
                ['2748', '2744', '2758', '2848'], 0,
                '10×256 + 11×16 + 12×1 = 2560 + 176 + 12 = 2748.'),

            Q('Number Systems & Data Representation', 'The decimal value of (17)<sub>8</sub> is:',
                ['15', '17', '13', '23'], 0,
                '1×8 + 7×1 = 8 + 7 = 15.'),

            Q('Number Systems & Data Representation', 'The decimal value of (11110000)<sub>2</sub> is:',
                ['240', '224', '248', '120'], 0,
                '128 + 64 + 32 + 16 = 240; the lower four bits contribute nothing.'),

            Q('Number Systems & Data Representation', 'The decimal value of the hexadecimal number 1A2B is:',
                ['6699', '6698', '6709', '6669'], 0,
                '1×4096 + 10×256 + 2×16 + 11×1 = 4096 + 2560 + 32 + 11 = 6699.'),

            Q('Number Systems & Data Representation', 'The decimal value of (377)<sub>8</sub> is:',
                ['255', '256', '247', '511'], 0,
                '3×64 + 7×8 + 7×1 = 192 + 56 + 7 = 255, the largest 8-bit unsigned value.'),

            Q('Number Systems & Data Representation', 'The decimal value of the hexadecimal number BEEF is:',
                ['48879', '48878', '48889', '47879'], 0,
                '11×4096 + 14×256 + 14×16 + 15×1 = 45056 + 3584 + 224 + 15 = 48879.'),

            Q('Number Systems & Data Representation', 'The decimal value of (1010101)<sub>2</sub> is:',
                ['85', '84', '86', '170'], 0,
                '64 + 0 + 16 + 0 + 4 + 0 + 1 = 85.'),

            Q('Number Systems & Data Representation', 'The decimal value of (1234)<sub>8</sub> is:',
                ['668', '664', '678', '1234'], 0,
                '1×512 + 2×64 + 3×8 + 4×1 = 512 + 128 + 24 + 4 = 668.'),

            Q('Number Systems & Data Representation', 'The decimal value of the hexadecimal number 7D is:',
                ['125', '123', '115', '141'], 0,
                '7×16 + 13×1 = 112 + 13 = 125, since D stands for 13.'),

            /* ---------- Binary, octal and hexadecimal interconversion (27-36) ---------- */

            Q('Number Systems & Data Representation', 'The octal equivalent of (110110101)<sub>2</sub> is:',
                ['665', '655', '566', '675'], 0,
                'Group the bits in threes from the right: 110 110 101 → 6 6 5. Check: 6×64 + 6×8 + 5 = 437, the value of the binary number.'),

            Q('Number Systems & Data Representation', 'The hexadecimal equivalent of (11011110)<sub>2</sub> is:',
                ['DE', 'ED', 'CE', 'DF'], 0,
                'Group the bits in fours from the right: 1101 1110 → D E. Check: 13×16 + 14 = 222, the value of the binary number.'),

            Q('Number Systems & Data Representation', 'The binary equivalent of the hexadecimal number 3A is:',
                ['111010', '110010', '101110', '111011'], 0,
                '3 → 0011 and A → 1010, giving 00111010, i.e. 111010. Check: 32 + 16 + 8 + 2 = 58 = 3×16 + 10.'),

            Q('Number Systems & Data Representation', 'The binary equivalent of (57)<sub>8</sub> is:',
                ['101111', '100111', '101101', '111101'], 0,
                'Each octal digit expands to three bits: 5 → 101, 7 → 111. Check: 32 + 8 + 4 + 2 + 1 = 47 = 5×8 + 7.'),

            Q('Number Systems & Data Representation', 'The hexadecimal equivalent of (726)<sub>8</sub> is:',
                ['1D6', '1C6', '1D8', '2D6'], 0,
                '(726)<sub>8</sub> = 7×64 + 2×8 + 6 = 470, and 470 = 1×256 + 13×16 + 6, so the hexadecimal form is 1D6.'),

            Q('Number Systems & Data Representation', 'The octal equivalent of the hexadecimal number 2F5 is:',
                ['1365', '1355', '1465', '2365'], 0,
                '2F5 → 0010 1111 0101; regrouped in threes it is 001 011 110 101 → 1365. Check: 512 + 192 + 48 + 5 = 757 = 2×256 + 15×16 + 5.'),

            Q('Number Systems & Data Representation', 'The hexadecimal equivalent of (111111111)<sub>2</sub> is:',
                ['1FF', 'FFF', '3FF', '1EF'], 0,
                'Pad to twelve bits: 0001 1111 1111 → 1 F F. Check: 256 + 240 + 15 = 511 = 2⁹ − 1.'),

            Q('Number Systems & Data Representation', 'The hexadecimal equivalent of (17)<sub>8</sub> is:',
                ['F', '11', '17', '1F'], 0,
                '(17)<sub>8</sub> = 1×8 + 7 = 15 in decimal, and 15 is written F in hexadecimal.'),

            Q('Number Systems & Data Representation', 'The octal equivalent of the hexadecimal number C4 is:',
                ['304', '314', '404', '604'], 0,
                'C4 → 1100 0100; regrouped in threes it is 011 000 100 → 304. Check: 3×64 + 0 + 4 = 196 = 12×16 + 4.'),

            Q('Number Systems & Data Representation', 'The hexadecimal equivalent of (101011011110)<sub>2</sub> is:',
                ['ADE', 'AED', 'BDE', 'ADF'], 0,
                'Group the bits in fours from the right: 1010 1101 1110 → A D E.'),

            /* ---------- Fractional conversions (37-42) ---------- */

            Q('Number Systems & Data Representation', 'The decimal value of (0.101)<sub>2</sub> is:',
                ['0.625', '0.75', '0.5', '0.325'], 0,
                '1×2⁻¹ + 0×2⁻² + 1×2⁻³ = 0.5 + 0 + 0.125 = 0.625.'),

            Q('Number Systems & Data Representation', 'The decimal value of (0.11)<sub>2</sub> is:',
                ['0.75', '0.11', '0.375', '0.6'], 0,
                '1×2⁻¹ + 1×2⁻² = 0.5 + 0.25 = 0.75.'),

            Q('Number Systems & Data Representation', 'The binary equivalent of (0.375)<sub>10</sub> is:',
                ['0.011', '0.101', '0.110', '0.0011'], 0,
                'Multiply repeatedly by 2: 0.375→0.75 (0), 0.75→1.5 (1), 0.5→1.0 (1), giving 0.011 = 0.25 + 0.125 = 0.375.'),

            Q('Number Systems & Data Representation', 'The decimal value of (1101.101)<sub>2</sub> is:',
                ['13.625', '13.5', '11.625', '13.125'], 0,
                'Integer part 8 + 4 + 0 + 1 = 13; fractional part 0.5 + 0 + 0.125 = 0.625, so the value is 13.625.'),

            Q('Number Systems & Data Representation', 'The binary equivalent of (0.6875)<sub>10</sub> is:',
                ['0.1011', '0.1101', '0.1001', '0.0111'], 0,
                '0.6875→1.375 (1), 0.375→0.75 (0), 0.75→1.5 (1), 0.5→1.0 (1), so 0.1011 = 0.5 + 0.125 + 0.0625 = 0.6875.'),

            Q('Number Systems & Data Representation', 'The decimal value of (10.01)<sub>2</sub> is:',
                ['2.25', '2.5', '2.125', '4.25'], 0,
                '1×2 + 0×1 + 0×2⁻¹ + 1×2⁻² = 2 + 0.25 = 2.25.'),

            /* ---------- Base, radix and place value (43-48) ---------- */

            Q('Number Systems & Data Representation', 'The radix of the hexadecimal number system is:',
                ['16', '8', '2', '10'], 0,
                'Radix (base) is the count of distinct digits; hexadecimal uses 0–9 and A–F, that is 16 symbols.'),

            Q('Number Systems & Data Representation', 'In the octal number (4567)<sub>8</sub>, the place value of the digit 5 is:',
                ['320', '5', '256', '40'], 0,
                'The digit 5 occupies the 8² position, so its place value is 5 × 64 = 320.'),

            Q('Number Systems & Data Representation', 'The largest digit that can appear in an octal number is:',
                ['7', '8', '6', '9'], 0,
                'A base-r system uses the digits 0 to r − 1, so octal digits run from 0 to 7.'),

            Q('Number Systems & Data Representation', 'Which of the following is NOT a valid binary number?',
                ['1021', '1010', '1111', '1000'], 0,
                'Binary allows only the digits 0 and 1, and 1021 contains a 2.'),

            Q('Number Systems & Data Representation', 'A number system with base r uses how many distinct symbols?',
                ['r', 'r − 1', 'r + 1', '2r'], 0,
                'Base r means exactly r digits, namely 0, 1, 2, …, r − 1.'),

            Q('Number Systems & Data Representation', 'In a positional number system, the value contributed by a digit depends on:',
                ['both the digit and its position in the number', 'only the digit itself', 'only the base of the system', 'only the total number of digits'], 0,
                'The contribution is digit × base<sup>position</sup>, so digit and place both matter.'),

            /* ---------- Bit ranges and representable values (49-55) ---------- */

            Q('Number Systems & Data Representation', 'The number of distinct values that can be represented using n bits is:',
                ['2<sup>n</sup>', 'n<sup>2</sup>', '2n', '2<sup>n</sup> − 1'], 0,
                'Each bit has 2 choices and the n bits are independent, so there are 2×2×…×2 = 2<sup>n</sup> patterns.'),

            Q('Number Systems & Data Representation', 'The largest unsigned number that can be stored in 8 bits is:',
                ['255', '256', '128', '127'], 0,
                '8 bits give 2⁸ = 256 patterns numbered 0 to 255, so the maximum is 2⁸ − 1 = 255.'),

            Q('Number Systems & Data Representation', 'How many bits are required to represent the decimal number 1000 in unsigned binary?',
                ['10', '9', '11', '8'], 0,
                '2⁹ = 512 is too small while 2¹⁰ = 1024 > 1000, so 10 bits are needed.'),

            Q('Number Systems & Data Representation', 'How many bits are required to represent 64 distinct values?',
                ['6', '7', '64', '8'], 0,
                '2⁶ = 64, so 6 bits give exactly 64 different patterns.'),

            Q('Number Systems & Data Representation', 'The largest unsigned number that can be stored in a 16-bit register is:',
                ['65535', '65536', '32767', '32768'], 0,
                '2¹⁶ = 65536 patterns run from 0 to 65535, so the maximum is 65535.'),

            Q('Number Systems & Data Representation', 'The minimum number of bits required to code the 26 capital letters of English is:',
                ['5', '4', '6', '26'], 0,
                '2⁴ = 16 < 26 while 2⁵ = 32 ≥ 26, so 5 bits are enough.'),

            Q('Number Systems & Data Representation', 'A 12-bit register can hold how many distinct bit patterns?',
                ['4096', '2048', '1024', '144'], 0,
                '2¹² = 4096 distinct patterns.'),

            /* ---------- Storage units and powers of 2 (56-66) ---------- */

            Q('Number Systems & Data Representation', 'One nibble consists of how many bits?',
                ['4', '8', '2', '16'], 0,
                'A nibble is half a byte, that is 4 bits, exactly one hexadecimal digit.'),

            Q('Number Systems & Data Representation', 'One byte consists of how many bits?',
                ['8', '4', '16', '10'], 0,
                'A byte is the standard 8-bit storage unit and holds 2⁸ = 256 patterns.'),

            Q('Number Systems & Data Representation', 'One kilobyte (KB) equals:',
                ['1024 bytes', '1000 bytes', '1024 bits', '512 bytes'], 0,
                'Storage units use powers of 2, so 1 KB = 2¹⁰ bytes = 1024 bytes.'),

            Q('Number Systems & Data Representation', 'One megabyte (MB) equals:',
                ['1024 KB', '1000 KB', '1024 bytes', '1024 GB'], 0,
                '1 MB = 2²⁰ bytes = 2¹⁰ KB = 1024 KB.'),

            Q('Number Systems & Data Representation', 'One gigabyte (GB) equals how many bytes?',
                ['2<sup>30</sup>', '2<sup>20</sup>', '2<sup>10</sup>', '2<sup>40</sup>'], 0,
                '1 GB = 1024 MB = 1024 × 1024 × 1024 bytes = 2³⁰ = 1073741824 bytes.'),

            Q('Number Systems & Data Representation', 'One terabyte (TB) equals:',
                ['1024 GB', '1024 MB', '1024 KB', '1000 GB'], 0,
                'Each step up the ladder multiplies by 1024: KB → MB → GB → TB, so 1 TB = 1024 GB = 2⁴⁰ bytes.'),

            Q('Number Systems & Data Representation', 'The number of bits in 1 KB is:',
                ['8192', '1024', '8000', '4096'], 0,
                '1 KB = 1024 bytes and each byte is 8 bits, so 1024 × 8 = 8192 bits.'),

            Q('Number Systems & Data Representation', 'The value of 2<sup>10</sup> is:',
                ['1024', '1000', '512', '2048'], 0,
                '2¹⁰ = 1024, the basis of the kilo- prefix used for storage.'),

            Q('Number Systems & Data Representation', 'The number of bytes in 4 MB is:',
                ['4194304', '4096000', '4096', '1048576'], 0,
                '1 MB = 1048576 bytes, so 4 MB = 4 × 1048576 = 4194304 bytes, i.e. 2²².'),

            Q('Number Systems & Data Representation', 'The value of 2<sup>16</sup> is:',
                ['65536', '32768', '16384', '6553'], 0,
                '2¹⁶ = 2¹⁰ × 2⁶ = 1024 × 64 = 65536.'),

            Q('Number Systems & Data Representation', 'Which of the following represents the largest amount of storage?',
                ['1 TB', '1 GB', '1 MB', '1 KB'], 0,
                'The ordering is KB < MB < GB < TB, each unit being 1024 times the previous one.'),

            /* ---------- Signed numbers and complements (67-77) ---------- */

            Q('Number Systems & Data Representation', "The 2's complement of the 8-bit number 00001010 is:",
                ['11110110', '11110101', '11110111', '00001011'], 0,
                "Invert every bit to get 11110101, which is the 1's complement, then add 1 to obtain 11110110."),

            Q('Number Systems & Data Representation', "The 1's complement of the binary number 10110 is:",
                ['01001', '01010', '11001', '10111'], 0,
                "The 1's complement simply inverts each bit, so 10110 becomes 01001."),

            Q('Number Systems & Data Representation', "The range of an n-bit signed number in 2's complement is:",
                ['−2<sup>n−1</sup> to 2<sup>n−1</sup> − 1', '−2<sup>n−1</sup> + 1 to 2<sup>n−1</sup> − 1', '−2<sup>n</sup> to 2<sup>n</sup> − 1', '0 to 2<sup>n</sup> − 1'], 0,
                "2's complement has one extra negative value because zero has only one code, so the range is −2ⁿ⁻¹ to +2ⁿ⁻¹ − 1."),

            Q('Number Systems & Data Representation', "The range of an 8-bit number in 2's complement form is:",
                ['−128 to +127', '−127 to +127', '−128 to +128', '0 to 255'], 0,
                'With n = 8 the range is −2⁷ to 2⁷ − 1, that is −128 to +127.'),

            Q('Number Systems & Data Representation', "The range of an 8-bit number in 1's complement form is:",
                ['−127 to +127', '−128 to +127', '−128 to +128', '0 to 255'], 0,
                "1's complement spends one pattern on negative zero, so the range is −(2⁷ − 1) to +(2⁷ − 1)."),

            Q('Number Systems & Data Representation', 'The number of distinct values representable in 8-bit sign-magnitude form is:',
                ['255', '256', '254', '128'], 0,
                'Sign-magnitude has two codes for zero (+0 and −0), so of the 256 patterns only 255 distinct values remain.'),

            Q('Number Systems & Data Representation', "The 8-bit 2's complement representation of decimal −5 is:",
                ['11111011', '11111010', '10000101', '11111100'], 0,
                '+5 is 00000101; inverting gives 11111010 and adding 1 gives 11111011.'),

            Q('Number Systems & Data Representation', "In 8-bit 2's complement form, the pattern 11111111 represents the decimal value:",
                ['−1', '255', '−127', '−128'], 0,
                'Adding 1 to 11111111 gives 00000000 once the carry is discarded, so the pattern must be −1.'),

            Q('Number Systems & Data Representation', "How many representations of zero exist in 2's complement form?",
                ['One', 'Two', 'None', 'Three'], 0,
                "Only 00000000 represents zero, since complementing it returns the same pattern; 1's complement and sign-magnitude each have two zeros."),

            Q('Number Systems & Data Representation', "In 8-bit 2's complement form, the pattern 10000000 represents:",
                ['−128', '−0', '+128', '−127'], 0,
                'It is the most negative value, −2⁷ = −128, and it has no positive counterpart in 8 bits.'),

            Q('Number Systems & Data Representation', 'The 8-bit sign-magnitude representation of decimal −20 is:',
                ['10010100', '11101100', '11101011', '00010100'], 0,
                '20 = 0010100 in seven bits (16 + 4), and prefixing the sign bit 1 gives 10010100.'),

            /* ---------- Character encoding (78-84) ---------- */

            Q('Number Systems & Data Representation', 'Standard ASCII uses how many bits per character?',
                ['7', '8', '16', '6'], 0,
                'Standard ASCII is a 7-bit code; the eighth bit of a byte was originally used for parity.'),

            Q('Number Systems & Data Representation', 'The number of characters that can be represented in standard ASCII is:',
                ['128', '256', '64', '512'], 0,
                'A 7-bit code gives 2⁷ = 128 distinct codes, numbered 0 to 127.'),

            Q('Number Systems & Data Representation', 'Extended ASCII can represent how many characters?',
                ['256', '128', '512', '1024'], 0,
                'Extended ASCII uses all 8 bits of a byte, so 2⁸ = 256 characters.'),

            Q('Number Systems & Data Representation', "The ASCII code of the character 'A' in decimal is:",
                ['65', '97', '64', '66'], 0,
                "Capital letters begin at 65 for 'A' and run to 90 for 'Z'."),

            Q('Number Systems & Data Representation', "The ASCII code of the character 'a' in decimal is:",
                ['97', '65', '96', '98'], 0,
                'Small letters begin at 97, exactly 32 more than the corresponding capital letters.'),

            Q('Number Systems & Data Representation', 'In UTF-8 encoding, a single character occupies:',
                ['1 to 4 bytes depending on the character', 'exactly 1 byte always', 'exactly 2 bytes always', 'exactly 4 bytes always'], 0,
                'UTF-8 is a variable-length encoding of Unicode: ASCII characters take 1 byte while other code points take 2, 3 or 4 bytes.'),

            Q('Number Systems & Data Representation', 'EBCDIC is best described as:',
                ['an 8-bit character code used mainly on IBM mainframes', 'a 7-bit code identical to ASCII', 'a 16-bit code used by Unicode', 'a 4-bit code used only for decimal digits'], 0,
                'EBCDIC (Extended Binary Coded Decimal Interchange Code) is an 8-bit code, so it can encode 256 characters.'),

            /* ---------- BCD (85-89) ---------- */

            Q('Number Systems & Data Representation', 'The BCD representation of decimal 45 is:',
                ['0100 0101', '0101 0100', '0010 1101', '0100 0110'], 0,
                'Each decimal digit is coded separately in 4 bits: 4 → 0100 and 5 → 0101. The pattern 0010 1101 is the pure binary of 45.'),

            Q('Number Systems & Data Representation', 'In BCD, each decimal digit is represented using how many bits?',
                ['4', '8', '3', '6'], 0,
                'Four bits are needed because the digits 0 to 9 require 2⁴ = 16 ≥ 10 patterns.'),

            Q('Number Systems & Data Representation', 'Which of the following is an INVALID BCD code?',
                ['1010', '1001', '0111', '0000'], 0,
                'Valid BCD codes run from 0000 to 1001 only; 1010 is decimal 10, which is not a single digit.'),

            Q('Number Systems & Data Representation', 'In packed BCD, one byte stores how many decimal digits?',
                ['2', '1', '4', '8'], 0,
                'Packed BCD places one digit in each nibble, so a byte holds 2 digits, whereas unpacked BCD stores only 1 digit per byte.'),

            Q('Number Systems & Data Representation', 'The decimal number represented by the BCD code 0111 1000 is:',
                ['78', '87', '120', '76'], 0,
                '0111 = 7 and 1000 = 8, so the digits are 7 and 8, giving 78. Read as pure binary the same pattern would be 120.'),

            /* ---------- Gray code and excess-3 (90-92) ---------- */

            Q('Number Systems & Data Representation', 'The Gray code equivalent of the binary number 1010 is:',
                ['1111', '1011', '1101', '0101'], 0,
                'Keep the MSB and XOR each adjacent pair: 1, 1⊕0 = 1, 0⊕1 = 1, 1⊕0 = 1, giving 1111.'),

            Q('Number Systems & Data Representation', 'The excess-3 code for decimal 5 is:',
                ['1000', '0101', '0111', '1001'], 0,
                'Excess-3 adds 3 to the digit and then codes it in 4 bits: 5 + 3 = 8 = 1000.'),

            Q('Number Systems & Data Representation', 'The distinguishing property of Gray code is that:',
                ['successive values differ in exactly one bit', 'it is a weighted code', 'it uses 8 bits per digit', 'it is identical to BCD'], 0,
                'Gray code is a unit-distance code, which minimises errors in mechanical position encoders.'),

            /* ---------- Parity and error detection (93-95) ---------- */

            Q('Number Systems & Data Representation', 'The 8-bit codeword formed by appending an odd-parity bit to the data 1010101 is:',
                ['10101011', '10101010', '11010101', '01010101'], 0,
                'The data contains four 1s, an even count, so odd parity requires the appended bit to be 1.'),

            Q('Number Systems & Data Representation', 'A single parity bit can:',
                ['detect single-bit errors but cannot correct them', 'detect and correct single-bit errors', 'detect every double-bit error', 'correct any number of errors'], 0,
                'Parity only reveals that the count of 1s has changed; it does not identify which bit flipped, and an even number of errors goes unnoticed.'),

            Q('Number Systems & Data Representation', 'Assuming even parity, which of the following received words contains an error?',
                ['1011101', '1010101', '1111000', '1100110'], 0,
                'The word 1011101 has five 1s, an odd count, which violates even parity; each of the other three words contains four 1s.'),

            /* ---------- Floating point representation (96-98) ---------- */

            Q('Number Systems & Data Representation', 'In floating point representation, the fractional part of the number is called the:',
                ['mantissa', 'exponent', 'radix', 'sign bit'], 0,
                'A floating point number is stored as mantissa × base<sup>exponent</sup>, and the mantissa (significand) carries the precision.'),

            Q('Number Systems & Data Representation', 'In the IEEE 754 single-precision format, the 32 bits are divided as:',
                ['1 sign bit, 8 exponent bits, 23 mantissa bits', '1 sign bit, 7 exponent bits, 24 mantissa bits', '1 sign bit, 11 exponent bits, 20 mantissa bits', '1 sign bit, 10 exponent bits, 21 mantissa bits'], 0,
                '1 + 8 + 23 = 32 bits, and the exponent is stored with a bias of 127.'),

            Q('Number Systems & Data Representation', 'The total number of bits used by the IEEE 754 double-precision format is:',
                ['64', '32', '128', '80'], 0,
                'Double precision uses 64 bits: 1 sign bit, 11 exponent bits and 52 mantissa bits.'),

            /* ---------- Overflow and word size (99-100) ---------- */

            Q('Number Systems & Data Representation', "Overflow occurs in 8-bit 2's complement addition when:",
                ['the true result lies outside the range −128 to +127', 'a carry is generated out of the most significant bit', 'the result is zero', 'both operands are negative'], 0,
                'Overflow means the correct answer cannot be held in the available bits; a carry out of the MSB by itself is simply discarded.'),

            Q('Number Systems & Data Representation', 'The word size of a computer refers to:',
                ['the number of bits the CPU processes as a single unit', 'the number of characters allowed in a filename', 'the number of bytes in a kilobyte', 'the number of registers in the CPU'], 0,
                'Word size (16-bit, 32-bit, 64-bit and so on) fixes the register width and therefore the range of integers handled in one operation.')
        ]
    });
})();
