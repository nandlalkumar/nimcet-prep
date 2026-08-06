/* ===========================================================
   NIMCET Prep 2027 — Chapter test: Data Interpretation
   100 original pattern-based questions covering every topic
   the official syllabus lists for this unit.
   =========================================================== */
(function () {
    const App = window.NIMCET;
    const Q = (topic, q, a, c, why) => ({ section: 'reasoning', topic, q, a, c, why });

    App.registerChapterTest({
        section: 'reasoning',
        unit: 'datainterp',
        durationMin: 100,
        blurb: 'Tables, bar and line charts, pie charts and caselets across 100 questions — calculation-heavy, and really a test of percentage and ratio fluency.',
        questions: [

            /* ---------- Tabular data interpretation (1-20) ---------- */

            Q('Data Interpretation', 'The table shows units sold (in thousands) by two brands.<br><table class="data"><thead><tr><th>Year</th><th>A</th><th>B</th></tr></thead><tbody><tr><td>2023</td><td>120</td><td>180</td></tr><tr><td>2024</td><td>150</td><td>210</td></tr></tbody></table><br>The total number of units (in thousands) sold by brand A over the two years is:',
                ['270', '330', '390', '300'], 0,
                '120 + 150 = 270 thousand units.'),

            Q('Data Interpretation', 'The table shows production in lakh tonnes.<br><table class="data"><thead><tr><th>Year</th><th>Wheat</th><th>Rice</th></tr></thead><tbody><tr><td>2022</td><td>40</td><td>60</td></tr><tr><td>2023</td><td>50</td><td>70</td></tr><tr><td>2024</td><td>60</td><td>80</td></tr></tbody></table><br>The total rice production over the three years (in lakh tonnes) is:',
                ['210', '150', '360', '200'], 0,
                '60 + 70 + 80 = 210 lakh tonnes.'),

            Q('Data Interpretation', 'The table shows annual revenue (₹ crore) of four companies.<br><table class="data"><thead><tr><th>Company</th><th>P</th><th>Q</th><th>R</th><th>S</th></tr></thead><tbody><tr><td>Revenue</td><td>250</td><td>320</td><td>280</td><td>300</td></tr></tbody></table><br>The company with the highest revenue is:',
                ['Q', 'S', 'R', 'P'], 0,
                'Comparing 250, 320, 280 and 300, the largest value is 320 crore, which belongs to company Q.'),

            Q('Data Interpretation', 'The table shows the number of boys and girls in three schools.<br><table class="data"><thead><tr><th>School</th><th>Boys</th><th>Girls</th></tr></thead><tbody><tr><td>X</td><td>120</td><td>80</td></tr><tr><td>Y</td><td>150</td><td>100</td></tr><tr><td>Z</td><td>180</td><td>120</td></tr></tbody></table><br>The ratio of the total number of boys to the total number of girls is:',
                ['3 : 2', '2 : 3', '5 : 3', '4 : 3'], 0,
                'Boys = 120 + 150 + 180 = 450, girls = 80 + 100 + 120 = 300, so 450 : 300 = 3 : 2.'),

            Q('Data Interpretation', 'The table shows marks obtained by three students.<br><table class="data"><thead><tr><th>Student</th><th>Maths</th><th>Physics</th><th>Chemistry</th></tr></thead><tbody><tr><td>Amit</td><td>80</td><td>70</td><td>90</td></tr><tr><td>Bela</td><td>75</td><td>85</td><td>65</td></tr><tr><td>Charu</td><td>60</td><td>90</td><td>84</td></tr></tbody></table><br>The average marks obtained by Amit is:',
                ['80', '75', '85', '78'], 0,
                '(80 + 70 + 90) ÷ 3 = 240 ÷ 3 = 80.'),

            Q('Data Interpretation', 'The table shows sales (in ₹ lakh) in four cities.<br><table class="data"><thead><tr><th>City</th><th>2023</th><th>2024</th></tr></thead><tbody><tr><td>Delhi</td><td>400</td><td>500</td></tr><tr><td>Mumbai</td><td>500</td><td>600</td></tr><tr><td>Chennai</td><td>300</td><td>390</td></tr><tr><td>Kolkata</td><td>250</td><td>300</td></tr></tbody></table><br>The percentage increase in sales in Delhi from 2023 to 2024 is:',
                ['25%', '20%', '30%', '24%'], 0,
                'Increase = 500 − 400 = 100, so 100 ÷ 400 × 100 = 25%.'),

            Q('Data Interpretation', 'The table shows sales (in ₹ lakh) in four cities.<br><table class="data"><thead><tr><th>City</th><th>2023</th><th>2024</th></tr></thead><tbody><tr><td>Delhi</td><td>400</td><td>500</td></tr><tr><td>Mumbai</td><td>500</td><td>600</td></tr><tr><td>Chennai</td><td>300</td><td>390</td></tr><tr><td>Kolkata</td><td>250</td><td>300</td></tr></tbody></table><br>Which city recorded the highest percentage growth over the year?',
                ['Chennai', 'Delhi', 'Mumbai', 'Kolkata'], 0,
                'Growth rates are Delhi 100/400 = 25%, Mumbai 100/500 = 20%, Chennai 90/300 = 30%, Kolkata 50/250 = 20%. Chennai is highest.'),

            Q('Data Interpretation', 'The table shows a family\'s monthly expenses.<br><table class="data"><thead><tr><th>Head</th><th>Food</th><th>Rent</th><th>Education</th><th>Others</th></tr></thead><tbody><tr><td>Amount (₹)</td><td>12,000</td><td>9,000</td><td>6,000</td><td>3,000</td></tr></tbody></table><br>The share of Food in the total expenditure is:',
                ['40%', '30%', '35%', '45%'], 0,
                'Total = 12,000 + 9,000 + 6,000 + 3,000 = ₹30,000; 12,000 ÷ 30,000 × 100 = 40%.'),

            Q('Data Interpretation', 'The table shows the number of employees in three departments.<br><table class="data"><thead><tr><th>Dept</th><th>2020</th><th>2021</th><th>2022</th></tr></thead><tbody><tr><td>Sales</td><td>40</td><td>50</td><td>60</td></tr><tr><td>HR</td><td>20</td><td>25</td><td>30</td></tr><tr><td>IT</td><td>60</td><td>75</td><td>90</td></tr></tbody></table><br>The total number of employees in 2022 is:',
                ['180', '150', '120', '200'], 0,
                '60 + 30 + 90 = 180 employees.'),

            Q('Data Interpretation', 'The table shows applications received and candidates selected at three centres.<br><table class="data"><thead><tr><th>Centre</th><th>Received</th><th>Selected</th></tr></thead><tbody><tr><td>A</td><td>2,000</td><td>240</td></tr><tr><td>B</td><td>1,500</td><td>225</td></tr><tr><td>C</td><td>2,500</td><td>250</td></tr></tbody></table><br>The selection percentage at centre A is:',
                ['12%', '10%', '15%', '8%'], 0,
                '240 ÷ 2,000 × 100 = 12%.'),

            Q('Data Interpretation', 'The table shows monthly production (in units).<br><table class="data"><thead><tr><th>Month</th><th>Jan</th><th>Feb</th><th>Mar</th><th>Apr</th><th>May</th></tr></thead><tbody><tr><td>Units</td><td>250</td><td>300</td><td>420</td><td>380</td><td>320</td></tr></tbody></table><br>By how many units does the highest month exceed the second highest month?',
                ['40', '60', '100', '80'], 0,
                'Highest is March at 420 and second highest is April at 380, so the difference is 420 − 380 = 40 units.'),

            Q('Data Interpretation', 'The table shows exports and imports in ₹ crore.<br><table class="data"><thead><tr><th>Year</th><th>Exports</th><th>Imports</th></tr></thead><tbody><tr><td>2021</td><td>800</td><td>600</td></tr><tr><td>2022</td><td>950</td><td>700</td></tr><tr><td>2023</td><td>1,100</td><td>950</td></tr></tbody></table><br>In which year did exports exceed imports by the largest amount?',
                ['2022', '2021', '2023', 'Same in all three years'], 0,
                'Surpluses are 200, 250 and 150 crore respectively, so 2022 is the largest.'),

            Q('Data Interpretation', 'The table shows revenue and expenditure in ₹ crore.<br><table class="data"><thead><tr><th>Year</th><th>Revenue</th><th>Expenditure</th></tr></thead><tbody><tr><td>2023</td><td>600</td><td>450</td></tr><tr><td>2024</td><td>800</td><td>500</td></tr></tbody></table><br>The ratio of profit in 2023 to profit in 2024 is:',
                ['1 : 2', '2 : 1', '1 : 3', '3 : 4'], 0,
                'Profit 2023 = 600 − 450 = 150; profit 2024 = 800 − 500 = 300; ratio 150 : 300 = 1 : 2.'),

            Q('Data Interpretation', 'The table shows quarterly sales (in units) of three products.<br><table class="data"><thead><tr><th>Product</th><th>Q1</th><th>Q2</th><th>Q3</th><th>Q4</th></tr></thead><tbody><tr><td>A</td><td>100</td><td>140</td><td>120</td><td>160</td></tr><tr><td>B</td><td>120</td><td>160</td><td>140</td><td>180</td></tr><tr><td>C</td><td>90</td><td>110</td><td>130</td><td>150</td></tr></tbody></table><br>The average quarterly sale of product B is:',
                ['150', '140', '160', '145'], 0,
                '(120 + 160 + 140 + 180) ÷ 4 = 600 ÷ 4 = 150 units.'),

            Q('Data Interpretation', 'The table shows maximum marks and the percentage scored by a candidate.<br><table class="data"><thead><tr><th>Subject</th><th>Max marks</th><th>Scored</th></tr></thead><tbody><tr><td>Maths</td><td>100</td><td>85%</td></tr><tr><td>Physics</td><td>75</td><td>80%</td></tr><tr><td>Chemistry</td><td>50</td><td>90%</td></tr></tbody></table><br>The total marks obtained by the candidate is:',
                ['190', '195', '185', '200'], 0,
                '85% of 100 = 85, 80% of 75 = 60, 90% of 50 = 45; total = 85 + 60 + 45 = 190.'),

            Q('Data Interpretation', 'The table shows population and literates in a district.<br><table class="data"><thead><tr><th>District</th><th>Population</th><th>Literates</th></tr></thead><tbody><tr><td>Nalanda</td><td>8,00,000</td><td>6,00,000</td></tr></tbody></table><br>The literacy rate of the district is:',
                ['75%', '70%', '80%', '65%'], 0,
                '6,00,000 ÷ 8,00,000 × 100 = 75%.'),

            Q('Data Interpretation', 'The table shows books issued by three library branches.<br><table class="data"><thead><tr><th>Branch</th><th>2023</th><th>2024</th></tr></thead><tbody><tr><td>North</td><td>200</td><td>250</td></tr><tr><td>Central</td><td>300</td><td>350</td></tr><tr><td>South</td><td>500</td><td>600</td></tr></tbody></table><br>The percentage increase in the combined number of books issued from 2023 to 2024 is:',
                ['20%', '25%', '15%', '18%'], 0,
                'Totals are 1,000 and 1,200; increase = 200 ÷ 1,000 × 100 = 20%.'),

            Q('Data Interpretation', 'The table shows candidates appeared and qualified in three states.<br><table class="data"><thead><tr><th>State</th><th>Appeared</th><th>Qualified</th></tr></thead><tbody><tr><td>A</td><td>1,200</td><td>300</td></tr><tr><td>B</td><td>1,500</td><td>450</td></tr><tr><td>C</td><td>2,000</td><td>400</td></tr></tbody></table><br>Which state has the highest qualification rate?',
                ['B', 'A', 'C', 'A and C equally'], 0,
                'Rates are A 300/1,200 = 25%, B 450/1,500 = 30%, C 400/2,000 = 20%. B is highest.'),

            Q('Data Interpretation', 'The table shows the salary structure of an employee.<br><table class="data"><thead><tr><th>Component</th><th>Amount (₹)</th></tr></thead><tbody><tr><td>Basic</td><td>25,000</td></tr><tr><td>HRA</td><td>10,000</td></tr><tr><td>DA</td><td>7,500</td></tr></tbody></table><br>The total monthly salary is:',
                ['₹42,500', '₹40,000', '₹45,000', '₹41,500'], 0,
                '25,000 + 10,000 + 7,500 = ₹42,500.'),

            Q('Data Interpretation', 'The table shows vehicles sold by a dealer in a year.<br><table class="data"><thead><tr><th>Type</th><th>Cars</th><th>Bikes</th><th>Scooters</th><th>Trucks</th></tr></thead><tbody><tr><td>Number</td><td>4,500</td><td>12,000</td><td>7,500</td><td>1,000</td></tr></tbody></table><br>Cars account for what percentage of the total vehicles sold?',
                ['18%', '20%', '15%', '22%'], 0,
                'Total = 4,500 + 12,000 + 7,500 + 1,000 = 25,000; 4,500 ÷ 25,000 × 100 = 18%.'),

            /* ---------- Bar graph interpretation (21-32) ---------- */

            Q('Data Interpretation', 'A bar graph shows the annual sales of a firm (in ₹ lakh) as 40, 55, 70, 65 and 80 for the years 2020 to 2024 respectively. The total sales over the five years is:',
                ['₹310 lakh', '₹300 lakh', '₹320 lakh', '₹290 lakh'], 0,
                '40 + 55 + 70 + 65 + 80 = ₹310 lakh.'),

            Q('Data Interpretation', 'A bar graph shows the number of students enrolled in a coaching institute for five years as 300, 360, 420, 480 and 540. The average annual enrolment is:',
                ['420', '400', '450', '410'], 0,
                'Total = 2,100; average = 2,100 ÷ 5 = 420 students.'),

            Q('Data Interpretation', 'A grouped bar graph shows output (in tonnes) of two units.<br><table class="data"><thead><tr><th>Year</th><th>Unit A</th><th>Unit B</th></tr></thead><tbody><tr><td>2022</td><td>200</td><td>150</td></tr><tr><td>2023</td><td>250</td><td>200</td></tr><tr><td>2024</td><td>300</td><td>250</td></tr></tbody></table><br>The ratio of total output of Unit A to that of Unit B over the three years is:',
                ['5 : 4', '4 : 5', '3 : 2', '6 : 5'], 0,
                'Unit A total = 750, Unit B total = 600; 750 : 600 = 5 : 4.'),

            Q('Data Interpretation', 'A grouped bar graph shows that in 2024 a company\'s revenue was ₹900 crore and its total cost was ₹750 crore. The profit as a percentage of cost is:',
                ['20%', '25%', 'approximately 16.7%', '15%'], 0,
                'Profit = 900 − 750 = ₹150 crore; 150 ÷ 750 × 100 = 20%.'),

            Q('Data Interpretation', 'A bar graph shows zone-wise sales (in ₹ lakh) as North 350, South 420, East 280 and West 350. The share of the South zone in total sales is:',
                ['30%', '25%', '28%', '32%'], 0,
                'Total = 350 + 420 + 280 + 350 = 1,400; 420 ÷ 1,400 × 100 = 30%.'),

            Q('Data Interpretation', 'A bar graph shows four bars of heights 240, 300, 180 and 360 units. The tallest bar exceeds the shortest bar by:',
                ['100%', '50%', '80%', '120%'], 0,
                'Tallest = 360, shortest = 180; excess = 180, and 180 ÷ 180 × 100 = 100%.'),

            Q('Data Interpretation', 'A bar graph shows monthly rainfall (in mm) for six months as 60, 90, 150, 210, 120 and 90. The wettest month accounts for approximately what share of the total rainfall?',
                ['approximately 29%', 'approximately 25%', 'approximately 33%', 'approximately 21%'], 0,
                'Total = 720 mm; 210 ÷ 720 × 100 = 29.2%, i.e. about 29%.'),

            Q('Data Interpretation', 'A bar graph shows that a showroom sold 1,200 bikes in 2023 and 1,500 bikes in 2024. The percentage increase in bikes sold is:',
                ['25%', '20%', '30%', '15%'], 0,
                'Increase = 300; 300 ÷ 1,200 × 100 = 25%.'),

            Q('Data Interpretation', 'A grouped bar graph shows marks in two tests.<br><table class="data"><thead><tr><th>Student</th><th>Test 1</th><th>Test 2</th></tr></thead><tbody><tr><td>Ravi</td><td>60</td><td>75</td></tr><tr><td>Sita</td><td>70</td><td>95</td></tr><tr><td>Mohan</td><td>55</td><td>75</td></tr></tbody></table><br>Whose marks improved the most in absolute terms?',
                ['Sita', 'Mohan', 'Ravi', 'Ravi and Mohan equally'], 0,
                'Gains are Ravi 15, Sita 25 and Mohan 20, so Sita improved the most.'),

            Q('Data Interpretation', 'A bar graph shows exports in ₹ crore.<br><table class="data"><thead><tr><th>Year</th><th>2020</th><th>2021</th><th>2022</th><th>2023</th><th>2024</th></tr></thead><tbody><tr><td>Exports</td><td>500</td><td>600</td><td>750</td><td>900</td><td>1,250</td></tr></tbody></table><br>In how many years did exports exceed the five-year average?',
                ['2', '3', '1', '4'], 0,
                'Total = 4,000 so the average is 800 crore; only 900 and 1,250 exceed it, i.e. 2 years.'),

            Q('Data Interpretation', 'A bar graph shows that a firm employs 480 men and 320 women. By what percentage does the number of men exceed the number of women?',
                ['50%', '60%', '40%', 'approximately 33%'], 0,
                'Excess = 480 − 320 = 160; 160 ÷ 320 × 100 = 50%.'),

            Q('Data Interpretation', 'A bar graph shows quarterly profit (in ₹ lakh) as Q1 45, Q2 60, Q3 75 and Q4 120. The fourth quarter contributes what percentage of the annual profit?',
                ['40%', '35%', '45%', '30%'], 0,
                'Annual profit = 45 + 60 + 75 + 120 = ₹300 lakh; 120 ÷ 300 × 100 = 40%.'),

            /* ---------- Line chart / trend interpretation (33-42) ---------- */

            Q('Data Interpretation', 'A line chart shows a share price (in ₹) at month end as January 120, February 150, March 180, April 150, May 210 and June 240. The largest rise between two consecutive months occurred from:',
                ['April to May', 'February to March', 'May to June', 'January to February'], 0,
                'Successive changes are +30, +30, −30, +60 and +30, so the largest rise of ₹60 is from April to May.'),

            Q('Data Interpretation', 'A line chart shows daily footfall at a store.<br><table class="data"><thead><tr><th>Day</th><th>Mon</th><th>Tue</th><th>Wed</th><th>Thu</th><th>Fri</th><th>Sat</th><th>Sun</th></tr></thead><tbody><tr><td>Customers</td><td>200</td><td>240</td><td>180</td><td>300</td><td>360</td><td>420</td><td>300</td></tr></tbody></table><br>The total number of customers during the week is:',
                ['2,000', '1,900', '2,100', '1,950'], 0,
                '200 + 240 + 180 + 300 + 360 + 420 + 300 = 2,000 customers.'),

            Q('Data Interpretation', 'A line chart shows monthly website visitors (in thousands) for five months as 20, 25, 30, 24 and 36. The percentage decline from the third month to the fourth month is:',
                ['20%', '25%', '16%', '24%'], 0,
                'Fall = 30 − 24 = 6; 6 ÷ 30 × 100 = 20%.'),

            Q('Data Interpretation', 'A line chart shows annual sales (in ₹ lakh) from 2019 to 2024 as 50, 60, 72, 90, 81 and 108. The number of years in which sales fell compared with the previous year is:',
                ['1', '2', '0', '3'], 0,
                'The only fall is from 90 in 2022 to 81 in 2023, so exactly 1 year shows a decline.'),

            Q('Data Interpretation', 'A line chart shows annual production (in units) as 800, 850, 900, 950 and 1,000 for 2020 to 2024. The overall percentage growth from 2020 to 2024 is:',
                ['25%', '20%', '12.5%', '30%'], 0,
                'Growth = 1,000 − 800 = 200; 200 ÷ 800 × 100 = 25%.'),

            Q('Data Interpretation', 'A line chart plots revenue and expenditure in ₹ crore.<br><table class="data"><thead><tr><th>Year</th><th>Revenue</th><th>Expenditure</th></tr></thead><tbody><tr><td>2021</td><td>300</td><td>240</td></tr><tr><td>2022</td><td>400</td><td>320</td></tr><tr><td>2023</td><td>500</td><td>350</td></tr><tr><td>2024</td><td>600</td><td>480</td></tr></tbody></table><br>The year of maximum profit is:',
                ['2023', '2024', '2022', '2021'], 0,
                'Profits are 60, 80, 150 and 120 crore, so 2023 gives the maximum profit.'),

            Q('Data Interpretation', 'A line chart shows electricity consumption (in units) for five months as 240, 280, 320, 360 and 300. The average monthly consumption is:',
                ['300', '290', '310', '280'], 0,
                'Total = 1,500 units; 1,500 ÷ 5 = 300 units per month.'),

            Q('Data Interpretation', 'A line chart plots the prices (in ₹) of two products.<br><table class="data"><thead><tr><th>Year</th><th>X</th><th>Y</th></tr></thead><tbody><tr><td>2021</td><td>300</td><td>200</td></tr><tr><td>2022</td><td>360</td><td>240</td></tr><tr><td>2023</td><td>420</td><td>280</td></tr><tr><td>2024</td><td>450</td><td>300</td></tr></tbody></table><br>The ratio of the price of X to that of Y in 2024 is:',
                ['3 : 2', '2 : 3', '4 : 3', '5 : 3'], 0,
                '450 : 300 = 3 : 2.'),

            Q('Data Interpretation', 'A line chart shows subscribers (in lakh) as 12, 15, 18, 24 and 30 for 2020 to 2024. The percentage increase over the whole period is:',
                ['150%', '120%', '250%', '60%'], 0,
                'Increase = 30 − 12 = 18 lakh; 18 ÷ 12 × 100 = 150%.'),

            Q('Data Interpretation', 'A line chart shows passengers handled (in thousands) as 2021: 240, 2022: 300, 2023: 360 and 2024: 480. The 2022 figure is what percentage of the 2024 figure?',
                ['62.5%', '60%', '65%', '75%'], 0,
                '300 ÷ 480 × 100 = 62.5%.'),

            /* ---------- Pie chart and degree conversion ---------- */

            Q('Data Interpretation', 'A pie chart shows how a monthly budget of ₹36,000 is spent. The Food sector has a central angle of 120°. The amount spent on food is:',
                ['₹12,000', '₹10,000', '₹9,000', '₹15,000'], 0,
                '36,000 × 120 ÷ 360 = ₹12,000.'),

            Q('Data Interpretation', 'In a pie chart, a sector represents 25% of the total. Its central angle is:',
                ['90°', '60°', '120°', '75°'], 0,
                '25% of 360° = 0.25 × 360 = 90°.'),

            Q('Data Interpretation', 'In a pie chart, a sector has a central angle of 54°. The percentage it represents is:',
                ['15%', '18%', '12%', '20%'], 0,
                '54 ÷ 360 × 100 = 15%.'),

            Q('Data Interpretation', 'A pie chart shows total expenditure of ₹7,200 crore. A sector of 45° represents an expenditure of:',
                ['₹900 crore', '₹800 crore', '₹1,000 crore', '₹720 crore'], 0,
                '7,200 × 45 ÷ 360 = ₹900 crore.'),

            Q('Data Interpretation', 'In a pie chart, two sectors have central angles of 108° and 72°. The ratio of the quantities they represent is:',
                ['3 : 2', '2 : 3', '4 : 3', '3 : 4'], 0,
                '108 : 72 = 3 : 2.'),

            Q('Data Interpretation', 'A pie chart splits total sales as follows.<br><table class="data"><thead><tr><th>Segment</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th></tr></thead><tbody><tr><td>Share</td><td>30%</td><td>25%</td><td>20%</td><td>15%</td><td>10%</td></tr></tbody></table><br>The central angle of segment C is:',
                ['72°', '60°', '90°', '54°'], 0,
                '20% of 360° = 0.20 × 360 = 72°.'),

            Q('Data Interpretation', 'A pie chart shows 1,200 students distributed as Science 40%, Commerce 35% and Arts 25%. The number of Commerce students is:',
                ['420', '480', '300', '360'], 0,
                '35% of 1,200 = 0.35 × 1,200 = 420 students.'),

            Q('Data Interpretation', 'In a pie chart of household spending, Food is 30% and Travel is 10%. The Food sector exceeds the Travel sector by how many degrees?',
                ['72°', '36°', '108°', '90°'], 0,
                'The gap is 20% of the total, and 20% of 360° = 72°.'),

            Q('Data Interpretation', 'A pie chart divides an annual budget of ₹45 lakh, with Marketing taking 20%. The marketing budget is:',
                ['₹9 lakh', '₹8 lakh', '₹10 lakh', '₹7.5 lakh'], 0,
                '20% of 45 = ₹9 lakh.'),

            Q('Data Interpretation', 'A pie chart has four sectors, three of which measure 90°, 120° and 60°.<br><table class="data"><thead><tr><th>Sector</th><th>P</th><th>Q</th><th>R</th><th>S</th></tr></thead><tbody><tr><td>Angle</td><td>90°</td><td>120°</td><td>60°</td><td>?</td></tr></tbody></table><br>Sector S represents what percentage of the total?',
                ['25%', '30%', '20%', '35%'], 0,
                'Angle of S = 360 − (90 + 120 + 60) = 90°, and 90 ÷ 360 × 100 = 25%.'),

            Q('Data Interpretation', 'A pie chart distributes revenue of ₹60 crore among four products with central angles 144°, 90°, 72° and 54°. The revenue from the product with the 144° sector is:',
                ['₹24 crore', '₹20 crore', '₹15 crore', '₹18 crore'], 0,
                '60 × 144 ÷ 360 = ₹24 crore.'),

            Q('Data Interpretation', 'In a pie chart, a sector of 126° represents what percentage of the whole?',
                ['35%', '36%', '32%', '40%'], 0,
                '126 ÷ 360 × 100 = 35%.'),

            Q('Data Interpretation', 'A pie chart shows a town of 8,00,000 people as children 30%, adults 55% and senior citizens 15%. The number by which adults exceed children is:',
                ['2,00,000', '1,50,000', '2,50,000', '1,80,000'], 0,
                'The gap is 55% − 30% = 25% of 8,00,000 = 2,00,000 people.'),

            Q('Data Interpretation', 'A pie chart divides total expenses of ₹24,000 and the Education sector measures 75°. The amount spent on education is:',
                ['₹5,000', '₹4,800', '₹6,000', '₹4,500'], 0,
                '24,000 × 75 ÷ 360 = ₹5,000.'),

            /* ---------- Caselet and mixed data sets ---------- */

            Q('Data Interpretation', 'In a college of 900 students, 60% are boys. Of the boys 25% play cricket and of the girls 20% play cricket. The total number of students who play cricket is:',
                ['207', '200', '215', '198'], 0,
                'Boys = 540 and girls = 360; cricketers = 25% of 540 = 135 plus 20% of 360 = 72, giving 207.'),

            Q('Data Interpretation', 'A shopkeeper sold 1,200 garments in a month, of which 40% were shirts and 35% were trousers, the rest being jackets. The number of jackets sold is:',
                ['300', '360', '420', '280'], 0,
                'Jackets = 100% − 40% − 35% = 25% of 1,200 = 300.'),

            Q('Data Interpretation', 'In a survey of 500 families, 320 read newspaper A, 260 read newspaper B and 140 read both. The number of families that read at least one newspaper is:',
                ['440', '480', '420', '380'], 0,
                'n(A ∪ B) = 320 + 260 − 140 = 440 families.'),

            Q('Data Interpretation', 'A factory employs 750 workers, of whom 3/5 are skilled. One-third of the skilled workers are on the night shift. The number of skilled night-shift workers is:',
                ['150', '250', '180', '120'], 0,
                'Skilled workers = 3/5 × 750 = 450; night shift = 450 ÷ 3 = 150.'),

            Q('Data Interpretation', 'A person earning ₹60,000 a month spends 30% on rent, 25% on food and 15% on education and saves the rest. His monthly saving is:',
                ['₹18,000', '₹15,000', '₹20,000', '₹12,000'], 0,
                'Spending = 70%, so saving = 30% of 60,000 = ₹18,000.'),

            Q('Data Interpretation', 'Of 1,500 candidates in an examination, 60% qualified in Paper 1, 45% qualified in Paper 2 and 30% qualified in both. The number who qualified in neither paper is:',
                ['375', '300', '450', '225'], 0,
                'Qualified in at least one = 60 + 45 − 30 = 75%, so neither = 25% of 1,500 = 375 candidates.'),

            Q('Data Interpretation', 'A trader buys 800 kg of rice at ₹40 per kg and 1,200 kg at ₹50 per kg. The average cost per kg of the whole stock is:',
                ['₹46', '₹45', '₹44', '₹48'], 0,
                'Total cost = 32,000 + 60,000 = ₹92,000 for 2,000 kg, so 92,000 ÷ 2,000 = ₹46 per kg.'),

            Q('Data Interpretation', 'A town has 45,000 residents, of whom 40% are men, 25% are women and the rest are children. Children exceed women by:',
                ['4,500', '5,500', '3,500', '6,750'], 0,
                'Children = 35% and women = 25%, so the gap is 10% of 45,000 = 4,500.'),

            /* ---------- Percentage change, growth and percentage points (65-78) ---------- */

            Q('Data Interpretation', 'A company\'s sales rose from ₹250 crore to ₹300 crore. The percentage increase is:',
                ['20%', '25%', 'approximately 16.7%', '15%'], 0,
                'Increase = 50; 50 ÷ 250 × 100 = 20%.'),

            Q('Data Interpretation', 'Production fell from 1,200 units to 900 units. The percentage decrease is:',
                ['25%', '30%', 'approximately 33.3%', '20%'], 0,
                'Fall = 300; 300 ÷ 1,200 × 100 = 25%.'),

            Q('Data Interpretation', 'The turnover of a firm grew by 20% in one year and by a further 25% the next year. The overall growth over the two years is:',
                ['50%', '45%', '44%', '55%'], 0,
                'Taking 100 as the base, 100 → 120 → 150, so overall growth is 50%.'),

            Q('Data Interpretation', 'The price of a commodity rose by 10% and then fell by 10%. The net effect on the original price is:',
                ['a decrease of 1%', 'no change', 'an increase of 1%', 'a decrease of 2%'], 0,
                'From 100 the price goes to 110 and then to 99, a net fall of 1%.'),

            Q('Data Interpretation', 'A party\'s vote share moved from 32% to 41% between two elections. The change expressed in percentage points is:',
                ['9 percentage points', '28.1 percentage points', '9% of the votes polled', '13 percentage points'], 0,
                'A percentage point change is a simple subtraction: 41 − 32 = 9 percentage points.'),

            Q('Data Interpretation', 'A party\'s vote share moved from 32% to 41% between two elections. As a percentage increase over the earlier share, this is:',
                ['approximately 28%', 'exactly 9%', 'approximately 22%', 'approximately 41%'], 0,
                '9 ÷ 32 × 100 = 28.125%, i.e. about 28%.'),

            Q('Data Interpretation', 'Revenue of a firm was ₹400 crore in 2022, ₹500 crore in 2023 and ₹650 crore in 2024. The overall growth from 2022 to 2024 is:',
                ['62.5%', '60%', '65%', '50%'], 0,
                'Increase = 650 − 400 = 250; 250 ÷ 400 × 100 = 62.5%.'),

            Q('Data Interpretation', 'A firm\'s profit rose from ₹45 lakh to ₹63 lakh. The percentage increase is:',
                ['40%', '35%', 'approximately 28.6%', '45%'], 0,
                'Increase = 18; 18 ÷ 45 × 100 = 40%.'),

            Q('Data Interpretation', 'The user base of an app grew from 25 lakh to 40 lakh over two years. The total percentage growth is:',
                ['60%', '75%', '37.5%', '40%'], 0,
                'Growth = 15 lakh; 15 ÷ 25 × 100 = 60%.'),

            Q('Data Interpretation', 'A department\'s expenditure of ₹8,000 crore increased by 12.5% in the next year. The new expenditure is:',
                ['₹9,000 crore', '₹8,800 crore', '₹9,200 crore', '₹8,900 crore'], 0,
                '12.5% of 8,000 = 1,000, so the new figure is ₹9,000 crore.'),

            Q('Data Interpretation', 'After a 20% fall, the monthly sale of a product stands at 640 units. The sale before the fall was:',
                ['800 units', '768 units', '820 units', '850 units'], 0,
                '80% of the original = 640, so the original = 640 ÷ 0.8 = 800 units.'),

            Q('Data Interpretation', 'A city with a population of 2,50,000 grows at 8% per annum. Its population after two years is:',
                ['2,91,600', '2,90,000', '2,88,000', '3,00,000'], 0,
                '2,50,000 × 1.08 = 2,70,000 and 2,70,000 × 1.08 = 2,91,600.'),

            Q('Data Interpretation', 'Company X\'s revenue grew from ₹200 crore to ₹260 crore while Company Y\'s grew from ₹500 crore to ₹600 crore. X\'s growth rate exceeds Y\'s by:',
                ['10 percentage points', '50 percentage points', '10%', '5 percentage points'], 0,
                'X grew 60/200 = 30% and Y grew 100/500 = 20%, a gap of 10 percentage points.'),

            Q('Data Interpretation', 'A man\'s monthly income of ₹20,000 rises by 25% while his expenditure of ₹12,000 rises by 10%. The percentage increase in his saving is:',
                ['47.5%', '45%', '50%', '40%'], 0,
                'Old saving = ₹8,000; new saving = 25,000 − 13,200 = ₹11,800; increase = 3,800 ÷ 8,000 × 100 = 47.5%.'),

            /* ---------- Ratios and proportions from data (79-88) ---------- */

            Q('Data Interpretation', 'In a data set, the sales of item P are 240 units and of item Q are 400 units. The ratio of the sales of P to Q is:',
                ['3 : 5', '5 : 3', '2 : 5', '3 : 4'], 0,
                'Dividing both by 80 gives 240 : 400 = 3 : 5.'),

            Q('Data Interpretation', 'In a school of 800 students the ratio of boys to girls is 5 : 3. The number of girls is:',
                ['300', '320', '280', '350'], 0,
                'Total parts = 8, so one part = 100 and girls = 3 × 100 = 300.'),

            Q('Data Interpretation', 'A family\'s expenditure and income are in the ratio 3 : 5 and the monthly income is ₹45,000. The monthly saving is:',
                ['₹18,000', '₹27,000', '₹15,000', '₹20,000'], 0,
                'Expenditure = 3/5 × 45,000 = ₹27,000, so saving = 45,000 − 27,000 = ₹18,000.'),

            Q('Data Interpretation', 'Three divisions of a company earn ₹120 crore, ₹180 crore and ₹300 crore. Their revenues are in the ratio:',
                ['2 : 3 : 5', '1 : 2 : 3', '2 : 3 : 4', '3 : 4 : 5'], 0,
                'Dividing each by 60 gives 2 : 3 : 5.'),

            Q('Data Interpretation', 'In 2023 a country\'s exports were ₹750 crore and imports were ₹500 crore. The ratio of exports to imports is:',
                ['3 : 2', '2 : 3', '5 : 3', '4 : 3'], 0,
                'Dividing both by 250 gives 750 : 500 = 3 : 2.'),

            Q('Data Interpretation', 'In a pie chart, sector A is 40% and sector B is 16% of the total. The ratio of A to B is:',
                ['5 : 2', '2 : 5', '5 : 3', '8 : 5'], 0,
                '40 : 16 = 5 : 2 after dividing both by 8.'),

            Q('Data Interpretation', 'The production of a plant in two consecutive years is in the ratio 4 : 5 and the later year\'s output is 1,500 tonnes. The earlier year\'s output was:',
                ['1,200 tonnes', '1,250 tonnes', '1,000 tonnes', '1,350 tonnes'], 0,
                'One part = 1,500 ÷ 5 = 300, so the earlier output = 4 × 300 = 1,200 tonnes.'),

            Q('Data Interpretation', 'The profits of two firms are in the ratio 7 : 5 and differ by ₹40 lakh. Their combined profit is:',
                ['₹240 lakh', '₹200 lakh', '₹280 lakh', '₹120 lakh'], 0,
                'The difference of 2 parts is ₹40 lakh, so one part is ₹20 lakh and the total of 12 parts is ₹240 lakh.'),

            Q('Data Interpretation', 'Section A has 40 students with an average score of 60 and Section B has 20 students with an average score of 75. The ratio of the total scores of A to B is:',
                ['8 : 5', '5 : 8', '4 : 5', '3 : 2'], 0,
                'Totals are 40 × 60 = 2,400 and 20 × 75 = 1,500; 2,400 : 1,500 = 8 : 5.'),

            Q('Data Interpretation', 'A firm\'s sales were ₹96 lakh in 2022 and ₹144 lakh in 2023. The ratio of the two years\' sales is:',
                ['2 : 3', '3 : 2', '4 : 5', '3 : 4'], 0,
                'Dividing both by 48 gives 96 : 144 = 2 : 3.'),

            /* ---------- Averages from data sets (89-96) ---------- */

            Q('Data Interpretation', 'Four quarterly readings of a meter are 45, 60, 75 and 80. Their average is:',
                ['65', '60', '70', '62.5'], 0,
                'Total = 260; 260 ÷ 4 = 65.'),

            Q('Data Interpretation', 'Monthly sales over five months were 120, 150, 180, 140 and 160 units. The average monthly sale is:',
                ['150 units', '145 units', '155 units', '160 units'], 0,
                'Total = 750 units; 750 ÷ 5 = 150 units.'),

            Q('Data Interpretation', 'The average of five observations is 48. If a sixth observation of 60 is added, the new average is:',
                ['50', '52', '49', '54'], 0,
                'Old total = 240; new total = 300 over 6 observations, so the average is 50.'),

            Q('Data Interpretation', 'A factory produced 2,100 units over a week of 7 working days. Its average daily production is:',
                ['300 units', '350 units', '280 units', '250 units'], 0,
                '2,100 ÷ 7 = 300 units per day.'),

            Q('Data Interpretation', 'In a class of 30 students the average mark is 72. If the 20 boys average 78, the average mark of the 10 girls is:',
                ['60', '62', '65', '58'], 0,
                'Class total = 2,160 and boys total = 1,560, so girls total = 600 and their average is 600 ÷ 10 = 60.'),

            Q('Data Interpretation', 'Annual sales from 2020 to 2024 were 220, 260, 300, 340 and 380 units. The average annual sale is:',
                ['300 units', '310 units', '290 units', '320 units'], 0,
                'Total = 1,500 units; 1,500 ÷ 5 = 300 units.'),

            Q('Data Interpretation', 'A household spends on average ₹24,000 per month. Its total expenditure for the year is:',
                ['₹2,88,000', '₹2,40,000', '₹3,00,000', '₹2,64,000'], 0,
                '24,000 × 12 = ₹2,88,000.'),

            Q('Data Interpretation', 'Quarterly profits of a company were ₹32 lakh, ₹48 lakh, ₹56 lakh and ₹64 lakh.<br><table class="data"><thead><tr><th>Quarter</th><th>Q1</th><th>Q2</th><th>Q3</th><th>Q4</th></tr></thead><tbody><tr><td>Profit (₹ lakh)</td><td>32</td><td>48</td><td>56</td><td>64</td></tr></tbody></table><br>The average quarterly profit is:',
                ['₹50 lakh', '₹48 lakh', '₹52 lakh', '₹45 lakh'], 0,
                'Total = ₹200 lakh; 200 ÷ 4 = ₹50 lakh.'),

            /* ---------- Approximation techniques (97-100) ---------- */

            Q('Data Interpretation', 'The value of 4,896 ÷ 49 × 10 is:',
                ['approximately 1,000', 'approximately 900', 'approximately 1,200', 'approximately 800'], 0,
                'Round to 4,900 ÷ 49 = 100, and 100 × 10 = 1,000.'),

            Q('Data Interpretation', 'The value of 19.98% of 4,999 is:',
                ['approximately 1,000', 'approximately 950', 'approximately 1,100', 'approximately 800'], 0,
                'Treat it as 20% of 5,000 = 1,000.'),

            Q('Data Interpretation', 'The ratio 2,987 : 5,986 is closest to:',
                ['approximately 1 : 2', 'approximately 1 : 3', 'approximately 2 : 3', 'approximately 3 : 5'], 0,
                'Round to 3,000 : 6,000, which is 1 : 2.'),

            Q('Data Interpretation', 'Out of 4,998 candidates, 1,249 qualified. The qualification rate is:',
                ['approximately 25%', 'approximately 20%', 'approximately 30%', 'approximately 33%'], 0,
                'Round to 1,250 ÷ 5,000 × 100 = 25%.')
        ]
    });
})();
