/* ===========================================================
   NIMCET Prep 2027 — Chapter test: Clocks, Calendars & Cubes
   100 original pattern-based questions covering every topic
   the official syllabus lists for this unit.
   =========================================================== */
(function () {
    const App = window.NIMCET;
    const Q = (topic, q, a, c, why) => ({ section: 'reasoning', topic, q, a, c, why });

    App.registerChapterTest({
        section: 'reasoning',
        unit: 'clocks',
        durationMin: 100,
        blurb: 'Clock angles, faulty and mirror clocks, odd days and day-of-week calculation, painted cubes and dice across 100 questions — entirely formula-driven.',
        questions: [

            /* ---------- Clock angles at a given time (1-16) ---------- */

            Q('Clocks, Calendars & Cubes', 'The angle between the hands of a clock at 3:00 is:',
                ['90°', '60°', '120°', '45°'], 0,
                'Angle = |30H − 5.5M| = |30×3 − 5.5×0| = 90°.'),

            Q('Clocks, Calendars & Cubes', 'What is the angle between the hands of a clock at 4:20?',
                ['10°', '20°', '30°', '0°'], 0,
                'Angle = |30×4 − 5.5×20| = |120 − 110| = 10°.'),

            Q('Clocks, Calendars & Cubes', 'The angle between the hour hand and the minute hand at 2:30 is:',
                ['105°', '90°', '120°', '115°'], 0,
                'Angle = |30×2 − 5.5×30| = |60 − 165| = 105°.'),

            Q('Clocks, Calendars & Cubes', 'At 6 o\'clock the angle between the two hands of a clock is:',
                ['180°', '150°', '160°', '170°'], 0,
                'Angle = |30×6 − 5.5×0| = 180°, i.e. the hands are exactly opposite.'),

            Q('Clocks, Calendars & Cubes', 'The angle between the hands of a clock at 5:40 is:',
                ['70°', '80°', '60°', '75°'], 0,
                'Angle = |30×5 − 5.5×40| = |150 − 220| = 70°.'),

            Q('Clocks, Calendars & Cubes', 'What is the angle between the hands of a clock at 7:20?',
                ['100°', '110°', '90°', '120°'], 0,
                'Angle = |30×7 − 5.5×20| = |210 − 110| = 100°.'),

            Q('Clocks, Calendars & Cubes', 'The angle between the hands of a clock at 9:30 is:',
                ['105°', '95°', '115°', '120°'], 0,
                'Angle = |30×9 − 5.5×30| = |270 − 165| = 105°.'),

            Q('Clocks, Calendars & Cubes', 'The angle between the hands of a clock at 8:24 is:',
                ['108°', '112°', '104°', '96°'], 0,
                'Angle = |30×8 − 5.5×24| = |240 − 132| = 108°.'),

            Q('Clocks, Calendars & Cubes', 'What is the angle between the hands of a clock at 10:10?',
                ['115°', '125°', '105°', '245°'], 0,
                'Angle = |30×10 − 5.5×10| = |300 − 55| = 245°; since this exceeds 180°, the required angle is 360 − 245 = 115°.'),

            Q('Clocks, Calendars & Cubes', 'The angle between the hands of a clock at 3:40 is:',
                ['130°', '120°', '140°', '125°'], 0,
                'Angle = |30×3 − 5.5×40| = |90 − 220| = 130°.'),

            Q('Clocks, Calendars & Cubes', 'The angle between the hands of a clock at 11:20 is:',
                ['140°', '150°', '130°', '220°'], 0,
                'Angle = |30×11 − 5.5×20| = |330 − 110| = 220°; as 220 > 180, the angle is 360 − 220 = 140°.'),

            Q('Clocks, Calendars & Cubes', 'What is the angle between the hands of a clock at 5:30?',
                ['15°', '0°', '30°', '25°'], 0,
                'Angle = |30×5 − 5.5×30| = |150 − 165| = 15°.'),

            Q('Clocks, Calendars & Cubes', 'The angle between the hands of a clock at 7:35 is:',
                ['17.5°', '15°', '20°', '22.5°'], 0,
                'Angle = |30×7 − 5.5×35| = |210 − 192.5| = 17.5°.'),

            Q('Clocks, Calendars & Cubes', 'The angle between the hands of a clock at 9:45 is:',
                ['22.5°', '30°', '17.5°', '25°'], 0,
                'Angle = |30×9 − 5.5×45| = |270 − 247.5| = 22.5°.'),

            Q('Clocks, Calendars & Cubes', 'The angle between the hands of a clock at 12:30 is:',
                ['165°', '180°', '150°', '175°'], 0,
                'Take H = 12 as 0: angle = |30×0 − 5.5×30| = 165°.'),

            Q('Clocks, Calendars & Cubes', 'Through what angle does the hour hand of a clock turn in 4 hours 20 minutes?',
                ['130°', '120°', '150°', '140°'], 0,
                'The hour hand moves 0.5° per minute. In 4 h 20 min = 260 minutes it turns 0.5 × 260 = 130°.'),

            /* ---------- Times of coincidence / opposition / right angle (17-25) ---------- */

            Q('Clocks, Calendars & Cubes', 'At what time between 4 and 5 o\'clock will the hands of a clock coincide?',
                ['21 9/11 minutes past 4', '20 minutes past 4', '22 2/11 minutes past 4', '23 7/11 minutes past 4'], 0,
                'For coincidence, |30H − 5.5M| = 0, so M = 60H/11 = 240/11 = 21 9/11 minutes past 4.'),

            Q('Clocks, Calendars & Cubes', 'At what time between 2 and 3 o\'clock are the hands of a clock at right angles?',
                ['27 3/11 minutes past 2', '25 5/11 minutes past 2', '30 minutes past 2', '28 4/11 minutes past 2'], 0,
                'M = (30H + 90)/5.5 = (60 + 90)/5.5 = 150/5.5 = 27 3/11 minutes past 2.'),

            Q('Clocks, Calendars & Cubes', 'At what time between 4 and 5 o\'clock will the hands be in the same straight line but not together?',
                ['54 6/11 minutes past 4', '50 5/11 minutes past 4', '53 7/11 minutes past 4', '55 minutes past 4'], 0,
                'For opposition, M = (30H + 180)/5.5 = (120 + 180)/5.5 = 300/5.5 = 54 6/11 minutes past 4.'),

            Q('Clocks, Calendars & Cubes', 'At what time between 7 and 8 o\'clock will the two hands of a clock coincide?',
                ['38 2/11 minutes past 7', '36 4/11 minutes past 7', '40 minutes past 7', '37 5/11 minutes past 7'], 0,
                'M = 60H/11 = 420/11 = 38 2/11 minutes past 7.'),

            Q('Clocks, Calendars & Cubes', 'At what time between 2 and 3 o\'clock will the hands of a clock be together?',
                ['10 10/11 minutes past 2', '12 minutes past 2', '11 1/11 minutes past 2', '9 9/11 minutes past 2'], 0,
                'M = 60H/11 = 120/11 = 10 10/11 minutes past 2.'),

            Q('Clocks, Calendars & Cubes', 'At what time between 5 and 6 o\'clock are the hands of a clock at right angles for the first time?',
                ['10 10/11 minutes past 5', '43 7/11 minutes past 5', '12 minutes past 5', '15 minutes past 5'], 0,
                'M = (30H − 90)/5.5 = (150 − 90)/5.5 = 60/5.5 = 10 10/11 minutes past 5.'),

            Q('Clocks, Calendars & Cubes', 'At what time between 9 and 10 o\'clock will the hands of a clock point in opposite directions?',
                ['16 4/11 minutes past 9', '15 minutes past 9', '18 2/11 minutes past 9', '17 5/11 minutes past 9'], 0,
                'M = (30H − 180)/5.5 = (270 − 180)/5.5 = 90/5.5 = 16 4/11 minutes past 9.'),

            Q('Clocks, Calendars & Cubes', 'At what time between 3 and 4 o\'clock do the hands of a clock coincide?',
                ['16 4/11 minutes past 3', '15 minutes past 3', '17 7/11 minutes past 3', '18 minutes past 3'], 0,
                'M = 60H/11 = 180/11 = 16 4/11 minutes past 3.'),

            Q('Clocks, Calendars & Cubes', 'At what time between 6 and 7 o\'clock will the hands of a clock be 30° apart for the first time?',
                ['27 3/11 minutes past 6', '25 minutes past 6', '30 minutes past 6', '32 8/11 minutes past 6'], 0,
                'M = (30H − 30)/5.5 = (180 − 30)/5.5 = 150/5.5 = 27 3/11 minutes past 6.'),

            /* ---------- Counting coincidences / right angles over a period (26-31) ---------- */

            Q('Clocks, Calendars & Cubes', 'How many times do the hands of a clock coincide in a day (24 hours)?',
                ['22', '24', '23', '20'], 0,
                'The hands coincide 11 times in 12 hours, so 22 times in 24 hours.'),

            Q('Clocks, Calendars & Cubes', 'How many times are the hands of a clock at right angles in 24 hours?',
                ['44', '48', '22', '24'], 0,
                'The hands are at right angles 22 times in 12 hours, hence 44 times in 24 hours.'),

            Q('Clocks, Calendars & Cubes', 'How many times in 12 hours are the hands of a clock exactly opposite to each other?',
                ['11', '12', '22', '24'], 0,
                'Opposition occurs 11 times in every 12 hours (once in each hour except between 5 and 6).'),

            Q('Clocks, Calendars & Cubes', 'How many times in a day are the two hands of a clock in a straight line (together or opposite)?',
                ['44', '22', '48', '24'], 0,
                'Together 22 times + opposite 22 times = 44 times in 24 hours.'),

            Q('Clocks, Calendars & Cubes', 'The interval between two successive coincidences of the hands of a correct clock is:',
                ['65 5/11 minutes', '65 minutes', '66 minutes', '64 4/11 minutes'], 0,
                'In 12 hours there are 11 coincidences, so the interval = 720/11 = 65 5/11 minutes.'),

            Q('Clocks, Calendars & Cubes', 'How many times do the hands of a clock coincide between 5 a.m. and 5 p.m. of the same day?',
                ['11', '12', '10', '22'], 0,
                '5 a.m. to 5 p.m. is a 12-hour span, in which the hands coincide 11 times.'),

            /* ---------- Faulty clocks (32-39) ---------- */

            Q('Clocks, Calendars & Cubes', 'A watch gains 5 seconds every 3 minutes and was set right at 7 a.m. What time will it show at 4:15 p.m. on the same day?',
                ['4:30:25 p.m.', '4:25:30 p.m.', '4:20:15 p.m.', '4:35:00 p.m.'], 0,
                'Gain per hour = (60/3) × 5 = 100 s. From 7 a.m. to 4:15 p.m. is 9.25 h, so gain = 9.25 × 100 = 925 s = 15 min 25 s. Watch shows 4:15 p.m. + 15 min 25 s = 4:30:25 p.m.'),

            Q('Clocks, Calendars & Cubes', 'A clock is set right at 8 a.m. It gains 10 minutes in 24 hours. What is the true time when the clock indicates 1 p.m. on the following day?',
                ['12:48 p.m.', '1:10 p.m.', '12:50 p.m.', '1:12 p.m.'], 0,
                'The faulty clock shows 1450 min while true time is 1440 min. Clock time elapsed = 29 h, so true time = 29 × 1440/1450 = 28.8 h = 28 h 48 min after 8 a.m., i.e. 12:48 p.m.'),

            Q('Clocks, Calendars & Cubes', 'A watch loses 5 minutes every hour. If it was set correctly at 12 noon, what time will it show at 6 p.m. the same day?',
                ['5:30 p.m.', '5:45 p.m.', '5:25 p.m.', '5:50 p.m.'], 0,
                'In 6 true hours it loses 6 × 5 = 30 minutes, so it shows 6:00 − 0:30 = 5:30 p.m.'),

            Q('Clocks, Calendars & Cubes', 'A clock gains 2 minutes per day. It was set right on Monday at 12 noon. What will it show on the following Monday at 12 noon?',
                ['12:14 p.m.', '12:12 p.m.', '12:10 p.m.', '12:16 p.m.'], 0,
                'In 7 days the gain is 7 × 2 = 14 minutes, so the clock reads 12:14 p.m.'),

            Q('Clocks, Calendars & Cubes', 'A faulty clock loses 15 minutes every 24 hours. If it was set right at 6 a.m. on Sunday, what will it show at 6 a.m. on Wednesday?',
                ['5:15 a.m.', '5:45 a.m.', '5:30 a.m.', '6:45 a.m.'], 0,
                'Sunday 6 a.m. to Wednesday 6 a.m. is 3 days, so the loss is 3 × 15 = 45 minutes, giving 5:15 a.m.'),

            Q('Clocks, Calendars & Cubes', 'A clock which gains uniformly was 3 minutes slow at 7 a.m. on Monday and 3 minutes fast at 7 p.m. on the following Monday. When did it show the correct time?',
                ['1 a.m. on Friday', '1 p.m. on Thursday', '7 a.m. on Friday', '1 a.m. on Thursday'], 0,
                'Total interval = 7 days 12 hours = 180 hours, over which it gains 6 minutes. It is correct after gaining 3 minutes, i.e. after 90 hours = 3 days 18 hours from Monday 7 a.m., which is 1 a.m. on Friday.'),

            Q('Clocks, Calendars & Cubes', 'The hands of a clock coincide every 64 minutes of correct time. How much does the clock gain or lose per day?',
                ['Gains 32 8/11 minutes', 'Loses 32 8/11 minutes', 'Gains 16 4/11 minutes', 'Loses 16 4/11 minutes'], 0,
                'A correct clock coincides every 720/11 = 65 5/11 min. Since 64 < 65 5/11, the clock gains: (720/11 − 64) × 1440/64 = (16/11) × 22.5 = 360/11 = 32 8/11 minutes per day.'),

            Q('Clocks, Calendars & Cubes', 'A clock loses 4 minutes a day. If it was set right at noon on 1 January, what will it show at noon on 6 January?',
                ['11:40 a.m.', '11:44 a.m.', '11:36 a.m.', '12:20 p.m.'], 0,
                'From 1 January noon to 6 January noon is 5 days, so the loss is 5 × 4 = 20 minutes, giving 11:40 a.m.'),

            /* ---------- Mirror and water images of a clock (40-45) ---------- */

            Q('Clocks, Calendars & Cubes', 'What is the mirror image of a clock showing 4:30?',
                ['7:30', '8:30', '7:20', '6:30'], 0,
                'Mirror image = 11:60 − given time = 11:60 − 4:30 = 7:30.'),

            Q('Clocks, Calendars & Cubes', 'A clock seen in a mirror shows 8:20. What is the actual time?',
                ['3:40', '4:40', '3:20', '2:40'], 0,
                'Actual time = 11:60 − 8:20 = 3:40.'),

            Q('Clocks, Calendars & Cubes', 'The mirror image of a clock showing 2:45 is:',
                ['9:15', '10:15', '9:45', '8:15'], 0,
                'Mirror image = 11:60 − 2:45 = 9:15.'),

            Q('Clocks, Calendars & Cubes', 'The mirror image of a clock showing 10:12 is:',
                ['1:48', '2:48', '1:12', '12:48'], 0,
                'Mirror image = 11:60 − 10:12 = 1:48.'),

            Q('Clocks, Calendars & Cubes', 'What is the water image of a clock showing 5:20?',
                ['1:10', '2:10', '1:40', '12:10'], 0,
                'Water image = 6:30 − given time = 6:30 − 5:20 = 1:10.'),

            Q('Clocks, Calendars & Cubes', 'What is the water image of a clock showing 8:40?',
                ['9:50', '10:50', '9:20', '8:50'], 0,
                'When the time is later than 6:30, water image = 18:30 − time = 18:30 − 8:40 = 9:50.'),

            /* ---------- Odd days and leap years (46-54) ---------- */

            Q('Clocks, Calendars & Cubes', 'The number of odd days in 100 years is:',
                ['5', '6', '4', '0'], 0,
                '100 years contain 76 ordinary + 24 leap years = 76 + 48 = 124 odd days; 124 ÷ 7 leaves remainder 5.'),

            Q('Clocks, Calendars & Cubes', 'The number of odd days in 400 years is:',
                ['0', '1', '3', '5'], 0,
                'Odd days: 100 yr → 5, 200 yr → 3, 300 yr → 1, 400 yr → 0 (since 400 is a leap century).'),

            Q('Clocks, Calendars & Cubes', 'Which of the following is a leap year?',
                ['2000', '1900', '1800', '2100'], 0,
                'A century year is a leap year only if divisible by 400. Only 2000 satisfies 2000 ÷ 400 = 5.'),

            Q('Clocks, Calendars & Cubes', 'The number of odd days in an ordinary year is:',
                ['1', '2', '0', '3'], 0,
                'An ordinary year has 365 = 52 weeks + 1 day, so 1 odd day.'),

            Q('Clocks, Calendars & Cubes', 'The number of odd days in a leap year is:',
                ['2', '1', '3', '0'], 0,
                'A leap year has 366 = 52 weeks + 2 days, so 2 odd days.'),

            Q('Clocks, Calendars & Cubes', 'The number of odd days in 200 years is:',
                ['3', '5', '1', '0'], 0,
                '200 years = 2 × 5 odd days = 10, and 10 ÷ 7 leaves remainder 3.'),

            Q('Clocks, Calendars & Cubes', 'The number of odd days in 300 years is:',
                ['1', '3', '5', '0'], 0,
                '300 years = 3 × 5 = 15 odd days, and 15 ÷ 7 leaves remainder 1.'),

            Q('Clocks, Calendars & Cubes', 'How many leap years are there from 2000 to 2100, both years included?',
                ['25', '26', '24', '20'], 0,
                'Multiples of 4 from 2000 to 2096 give (2096 − 2000)/4 + 1 = 25 years; 2100 is a century not divisible by 400, so it is excluded.'),

            Q('Clocks, Calendars & Cubes', 'The number of odd days in the period 1 January 2001 to 31 December 2004 is:',
                ['5', '4', '6', '3'], 0,
                '2001, 2002, 2003 are ordinary (1 each) and 2004 is a leap year (2), so odd days = 3 + 2 = 5.'),

            /* ---------- Day of the week for a given date (55-67) ---------- */

            Q('Clocks, Calendars & Cubes', 'If 15 August 2025 was a Friday, what day was 15 August 2026?',
                ['Saturday', 'Sunday', 'Friday', 'Thursday'], 0,
                'The span 15 Aug 2025 to 15 Aug 2026 contains no 29 February, so it is 365 days = 1 odd day. Friday + 1 = Saturday.'),

            Q('Clocks, Calendars & Cubes', 'If 1 January 2024 was a Monday, what day was 1 January 2025?',
                ['Wednesday', 'Tuesday', 'Thursday', 'Monday'], 0,
                '2024 is a leap year, so the interval is 366 days = 2 odd days. Monday + 2 = Wednesday.'),

            Q('Clocks, Calendars & Cubes', 'If 5 March 2023 was a Sunday, what day was 5 March 2024?',
                ['Tuesday', 'Monday', 'Wednesday', 'Sunday'], 0,
                'The interval includes 29 February 2024, so it is 366 days = 2 odd days. Sunday + 2 = Tuesday.'),

            Q('Clocks, Calendars & Cubes', 'What day of the week was 15 August 1947?',
                ['Friday', 'Thursday', 'Saturday', 'Wednesday'], 0,
                'Odd days: 1600 → 0, 300 → 1, 46 years (11 leap + 35 ordinary) → 57 ≡ 1, and 227 days of 1947 up to 15 Aug → 227 ≡ 3. Total = 0 + 1 + 1 + 3 = 5, and 5 corresponds to Friday.'),

            Q('Clocks, Calendars & Cubes', 'What day of the week was 26 January 1950?',
                ['Thursday', 'Wednesday', 'Friday', 'Tuesday'], 0,
                'Odd days: 1600 → 0, 300 → 1, 49 years (12 leap + 37 ordinary) → 61 ≡ 5, plus 26 days of January → 26 ≡ 5. Total = 0 + 1 + 5 + 5 = 11 ≡ 4, i.e. Thursday.'),

            Q('Clocks, Calendars & Cubes', 'What day of the week was 1 January 2000?',
                ['Saturday', 'Sunday', 'Friday', 'Monday'], 0,
                'Odd days: 1600 → 0, 300 → 1, 99 years (24 leap + 75 ordinary) → 123 ≡ 4, plus 1 day of January. Total = 0 + 1 + 4 + 1 = 6, i.e. Saturday.'),

            Q('Clocks, Calendars & Cubes', 'What day of the week was 15 August 2020?',
                ['Saturday', 'Sunday', 'Friday', 'Monday'], 0,
                'Odd days: 2000 years → 0, 19 years (4 leap + 15 ordinary) → 23 ≡ 2, and 228 days of the leap year 2020 up to 15 Aug → 228 ≡ 4. Total = 6, i.e. Saturday.'),

            Q('Clocks, Calendars & Cubes', 'If today is Monday, what day will it be after 61 days?',
                ['Saturday', 'Sunday', 'Friday', 'Monday'], 0,
                '61 ÷ 7 leaves remainder 5, so the day is Monday + 5 = Saturday.'),

            Q('Clocks, Calendars & Cubes', 'If today is Wednesday, what was the day of the week 100 days ago?',
                ['Monday', 'Tuesday', 'Sunday', 'Friday'], 0,
                '100 ÷ 7 leaves remainder 2, so counting 2 days backwards from Wednesday gives Monday.'),

            Q('Clocks, Calendars & Cubes', 'If 1 January of a non-leap year is a Monday, what day is 31 December of the same year?',
                ['Monday', 'Sunday', 'Tuesday', 'Saturday'], 0,
                'An ordinary year has 1 odd day, so 31 December falls on the same weekday as 1 January, namely Monday.'),

            Q('Clocks, Calendars & Cubes', 'If 1 January 2025 was a Wednesday, what day was 1 January 2026?',
                ['Thursday', 'Friday', 'Wednesday', 'Tuesday'], 0,
                '2025 is an ordinary year with 1 odd day, so Wednesday + 1 = Thursday.'),

            Q('Clocks, Calendars & Cubes', 'If 29 February 2024 was a Thursday, what day was 28 February 2025?',
                ['Friday', 'Thursday', 'Saturday', 'Wednesday'], 0,
                'From 29 Feb 2024 to 28 Feb 2025 is 365 days = 1 odd day, so Thursday + 1 = Friday.'),

            Q('Clocks, Calendars & Cubes', 'If 2 January 2026 falls on a Friday, what day of the week was 25 December 2025?',
                ['Thursday', 'Wednesday', 'Friday', 'Saturday'], 0,
                'From 25 Dec 2025 to 2 Jan 2026 is 8 days, and 8 ÷ 7 leaves 1 odd day, so 25 December = Friday − 1 = Thursday.'),

            /* ---------- Repeating calendars and days between dates (68-73) ---------- */

            Q('Clocks, Calendars & Cubes', 'Which year will have the same calendar as the year 2025?',
                ['2031', '2030', '2036', '2029'], 0,
                'Adding odd days from 2025 onwards: 1 + 1 + 1 + 2 + 1 + 1 = 7 ≡ 0 after 2030, so 2031 repeats the calendar of 2025.'),

            Q('Clocks, Calendars & Cubes', 'Which year will have the same calendar as the leap year 2024?',
                ['2052', '2048', '2036', '2040'], 0,
                'A leap year calendar normally repeats after 28 years, so 2024 + 28 = 2052.'),

            Q('Clocks, Calendars & Cubes', 'How many days are there from 15 January 2025 to 15 March 2025, both days included?',
                ['60', '59', '61', '58'], 0,
                'January contributes 31 − 15 + 1 = 17 days, February 28 days and March 15 days: 17 + 28 + 15 = 60.'),

            Q('Clocks, Calendars & Cubes', 'How many days are there from 2 March 2024 to 2 March 2025?',
                ['365', '366', '364', '367'], 0,
                'The span lies entirely after 29 February 2024 and before 2025 (not a leap year), so it contains 365 days.'),

            Q('Clocks, Calendars & Cubes', 'In a leap year that begins on a Sunday, how many Sundays occur?',
                ['53', '52', '54', '51'], 0,
                'A leap year has 366 = 52 weeks + 2 days; the two extra days are Sunday and Monday, so there are 53 Sundays.'),

            Q('Clocks, Calendars & Cubes', 'How many days are there from 1 March 2024 to 1 August 2024?',
                ['153', '152', '154', '151'], 0,
                'March 31 + April 30 + May 31 + June 30 + July 31 = 153 days.'),

            /* ---------- Painted cubes (74-84) ---------- */

            Q('Clocks, Calendars & Cubes', 'A cube painted red on all faces is cut into 125 identical smaller cubes. How many have exactly two faces painted?',
                ['36', '24', '48', '30'], 0,
                'Here n = 5, and cubes with 2 painted faces = 12(n − 2) = 12 × 3 = 36.'),

            Q('Clocks, Calendars & Cubes', 'A painted cube is cut into 125 identical smaller cubes. How many smaller cubes have exactly three faces painted?',
                ['8', '12', '6', '27'], 0,
                'Only the corner cubes have three painted faces, and a cube always has 8 corners.'),

            Q('Clocks, Calendars & Cubes', 'A cube painted on all faces is cut into 125 equal smaller cubes. How many have exactly one face painted?',
                ['54', '48', '36', '64'], 0,
                'With n = 5, one-face cubes = 6(n − 2)² = 6 × 3² = 54.'),

            Q('Clocks, Calendars & Cubes', 'A cube painted on all faces is cut into 125 equal smaller cubes. How many have no face painted?',
                ['27', '24', '36', '8'], 0,
                'With n = 5, unpainted cubes = (n − 2)³ = 3³ = 27.'),

            Q('Clocks, Calendars & Cubes', 'A cube painted on all its faces is cut into 64 identical smaller cubes. How many have exactly two faces painted?',
                ['24', '12', '36', '8'], 0,
                'Here n = 4, so two-face cubes = 12(n − 2) = 12 × 2 = 24.'),

            Q('Clocks, Calendars & Cubes', 'A cube painted on all its faces is cut into 64 identical smaller cubes. How many have no face painted?',
                ['8', '4', '16', '24'], 0,
                'With n = 4, unpainted cubes = (n − 2)³ = 2³ = 8.'),

            Q('Clocks, Calendars & Cubes', 'A cube painted on all faces is cut into 216 identical smaller cubes. How many have exactly one face painted?',
                ['96', '64', '48', '128'], 0,
                'With n = 6, one-face cubes = 6(n − 2)² = 6 × 4² = 96.'),

            Q('Clocks, Calendars & Cubes', 'A cube painted on all faces is cut into 216 identical smaller cubes. How many have no face painted?',
                ['64', '96', '48', '27'], 0,
                'With n = 6, unpainted cubes = (n − 2)³ = 4³ = 64.'),

            Q('Clocks, Calendars & Cubes', 'A cube painted on all faces is cut into 1000 identical smaller cubes. How many have exactly two faces painted?',
                ['96', '384', '512', '108'], 0,
                'With n = 10, two-face cubes = 12(n − 2) = 12 × 8 = 96.'),

            Q('Clocks, Calendars & Cubes', 'A cube painted on all faces is cut into 125 identical smaller cubes. How many have at least one face painted?',
                ['98', '90', '96', '100'], 0,
                'Total 125 minus the (5 − 2)³ = 27 completely unpainted cubes gives 125 − 27 = 98.'),

            Q('Clocks, Calendars & Cubes', 'A painted cube is cut into identical smaller cubes and exactly 60 of them have two faces painted. Into how many smaller cubes was it cut?',
                ['343', '216', '512', '729'], 0,
                'From 12(n − 2) = 60 we get n − 2 = 5, so n = 7 and the total is 7³ = 343.'),

            /* ---------- Cuboid cutting (85-88) ---------- */

            Q('Clocks, Calendars & Cubes', 'A cuboid of dimensions 5 cm × 4 cm × 3 cm is painted on all faces and cut into 1 cm cubes. How many cubes have no face painted?',
                ['6', '8', '12', '4'], 0,
                'Unpainted cubes = (5 − 2)(4 − 2)(3 − 2) = 3 × 2 × 1 = 6.'),

            Q('Clocks, Calendars & Cubes', 'A cuboid 5 cm × 4 cm × 3 cm is painted on all faces and cut into 1 cm cubes. How many have exactly three faces painted?',
                ['8', '12', '6', '4'], 0,
                'Only corner pieces have three painted faces, and every cuboid has exactly 8 corners.'),

            Q('Clocks, Calendars & Cubes', 'A cuboid 5 cm × 4 cm × 3 cm is painted on all faces and cut into 1 cm cubes. How many have exactly two faces painted?',
                ['24', '20', '28', '36'], 0,
                'Two-face pieces = 4[(5 − 2) + (4 − 2) + (3 − 2)] = 4(3 + 2 + 1) = 24.'),

            Q('Clocks, Calendars & Cubes', 'A cuboid 6 cm × 5 cm × 4 cm is painted on all faces and cut into 1 cm cubes. How many have exactly one face painted?',
                ['52', '48', '56', '44'], 0,
                'One-face pieces = 2[(6 − 2)(5 − 2) + (5 − 2)(4 − 2) + (6 − 2)(4 − 2)] = 2(12 + 6 + 8) = 52.'),

            /* ---------- Dice (89-95) ---------- */

            Q('Clocks, Calendars & Cubes', 'On a standard die, if 3 is on the top face, which number is on the bottom face?',
                ['4', '3', '5', '2'], 0,
                'Opposite faces of a standard die add up to 7, so the face opposite 3 is 7 − 3 = 4.'),

            Q('Clocks, Calendars & Cubes', 'The sum of the numbers on any pair of opposite faces of a standard die is:',
                ['7', '6', '8', '9'], 0,
                'By definition of a standard die, 1 is opposite 6, 2 is opposite 5 and 3 is opposite 4, each pair summing to 7.'),

            Q('Clocks, Calendars & Cubes', 'A standard die shows 2 on the top face. What is the sum of the numbers on the four side faces?',
                ['14', '16', '12', '18'], 0,
                'Total of all faces = 21. Removing 2 and its opposite 5 leaves 21 − 7 = 14.'),

            Q('Clocks, Calendars & Cubes', 'In two positions of a dice, the faces 3 and 5 are common to both views, while the third visible faces are 1 and 6 respectively. Which number is opposite 1?',
                ['6', '3', '5', '2'], 0,
                'When two numbers are common to two views of a dice, the two remaining numbers lie opposite each other, so 1 is opposite 6.'),

            Q('Clocks, Calendars & Cubes', 'Three adjacent faces of a standard die show 1, 2 and 3. What is the sum of the numbers on the three hidden faces?',
                ['15', '12', '18', '14'], 0,
                'Total of all six faces = 21, so the hidden faces total 21 − (1 + 2 + 3) = 15.'),

            Q('Clocks, Calendars & Cubes', 'A standard die shows 5 on top and 3 facing you. Which number is on the face at the back?',
                ['4', '2', '6', '1'], 0,
                'The back face is opposite the front face, so it is 7 − 3 = 4.'),

            Q('Clocks, Calendars & Cubes', 'The numbers 1, 3 and 5 meet at one corner of a standard die. What is the product of the numbers on their three opposite faces?',
                ['48', '36', '24', '60'], 0,
                'The opposite faces are 6, 4 and 2, and 6 × 4 × 2 = 48.'),

            /* ---------- Cube nets, folding and spatial facts (96-100) ---------- */

            Q('Clocks, Calendars & Cubes', 'In a net of a cube, two squares lying in the same row with exactly one square between them become which faces after folding?',
                ['Opposite faces', 'Adjacent faces', 'The same face', 'Faces meeting at a corner'], 0,
                'Squares separated by one square in a straight line of a net always end up on opposite faces of the folded cube.'),

            Q('Clocks, Calendars & Cubes', 'In a net of a cube, two squares that share a common edge become:',
                ['Adjacent faces', 'Opposite faces', 'The same face', 'Parallel faces'], 0,
                'Squares sharing an edge in the net remain joined along that edge after folding, so they become adjacent faces.'),

            Q('Clocks, Calendars & Cubes', 'How many distinct nets can be folded to form a cube?',
                ['11', '6', '8', '12'], 0,
                'There are exactly 11 distinct hexomino nets of a cube, counting reflections and rotations as the same net.'),

            Q('Clocks, Calendars & Cubes', 'A cube has how many faces, edges and vertices respectively?',
                ['6, 12, 8', '6, 8, 12', '8, 12, 6', '12, 6, 8'], 0,
                'A cube has 6 square faces, 12 edges and 8 vertices, satisfying Euler\'s relation F + V − E = 6 + 8 − 12 = 2.'),

            Q('Clocks, Calendars & Cubes', 'What is the maximum number of faces of a cube that can be seen at one time from a single viewpoint?',
                ['3', '2', '4', '6'], 0,
                'From any external point at most the three faces meeting at the nearest corner are visible.')
        ]
    });
})();
