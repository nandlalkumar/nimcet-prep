/* ===========================================================
   NIMCET Prep 2027 — Chapter test: Analogy & Classification
   100 original pattern-based questions covering every topic
   the official syllabus lists for this unit.
   =========================================================== */
(function () {
    const App = window.NIMCET;
    const Q = (topic, q, a, c, why) => ({ section: 'reasoning', topic, q, a, c, why });

    App.registerChapterTest({
        section: 'reasoning',
        unit: 'analogy',
        durationMin: 90,
        blurb: 'Word, number, letter and symbolic relationships plus odd-one-out across 100 questions — quick wins under time pressure once you name the relationship before reading the options.',
        questions: [

            /* ---------- WORD ANALOGY (27) ---------- */

            Q('Analogy & Classification', 'Sculptor : Statue :: Poet : ?', ['Poem', 'Pen', 'Words', 'Stage'], 0,
                'Creator to creation. A sculptor makes a statue, a poet makes a poem. Pen and words are only materials; a stage is a venue.'),

            Q('Analogy & Classification', 'Author : Novel :: Composer : ?', ['Symphony', 'Orchestra', 'Violin', 'Concert hall'], 0,
                'Creator to creation. A composer creates a symphony. An orchestra performs it, a violin is an instrument, a concert hall is a venue.'),

            Q('Analogy & Classification', 'Carpenter : Saw :: Tailor : ?', ['Scissors', 'Shirt', 'Cloth', 'Shop'], 0,
                'Worker to tool. A saw is the carpenter\'s cutting tool; scissors are the tailor\'s. A shirt is the product, cloth the raw material, a shop the workplace.'),

            Q('Analogy & Classification', 'Petal : Flower :: Page : ?', ['Book', 'Library', 'Author', 'Ink'], 0,
                'Part to whole. A petal is a part of a flower; a page is a part of a book. A library is a collection of books, not a whole containing one page.'),

            Q('Analogy & Classification', 'Nib : Pen :: Blade : ?', ['Knife', 'Cutting', 'Steel', 'Sharpener'], 0,
                'Part to whole. The nib is the working part of a pen; the blade is the working part of a knife. Steel is the material, cutting is the function.'),

            Q('Analogy & Classification', 'Spark : Fire :: Germ : ?', ['Disease', 'Medicine', 'Doctor', 'Hygiene'], 0,
                'Cause to effect. A spark causes fire; a germ causes disease. Medicine and hygiene oppose disease; a doctor treats it.'),

            Q('Analogy & Classification', 'Rain : Flood :: Drought : ?', ['Famine', 'Monsoon', 'Irrigation', 'Reservoir'], 0,
                'Cause to effect. Excess rain causes flood; prolonged drought causes famine. The other options are remedies or opposite conditions.'),

            Q('Analogy & Classification', 'Pen : Write :: Broom : ?', ['Sweep', 'Floor', 'Handle', 'Dust'], 0,
                'Object to its function. A pen is used to write, a broom is used to sweep. Floor and dust are objects acted upon; handle is a part.'),

            Q('Analogy & Classification', 'Scissors : Cut :: Needle : ?', ['Stitch', 'Thread', 'Cloth', 'Sharp'], 0,
                'Object to its function. Scissors cut, a needle stitches. Thread and cloth are materials; sharp is a property.'),

            Q('Analogy & Classification', 'Obstinate : Stubborn :: Candid : ?', ['Frank', 'Secretive', 'Rude', 'Nervous'], 0,
                'Synonym relationship. Obstinate means stubborn; candid means frank. Secretive is the opposite of candid.'),

            Q('Analogy & Classification', 'Transparent : Opaque :: Barren : ?', ['Fertile', 'Dry', 'Empty', 'Rocky'], 0,
                'Antonym relationship. Transparent is the opposite of opaque; barren is the opposite of fertile. Dry, empty and rocky are near-synonyms of barren.'),

            Q('Analogy & Classification', 'Ascend : Descend :: Expand : ?', ['Contract', 'Enlarge', 'Extend', 'Inflate'], 0,
                'Antonym relationship. Ascend is the opposite of descend; expand is the opposite of contract. The other three are synonyms of expand.'),

            Q('Analogy & Classification', 'Warm : Hot :: Cool : ?', ['Cold', 'Breeze', 'Winter', 'Damp'], 0,
                'Degree of intensity. Hot is a stronger form of warm; cold is a stronger form of cool. Breeze, winter and damp are not intensity forms of cool.'),

            Q('Analogy & Classification', 'Drizzle : Downpour :: Breeze : ?', ['Gale', 'Air', 'Fan', 'Cloud'], 0,
                'Degree of intensity. A downpour is an intense drizzle; a gale is an intense breeze. Air, fan and cloud are unrelated in intensity.'),

            Q('Analogy & Classification', 'Cow : Calf :: Goat : ?', ['Kid', 'Lamb', 'Foal', 'Cub'], 0,
                'Animal to its young. A young cow is a calf; a young goat is a kid. A lamb is a young sheep, a foal a young horse, a cub a young lion or bear.'),

            Q('Analogy & Classification', 'Bee : Hive :: Horse : ?', ['Stable', 'Den', 'Kennel', 'Burrow'], 0,
                'Animal to its dwelling. Bees live in a hive; horses are kept in a stable. A den belongs to a lion, a kennel to a dog, a burrow to a rabbit.'),

            Q('Analogy & Classification', 'Rabbit : Burrow :: Lion : ?', ['Den', 'Stable', 'Hive', 'Nest'], 0,
                'Animal to its dwelling. A rabbit lives in a burrow; a lion lives in a den. A stable is for horses, a hive for bees, a nest for birds.'),

            Q('Analogy & Classification', 'Oil : Seed :: Sugar : ?', ['Sugarcane', 'Sweet', 'Syrup', 'Jaggery'], 0,
                'Product to its source. Oil is extracted from seeds; sugar is extracted from sugarcane. Jaggery and syrup are also products, not sources; sweet is a taste.'),

            Q('Analogy & Classification', 'Paper : Wood :: Rubber : ?', ['Latex', 'Tyre', 'Eraser', 'Plastic'], 0,
                'Product to its source. Paper is made from wood pulp; rubber is made from latex. Tyre and eraser are made from rubber, so they are products, not sources.'),

            Q('Analogy & Classification', 'Teacher : School :: Judge : ?', ['Court', 'Law', 'Justice', 'Jail'], 0,
                'Profession to workplace. A teacher works in a school; a judge works in a court. Law and justice are abstract concepts; a jail is where convicts are sent.'),

            Q('Analogy & Classification', 'Chef : Kitchen :: Pilot : ?', ['Cockpit', 'Airport', 'Aeroplane fuel', 'Passenger'], 0,
                'Profession to immediate workplace. A chef works in the kitchen; a pilot works in the cockpit. An airport is a larger facility, not the pilot\'s working station.'),

            Q('Analogy & Classification', 'Thermometer : Temperature :: Barometer : ?', ['Atmospheric pressure', 'Humidity', 'Rainfall', 'Wind speed'], 0,
                'Instrument to the quantity measured. A barometer measures atmospheric pressure. Humidity needs a hygrometer, rainfall a rain gauge, wind speed an anemometer.'),

            Q('Analogy & Classification', 'Seismograph : Earthquake :: Odometer : ?', ['Distance travelled', 'Speed', 'Time', 'Fuel level'], 0,
                'Instrument to what it records. An odometer records distance travelled; speed is shown by a speedometer, time by a clock, fuel by a fuel gauge.'),

            Q('Analogy & Classification', 'Ampere : Current :: Ohm : ?', ['Resistance', 'Voltage', 'Power', 'Charge'], 0,
                'Unit to the quantity it measures. Ohm is the unit of resistance. Voltage is measured in volts, power in watts, charge in coulombs.'),

            Q('Analogy & Classification', 'Watt : Power :: Joule : ?', ['Energy', 'Force', 'Pressure', 'Frequency'], 0,
                'Unit to the quantity it measures. Joule is the unit of energy. Force is in newtons, pressure in pascals, frequency in hertz.'),

            Q('Analogy & Classification', 'Wallet : Money :: Scabbard : ?', ['Sword', 'Arrow', 'Bullet', 'Shield'], 0,
                'Container to its contents. A wallet holds money; a scabbard holds a sword. Arrows go in a quiver, bullets in a magazine; a shield is carried, not sheathed.'),

            Q('Analogy & Classification', 'Granary : Grain :: Reservoir : ?', ['Water', 'Sand', 'Fish', 'Dam'], 0,
                'Container to its contents. A granary stores grain; a reservoir stores water. A dam is the structure that creates a reservoir, not its contents.'),

            /* ---------- COMPUTING-FLAVOURED ANALOGY (11) ---------- */

            Q('Analogy & Classification', 'RAM : Volatile :: ROM : ?', ['Non-volatile', 'Temporary', 'Sequential', 'Removable'], 0,
                'Device to its defining property. RAM loses data on power-off (volatile); ROM retains data (non-volatile). Temporary is a synonym of volatile, so it cannot describe ROM.'),

            Q('Analogy & Classification', 'Compiler : High-level language :: Assembler : ?', ['Assembly language', 'Machine language', 'Natural language', 'Binary code'], 0,
                'Translator to the language it takes as input. A compiler accepts a high-level language; an assembler accepts assembly language. Machine language and binary code are the outputs, not the inputs.'),

            Q('Analogy & Classification', 'CPU : Computer :: Engine : ?', ['Car', 'Petrol', 'Driver', 'Highway'], 0,
                'Central working unit to the machine it drives. The CPU is the core of a computer; the engine is the core of a car. Petrol is fuel, a driver is an operator, a highway is a road.'),

            Q('Analogy & Classification', 'Keyboard : Input :: Monitor : ?', ['Output', 'Storage', 'Processing', 'Memory'], 0,
                'Device to its class of operation. A keyboard is an input device; a monitor is an output device. Storage, processing and memory are different functional classes.'),

            Q('Analogy & Classification', 'HTML : Web page :: SQL : ?', ['Database', 'Spreadsheet', 'Operating system', 'Compiler'], 0,
                'Language to the domain it works on. HTML structures a web page; SQL queries a database. The other options are not what SQL operates on.'),

            Q('Analogy & Classification', 'Byte : 8 bits :: Kilobyte : ?', ['1024 bytes', '100 bytes', '8 bytes', '1024 bits'], 0,
                'Unit to its exact size. 1 byte = 8 bits and 1 kilobyte = 1024 bytes (2 raised to 10). 1024 bits would be only 128 bytes.'),

            Q('Analogy & Classification', 'Stack : LIFO :: Queue : ?', ['FIFO', 'LILO', 'Random access', 'Hierarchical'], 0,
                'Data structure to its access discipline. A stack is Last-In-First-Out; a queue is First-In-First-Out. LILO is merely another name for LIFO, so it describes a stack.'),

            Q('Analogy & Classification', 'MS Word : Application software :: Linux : ?', ['System software', 'Utility program', 'Hardware', 'Firmware'], 0,
                'Product to its software category. MS Word is application software; Linux, being an operating system, is system software. Hardware and firmware are not software categories of an OS.'),

            Q('Analogy & Classification', 'Encryption : Decryption :: Compression : ?', ['Decompression', 'Encoding', 'Transmission', 'Duplication'], 0,
                'Process to its inverse process. Decryption reverses encryption; decompression reverses compression. Encoding, transmission and duplication reverse nothing.'),

            Q('Analogy & Classification', 'Binary : 2 :: Hexadecimal : ?', ['16', '8', '10', '6'], 0,
                'Number system to its base (radix). Binary has base 2; hexadecimal has base 16. Base 8 is octal and base 10 is decimal.'),

            Q('Analogy & Classification', 'Router : Data packets :: Post office : ?', ['Letters', 'Stamps', 'Postmen', 'Counters'], 0,
                'Forwarding agent to the items it forwards. A router forwards data packets to their destination; a post office forwards letters. Stamps, postmen and counters are parts of the system, not the items forwarded.'),

            /* ---------- CHOOSE THE CORRECTLY RELATED PAIR (4) ---------- */

            Q('Analogy & Classification', 'Choose the pair that best expresses a relationship similar to that in the given pair: <b>Doctor : Patient</b>', ['Lawyer : Client', 'Teacher : School', 'Book : Library', 'Driver : Car'], 0,
                'Professional to the person served. A doctor serves a patient as a lawyer serves a client. Teacher : School and Book : Library are person/object to place; Driver : Car is operator to machine.'),

            Q('Analogy & Classification', 'Choose the pair that best expresses a relationship similar to that in the given pair: <b>Pen : Write</b>', ['Knife : Cut', 'Paper : Ink', 'Chalk : Board', 'Brush : Painter'], 0,
                'Instrument to its function. A knife is used to cut, just as a pen is used to write. Paper : Ink and Chalk : Board are object to surface/material; Brush : Painter is tool to user.'),

            Q('Analogy & Classification', 'Choose the pair that best expresses a relationship similar to that in the given pair: <b>Bird : Nest</b>', ['Rat : Hole', 'Dog : Bone', 'Horse : Rider', 'Fish : Fin'], 0,
                'Creature to its dwelling. A rat lives in a hole as a bird lives in a nest. Dog : Bone is animal to food, Horse : Rider is animal to user, Fish : Fin is whole to part.'),

            Q('Analogy & Classification', 'Choose the pair that best expresses a relationship similar to that in the given pair: <b>Hunger : Food</b>', ['Thirst : Water', 'Fatigue : Work', 'Illness : Germ', 'Cold : Winter'], 0,
                'Need to the thing that satisfies it. Water relieves thirst as food relieves hunger. Fatigue : Work and Illness : Germ are effect to cause; Cold : Winter is condition to season.'),

            /* ---------- SEMANTIC / SYMBOLIC RELATIONSHIPS (4) ---------- */

            Q('Analogy & Classification', 'Green signal : Go :: Red signal : ?', ['Stop', 'Slow down', 'Turn left', 'Overtake'], 0,
                'Symbol to the instruction it conveys. Green means go, red means stop. Slow down is conveyed by amber, and the other two are not signal meanings.'),

            Q('Analogy & Classification', 'Olive branch : Peace :: Skull and crossbones : ?', ['Poison', 'Wealth', 'Victory', 'Freedom'], 0,
                'Symbol to the idea it stands for. An olive branch symbolises peace; a skull and crossbones symbolises poison or deadly danger.'),

            Q('Analogy & Classification', 'Crown : Royalty :: Scales : ?', ['Justice', 'Wealth', 'Medicine', 'Learning'], 0,
                'Symbol to the concept represented. A crown stands for royalty; a pair of scales stands for justice. Medicine is symbolised by the rod of Asclepius, learning by a lamp or book.'),

            Q('Analogy & Classification', 'Black armband : Mourning :: White flag : ?', ['Surrender', 'Victory', 'Danger', 'Celebration'], 0,
                'Symbol to the message it signals. A black armband signals mourning; a white flag signals surrender or truce. A red flag signals danger.'),

            /* ---------- NUMBER ANALOGY (12) ---------- */

            Q('Analogy & Classification', '6 : 36 :: 9 : ?', ['81', '72', '90', '63'], 0,
                'Number to its square. 6 squared = 36, so 9 squared = 81. None of 72, 90 or 63 is a perfect square of 9.'),

            Q('Analogy & Classification', '4 : 64 :: 5 : ?', ['125', '100', '120', '135'], 0,
                'Number to its cube. 4 cubed = 64, so 5 cubed = 125. 100 is 5 squared times 4, and the rest are not cubes of 5.'),

            Q('Analogy & Classification', '7 : 50 :: 11 : ?', ['122', '121', '132', '111'], 0,
                'Rule is n squared + 1. 7 squared + 1 = 49 + 1 = 50, so 11 squared + 1 = 121 + 1 = 122. 121 is only the square, without the +1.'),

            Q('Analogy & Classification', '144 : 12 :: 225 : ?', ['15', '25', '18', '12'], 0,
                'Number to its square root. Square root of 144 = 12 and square root of 225 = 15, since 15 x 15 = 225.'),

            Q('Analogy & Classification', '8 : 24 :: 13 : ?', ['39', '36', '42', '33'], 0,
                'Second number is three times the first. 8 x 3 = 24, so 13 x 3 = 39.'),

            Q('Analogy & Classification', '9 : 72 :: 12 : ?', ['132', '144', '120', '156'], 0,
                'Rule is n x (n - 1), i.e. n squared - n. 9 x 8 = 72, so 12 x 11 = 132. 144 is 12 squared, which ignores the subtraction.'),

            Q('Analogy & Classification', '5 : 30 :: 9 : ?', ['90', '81', '99', '72'], 0,
                'Rule is n squared + n. 25 + 5 = 30, so 81 + 9 = 90. 81 is only the square and 99 would need n squared + 2n.'),

            Q('Analogy & Classification', '17 : 52 :: 23 : ?', ['70', '69', '75', '66'], 0,
                'Rule is 3n + 1. 3 x 17 + 1 = 52, so 3 x 23 + 1 = 70. 69 is 3n without the +1.'),

            Q('Analogy & Classification', '3 : 11 :: 5 : ?', ['27', '25', '29', '23'], 0,
                'Rule is n squared + 2. 9 + 2 = 11, so 25 + 2 = 27. 25 is only the square of 5.'),

            Q('Analogy & Classification', '27 : 3 :: 125 : ?', ['5', '15', '25', '11'], 0,
                'Number to its cube root. Cube root of 27 = 3 and cube root of 125 = 5, since 5 x 5 x 5 = 125.'),

            Q('Analogy & Classification', '12 : 20 :: 30 : ?', ['42', '40', '36', '48'], 0,
                'Products of consecutive integers. 12 = 3 x 4 and 20 = 4 x 5, so the pattern moves one step ahead. 30 = 5 x 6, hence the answer is 6 x 7 = 42.'),

            Q('Analogy & Classification', '15 : 8 :: 21 : ?', ['11', '10', '12', '9'], 0,
                'Rule is (n + 1) divided by 2. (15 + 1)/2 = 8, so (21 + 1)/2 = 11.'),

            /* ---------- LETTER ANALOGY (12) ---------- */

            Q('Analogy & Classification', 'AB : CD :: EF : ?', ['GH', 'GI', 'FG', 'HI'], 0,
                'Each letter moves +2. A(1)B(2) becomes C(3)D(4); so E(5)F(6) becomes G(7)H(8).'),

            Q('Analogy & Classification', 'CAT : DBU :: DOG : ?', ['EPH', 'EPI', 'DPH', 'FPH'], 0,
                'Each letter moves +1. C-A-T becomes D-B-U; so D(4)O(15)G(7) becomes E(5)P(16)H(8).'),

            Q('Analogy & Classification', 'FGH : IJK :: LMN : ?', ['OPQ', 'OPR', 'NOP', 'PQR'], 0,
                'Each letter moves +3. F(6)G(7)H(8) becomes I(9)J(10)K(11); so L(12)M(13)N(14) becomes O(15)P(16)Q(17).'),

            Q('Analogy & Classification', 'ZY : XW :: VU : ?', ['TS', 'TR', 'SR', 'UT'], 0,
                'Each letter moves -2. Z(26)Y(25) becomes X(24)W(23); so V(22)U(21) becomes T(20)S(19).'),

            Q('Analogy & Classification', 'AZ : BY :: CX : ?', ['DW', 'DV', 'EW', 'DX'], 0,
                'First letter +1, second letter -1. A(1)Z(26) becomes B(2)Y(25); so C(3)X(24) becomes D(4)W(23).'),

            Q('Analogy & Classification', 'AB : DE :: GH : ?', ['JK', 'IJ', 'JL', 'KL'], 0,
                'Each letter moves +3. A(1)B(2) becomes D(4)E(5); so G(7)H(8) becomes J(10)K(11).'),

            Q('Analogy & Classification', 'ADG : BEH :: JMP : ?', ['KNQ', 'KNP', 'KOQ', 'LNQ'], 0,
                'Each letter moves +1 within a group whose internal gap is 3. A(1)D(4)G(7) becomes B(2)E(5)H(8); so J(10)M(13)P(16) becomes K(11)N(14)Q(17).'),

            Q('Analogy & Classification', 'DEF : FED :: RST : ?', ['TSR', 'TRS', 'STR', 'RTS'], 0,
                'The group is written in reverse order. DEF reversed is FED; so RST reversed is TSR.'),

            Q('Analogy & Classification', 'ACEG : BDFH :: IKMO : ?', ['JLNP', 'JLNO', 'JKMO', 'KLNP'], 0,
                'Each letter moves +1. A(1)C(3)E(5)G(7) becomes B(2)D(4)F(6)H(8); so I(9)K(11)M(13)O(15) becomes J(10)L(12)N(14)P(16).'),

            Q('Analogy & Classification', 'BY : DW :: FU : ?', ['HS', 'HT', 'GS', 'IS'], 0,
                'First letter +2, second letter -2. B(2)Y(25) becomes D(4)W(23); so F(6)U(21) becomes H(8)S(19).'),

            Q('Analogy & Classification', 'QPO : NML :: KJI : ?', ['HGF', 'GFE', 'IHG', 'HGE'], 0,
                'Each letter moves -3. Q(17)P(16)O(15) becomes N(14)M(13)L(12); so K(11)J(10)I(9) becomes H(8)G(7)F(6).'),

            Q('Analogy & Classification', 'A : Z :: D : ?', ['W', 'X', 'V', 'U'], 0,
                'Opposite letter of the alphabet: the positions add up to 27. A(1) pairs with Z(26); D(4) pairs with 27 - 4 = 23, which is W.'),

            /* ---------- ALPHANUMERIC ANALOGY (4) ---------- */

            Q('Analogy & Classification', 'A1 : Z26 :: B2 : ?', ['Y25', 'X24', 'Y24', 'Z25'], 0,
                'Letter with its alphabet position, paired with its opposite letter. A(1) pairs with Z(26); B(2) pairs with Y, whose position is 25.'),

            Q('Analogy & Classification', 'C3 : F6 :: I9 : ?', ['L12', 'L9', 'K11', 'M13'], 0,
                'Letter position advances by 3 and the number matches the position. C(3) to F(6); so I(9) goes to L, whose position is 12.'),

            Q('Analogy & Classification', 'D : 16 :: E : ?', ['25', '20', '30', '36'], 0,
                'Square of the alphabet position. D is the 4th letter and 4 squared = 16; E is the 5th letter and 5 squared = 25.'),

            Q('Analogy & Classification', 'M13 : N14 :: T20 : ?', ['U21', 'U20', 'V21', 'S19'], 0,
                'Next letter with its own position number. M(13) goes to N(14); so T(20) goes to U, whose position is 21.'),

            /* ---------- ODD ONE OUT: WORDS (12) ---------- */

            Q('Analogy & Classification', 'Find the odd one out:', ['Potato', 'Apple', 'Mango', 'Banana'], 0,
                'Classification by botanical category. Apple, mango and banana are fruits; potato is a vegetable (an underground tuber).'),

            Q('Analogy & Classification', 'Find the odd one out:', ['Chess', 'Cricket', 'Hockey', 'Football'], 0,
                'Classification by type of game. Cricket, hockey and football are outdoor field games played with a ball; chess is an indoor board game.'),

            Q('Analogy & Classification', 'Find the odd one out:', ['Brass', 'Copper', 'Iron', 'Zinc'], 0,
                'Classification by composition. Copper, iron and zinc are pure metals (elements); brass is an alloy of copper and zinc.'),

            Q('Analogy & Classification', 'Find the odd one out:', ['Mango', 'Rose', 'Lotus', 'Lily'], 0,
                'Classification by category. Rose, lotus and lily are flowers; mango is a fruit.'),

            Q('Analogy & Classification', 'Find the odd one out:', ['Circle', 'Triangle', 'Square', 'Rectangle'], 0,
                'Classification by shape property. Triangle, square and rectangle are rectilinear figures bounded by straight sides; a circle has no straight sides or vertices.'),

            Q('Analogy & Classification', 'Find the odd one out:', ['Nepal', 'Delhi', 'Mumbai', 'Chennai'], 0,
                'Classification by geographical unit. Delhi, Mumbai and Chennai are cities of India; Nepal is a country.'),

            Q('Analogy & Classification', 'Find the odd one out:', ['Ship', 'Aeroplane', 'Helicopter', 'Rocket'], 0,
                'Classification by medium of travel. Aeroplane, helicopter and rocket travel through air or space; a ship travels on water.'),

            Q('Analogy & Classification', 'Find the odd one out:', ['Hospital', 'Teacher', 'Doctor', 'Engineer'], 0,
                'Classification by category. Teacher, doctor and engineer are professions; a hospital is a place of work.'),

            Q('Analogy & Classification', 'Find the odd one out:', ['Moon', 'Mercury', 'Venus', 'Mars'], 0,
                'Classification by astronomical type. Mercury, Venus and Mars are planets orbiting the Sun; the Moon is a natural satellite orbiting the Earth.'),

            Q('Analogy & Classification', 'Find the odd one out:', ['Flute', 'Guitar', 'Violin', 'Sitar'], 0,
                'Classification by family of instrument. Guitar, violin and sitar are stringed instruments; the flute is a wind instrument.'),

            Q('Analogy & Classification', 'Find the odd one out:', ['Bat', 'Sparrow', 'Crow', 'Parrot'], 0,
                'Classification by zoological class. Sparrow, crow and parrot are birds; the bat is a flying mammal.'),

            Q('Analogy & Classification', 'Find the odd one out:', ['Printer', 'Keyboard', 'Mouse', 'Scanner'], 0,
                'Classification by device function. Keyboard, mouse and scanner are input devices; a printer is an output device.'),

            /* ---------- ODD ONE OUT: NUMBERS (8) ---------- */

            Q('Analogy & Classification', 'Find the odd one out:', ['21', '11', '13', '17'], 0,
                'Criterion: prime numbers. 11, 13 and 17 are prime; 21 = 3 x 7 is composite.'),

            Q('Analogy & Classification', 'Find the odd one out:', ['30', '16', '25', '36'], 0,
                'Criterion: perfect squares. 16 = 4 squared, 25 = 5 squared, 36 = 6 squared; 30 is not a perfect square.'),

            Q('Analogy & Classification', 'Find the odd one out:', ['100', '27', '64', '125'], 0,
                'Criterion: perfect cubes. 27 = 3 cubed, 64 = 4 cubed, 125 = 5 cubed; 100 is a square but not a cube.'),

            Q('Analogy & Classification', 'Find the odd one out:', ['50', '24', '36', '48'], 0,
                'Criterion: multiples of 12. 24, 36 and 48 are all divisible by 12; 50 is not.'),

            Q('Analogy & Classification', 'Find the odd one out:', ['37', '15', '21', '33'], 0,
                'Criterion: multiples of 3. 15, 21 and 33 are divisible by 3; 37 is a prime number and is not.'),

            Q('Analogy & Classification', 'Find the odd one out:', ['34', '12', '18', '24'], 0,
                'Criterion: multiples of 6. 12, 18 and 24 are divisible by 6; 34 is not (34 divided by 6 leaves remainder 4).'),

            Q('Analogy & Classification', 'Find the odd one out:', ['81', '49', '63', '77'], 0,
                'Criterion: multiples of 7. 49 = 7 x 7, 63 = 7 x 9 and 77 = 7 x 11; 81 = 9 x 9 is not a multiple of 7.'),

            Q('Analogy & Classification', 'Find the odd one out:', ['73', '45', '54', '63'], 0,
                'Criterion: digit sum equal to 9 (hence divisible by 9). 4+5 = 9, 5+4 = 9, 6+3 = 9; but 7+3 = 10.'),

            /* ---------- ODD ONE OUT: LETTER GROUPS (6) ---------- */

            Q('Analogy & Classification', 'Find the odd one out:', ['MP', 'BD', 'FH', 'JL'], 0,
                'Criterion: one letter skipped between the two letters. B(2)D(4), F(6)H(8) and J(10)L(12) all have a gap of 2; M(13)P(16) has a gap of 3.'),

            Q('Analogy & Classification', 'Find the odd one out:', ['RTW', 'ACE', 'GIK', 'MOQ'], 0,
                'Criterion: equal gaps of 2 within the group. ACE, GIK and MOQ each step +2, +2; R(18)T(20)W(23) steps +2, +3.'),

            Q('Analogy & Classification', 'Find the odd one out:', ['XZA', 'PQR', 'DEF', 'LMN'], 0,
                'Criterion: three consecutive letters. PQR, DEF and LMN are consecutive; X(24)Z(26)A(1) skips Y and then wraps around.'),

            Q('Analogy & Classification', 'Find the odd one out:', ['DV', 'AZ', 'BY', 'CX'], 0,
                'Criterion: the two alphabet positions add up to 27 (opposite letters). A+Z = 1+26 = 27, B+Y = 2+25 = 27, C+X = 3+24 = 27; but D+V = 4+22 = 26.'),

            Q('Analogy & Classification', 'Find the odd one out:', ['QPN', 'ZYX', 'WVU', 'TSR'], 0,
                'Criterion: three consecutive letters in reverse order. ZYX, WVU and TSR are consecutive descending; Q(17)P(16)N(14) skips O.'),

            Q('Analogy & Classification', 'Find the odd one out:', ['MNQ', 'ABD', 'EFH', 'IJL'], 0,
                'Criterion: internal gaps of +1 then +2. A(1)B(2)D(4), E(5)F(6)H(8) and I(9)J(10)L(12) follow +1, +2; M(13)N(14)Q(17) follows +1, +3.')

        ]
    });
})();
