/* ===========================================================
   NIMCET Prep 2027 — Chapter test: Basic English Grammar
   100 original pattern-based questions covering every topic
   the official syllabus lists for this unit.
   =========================================================== */
(function () {
    const App = window.NIMCET;
    const Q = (topic, q, a, c, why) => ({ section: 'english', topic, q, a, c, why });

    App.registerChapterTest({
        section: 'english',
        unit: 'grammar',
        durationMin: 75,
        blurb: 'Subject-verb agreement, tenses, prepositions, articles, voice and reported speech across 100 questions — the syllabus names verbs, prepositions and articles specifically.',
        questions: [

            /* ---------- Subject-verb agreement (1-15) ---------- */

            Q('Basic English Grammar', 'Fill in the blank: Neither of the answers ____ correct.',
                ['is', 'are', 'were', 'have been'], 0,
                '"Neither" used as a pronoun is singular and takes a singular verb.'),

            Q('Basic English Grammar', 'Fill in the blank: The number of candidates appearing for NIMCET ____ increasing every year.',
                ['is', 'are', 'have been', 'were'], 0,
                '"The number of" is a singular subject; "a number of" is plural.'),

            Q('Basic English Grammar', 'Fill in the blank: A number of students ____ registered for the mock test.',
                ['have', 'has', 'is', 'was'], 0,
                '"A number of" means "many" and takes a plural verb.'),

            Q('Basic English Grammar', 'Fill in the blank: Each of the modules ____ a separate laboratory component.',
                ['has', 'have', 'are having', 'were having'], 0,
                '"Each of" + plural noun is followed by a singular verb.'),

            Q('Basic English Grammar', 'Fill in the blank: Every boy and every girl in the batch ____ been given a login ID.',
                ['has', 'have', 'were', 'are'], 0,
                'Subjects joined by "and" but preceded by "every" are treated as singular.'),

            Q('Basic English Grammar', 'Fill in the blank: One of my friends ____ selected for NIT Trichy.',
                ['was', 'were', 'have been', 'are'], 0,
                'In "one of + plural noun", the subject is "one", which is singular.'),

            Q('Basic English Grammar', 'Fill in the blank: There ____ several errors in the compiled program.',
                ['are', 'is', 'has been', 'was'], 0,
                'In "there is/are" sentences the verb agrees with the noun that follows it; "errors" is plural.'),

            Q('Basic English Grammar', 'Fill in the blank: Mathematics ____ my favourite subject.',
                ['is', 'are', 'were', 'have been'], 0,
                'Names of subjects ending in -ics look plural but are singular in number.'),

            Q('Basic English Grammar', 'Fill in the blank: The news of the results ____ broadcast at nine last night.',
                ['was', 'were', 'have been', 'are'], 0,
                '"News" is an uncountable singular noun despite the final -s.'),

            Q('Basic English Grammar', 'Fill in the blank: Bread and butter ____ a wholesome breakfast.',
                ['is', 'are', 'were', 'have been'], 0,
                'Two nouns joined by "and" that denote one single idea take a singular verb.'),

            Q('Basic English Grammar', 'Fill in the blank: Neither the professor nor the students ____ satisfied with the result.',
                ['were', 'was', 'has been', 'is'], 0,
                'With "neither...nor" the verb agrees with the nearer subject, here the plural "students".'),

            Q('Basic English Grammar', 'Fill in the blank: At present the herd of cattle ____ grazing in the meadow.',
                ['is', 'are', 'were', 'have been'], 0,
                'The head of the subject is the collective noun "herd", which is singular; "of cattle" only modifies it.'),

            Q('Basic English Grammar', 'Fill in the blank: Ten kilometres ____ a long distance to walk every day.',
                ['is', 'are', 'were', 'have been'], 0,
                'A plural expression of distance, weight or money taken as one unit takes a singular verb.'),

            Q('Basic English Grammar', 'Fill in the blank: None of the milk ____ been used so far.',
                ['has', 'have', 'are', 'were'], 0,
                'When "none" refers to an uncountable noun, the verb that follows is singular.'),

            Q('Basic English Grammar', 'Fill in the blank: The data collected by the research team ____ been verified twice.',
                ['have', 'has', 'is', 'was'], 0,
                'In formal written English "data" is the plural of "datum" and takes a plural verb.'),

            /* ---------- Correct forms of verbs (16-22) ---------- */

            Q('Basic English Grammar', 'Fill in the blank: He must ____ the assignment before Friday.',
                ['submit', 'submits', 'submitted', 'to submit'], 0,
                'A modal auxiliary is always followed by the bare infinitive (base form).'),

            Q('Basic English Grammar', 'Fill in the blank: She is used to ____ code late at night.',
                ['writing', 'write', 'written', 'wrote'], 0,
                'In "be used to", "to" is a preposition, so it is followed by a gerund.'),

            Q('Basic English Grammar', 'Fill in the blank: I would rather ____ the algorithm myself than copy it.',
                ['implement', 'implementing', 'to implement', 'implemented'], 0,
                '"Would rather" is followed by the bare infinitive.'),

            Q('Basic English Grammar', 'Fill in the blank: The professor made the students ____ the experiment once again.',
                ['repeat', 'to repeat', 'repeating', 'repeated'], 0,
                'The causative verb "make" in the active voice takes a bare infinitive.'),

            Q('Basic English Grammar', 'Fill in the blank: He denied ____ the source code from the internet.',
                ['copying', 'to copy', 'copy', 'to have copy'], 0,
                '"Deny" is followed by a gerund, never by an infinitive.'),

            Q('Basic English Grammar', 'Fill in the blank: They agreed ____ the deadline by one week.',
                ['to extend', 'extending', 'extend', 'extended'], 0,
                '"Agree" is followed by a to-infinitive.'),

            Q('Basic English Grammar', 'Fill in the blank: He did not ____ the letter yesterday.',
                ['post', 'posted', 'posting', 'posts'], 0,
                'After the auxiliary "did", the main verb is used in its bare base form.'),

            /* ---------- Tenses (23-35) ---------- */

            Q('Basic English Grammar', 'Fill in the blank: Water ____ at 100 degrees Celsius at sea level.',
                ['boils', 'is boiling', 'boiled', 'has boiled'], 0,
                'Universal truths are expressed in the simple present tense.'),

            Q('Basic English Grammar', 'Fill in the blank: Look! The server ____ down again.',
                ['is going', 'goes', 'went', 'has gone'], 0,
                'An action happening at this very moment takes the present continuous tense.'),

            Q('Basic English Grammar', 'Fill in the blank: She ____ in this college since 2019.',
                ['has been teaching', 'is teaching', 'teaches', 'was teaching'], 0,
                'An action that began in the past and still continues takes the present perfect continuous with "since".'),

            Q('Basic English Grammar', 'Fill in the blank: By the time we reached the laboratory, the demonstration ____.',
                ['had ended', 'has ended', 'ended', 'was ending'], 0,
                'The earlier of two past actions takes the past perfect tense.'),

            Q('Basic English Grammar', 'Fill in the blank: I shall meet you when he ____ back from Delhi.',
                ['comes', 'will come', 'will have come', 'came'], 0,
                'In a clause of time introduced by when, till, until or as soon as, the simple present replaces the future.'),

            Q('Basic English Grammar', 'Fill in the blank: He ____ for the interview when the call came.',
                ['was preparing', 'prepared', 'has prepared', 'is preparing'], 0,
                'The past continuous shows an action in progress when another past action interrupted it.'),

            Q('Basic English Grammar', 'Fill in the blank: They ____ for three hours before the power supply was restored.',
                ['had been waiting', 'have been waiting', 'were waiting', 'are waiting'], 0,
                'The past perfect continuous shows duration up to a point in the past.'),

            Q('Basic English Grammar', 'Fill in the blank: I ____ him only once so far.',
                ['have met', 'met', 'had met', 'meet'], 0,
                '"So far" refers to a period continuing up to now, so the present perfect is used.'),

            Q('Basic English Grammar', 'Fill in the blank: She ____ the assignment yesterday afternoon.',
                ['submitted', 'has submitted', 'had submitted', 'submits'], 0,
                'A finished action with a definite past time marker takes the simple past tense.'),

            Q('Basic English Grammar', 'Fill in the blank: This time next week we ____ our practical examination.',
                ['will be writing', 'will write', 'are writing', 'have written'], 0,
                'The future continuous describes an action that will be in progress at a stated future time.'),

            Q('Basic English Grammar', 'Fill in the blank: When I telephoned him, he ____ already left for the campus.',
                ['had', 'has', 'was', 'have'], 0,
                'The past perfect "had left" marks the action completed before another past action.'),

            Q('Basic English Grammar', 'Fill in the blank: She ____ working on this module since morning.',
                ['has been', 'is', 'was', 'had'], 0,
                'The present perfect continuous is used with "since" for an action continuing into the present.'),

            Q('Basic English Grammar', 'Fill in the blank: By next April he ____ in this department for ten years.',
                ['will have worked', 'will work', 'works', 'has worked'], 0,
                'The future perfect expresses an action completed by a specified future time.'),

            /* ---------- Conditionals and sequence of tenses (36-40) ---------- */

            Q('Basic English Grammar', 'Fill in the blank: If you heat ice, it ____.',
                ['melts', 'melted', 'would melt', 'had melted'], 0,
                'Zero conditional: "if + simple present, simple present" for scientific facts.'),

            Q('Basic English Grammar', 'Fill in the blank: If it rains tomorrow, the sports meet ____ postponed.',
                ['will be', 'would be', 'would have been', 'is being'], 0,
                'First conditional: "if + simple present, will + base form" for a likely future event.'),

            Q('Basic English Grammar', 'Fill in the blank: If I ____ you, I would revise the formulas first.',
                ['were', 'am', 'will be', 'had been'], 0,
                'Second conditional uses the subjunctive "were" for all persons in the if-clause.'),

            Q('Basic English Grammar', 'Fill in the blank: If she had studied harder, she ____ the test.',
                ['would have cleared', 'would clear', 'will clear', 'had cleared'], 0,
                'Third conditional: "if + past perfect, would have + past participle" for an unreal past.'),

            Q('Basic English Grammar', 'Fill in the blank: If I had taken the medicine last night, I ____ perfectly well now.',
                ['would be', 'would have been', 'will be', 'shall be'], 0,
                'Mixed conditional: a past condition with a present result takes "would" plus the base form.'),

            /* ---------- Prepositions (41-51) ---------- */

            Q('Basic English Grammar', 'Fill in the blank: She is very good ____ mathematics.',
                ['at', 'in', 'on', 'with'], 0,
                'The fixed collocation is "good at" a skill or subject.'),

            Q('Basic English Grammar', 'Fill in the blank: Your selection depends ____ your performance in the interview.',
                ['on', 'of', 'from', 'at'], 0,
                'The verb "depend" is always followed by the preposition "on".'),

            Q('Basic English Grammar', 'Fill in the blank: In quality this cloth is far superior ____ that one.',
                ['to', 'than', 'from', 'over'], 0,
                'Latin comparatives — superior, inferior, senior, junior and prior — take "to", never "than".'),

            Q('Basic English Grammar', 'Fill in the blank: He is capable ____ solving the toughest problems.',
                ['of', 'to', 'in', 'for'], 0,
                '"Capable" is followed by "of" plus a gerund.'),

            Q('Basic English Grammar', 'Fill in the blank: The examination will be held ____ 15 May.',
                ['on', 'in', 'at', 'since'], 0,
                '"On" is used with specific dates and days.'),

            Q('Basic English Grammar', 'Fill in the blank: The first lecture begins ____ 9 a.m.',
                ['at', 'on', 'in', 'from'], 0,
                '"At" is used with exact clock times.'),

            Q('Basic English Grammar', 'Fill in the blank: We have been living in this city ____ 2018.',
                ['since', 'for', 'from', 'by'], 0,
                '"Since" is used with a point of time; "for" is used with a period.'),

            Q('Basic English Grammar', 'Fill in the blank: I prefer tea ____ coffee in the morning.',
                ['to', 'than', 'from', 'by'], 0,
                'The verb "prefer" takes "to" when two things are compared.'),

            Q('Basic English Grammar', 'Fill in the blank: The library stands ____ the two hostels.',
                ['between', 'among', 'amid', 'within'], 0,
                '"Between" is used for two persons or things; "among" is used for more than two.'),

            Q('Basic English Grammar', 'Fill in the blank: He insisted ____ paying the entire bill himself.',
                ['on', 'for', 'to', 'at'], 0,
                'The verb "insist" is followed by "on" plus a gerund.'),

            Q('Basic English Grammar', 'Fill in the blank: Her elder sister is married ____ a software engineer.',
                ['to', 'with', 'by', 'for'], 0,
                'The idiom is "married to somebody".'),

            /* ---------- Articles (52-58) ---------- */

            Q('Basic English Grammar', 'Fill in the blank: He holds ____ M.Sc. degree in computer science.',
                ['an', 'a', 'the', 'no article'], 0,
                'The choice of a/an depends on sound: "M" is pronounced "em", a vowel sound.'),

            Q('Basic English Grammar', 'Fill in the blank: My cousin is ____ university student in Hyderabad.',
                ['a', 'an', 'the', 'no article'], 0,
                '"University" begins with the consonant sound "yoo", so "a" is used.'),

            Q('Basic English Grammar', 'Fill in the blank: It took him ____ hour to debug the program.',
                ['an', 'a', 'the', 'no article'], 0,
                'The "h" in "hour" is silent, so the word begins with a vowel sound.'),

            Q('Basic English Grammar', 'Fill in the blank: ____ Ganga is the longest river in India.',
                ['The', 'A', 'An', 'No article'], 0,
                'The definite article is used before the names of rivers.'),

            Q('Basic English Grammar', 'Choose the correct sentence:',
                ['Honesty is the best policy.', 'The honesty is the best policy.', 'An honesty is the best policy.', 'A honesty is the best policy.'], 0,
                'Abstract nouns used in a general sense take the zero article.'),

            Q('Basic English Grammar', 'Fill in the blank: A beggar approached us with ____ one-rupee coin in his hand.',
                ['a', 'an', 'the', 'no article'], 0,
                '"One" begins with the consonant sound "wun", so "a" is used.'),

            Q('Basic English Grammar', 'Fill in the blank: She is ____ best student in the class.',
                ['the', 'a', 'an', 'no article'], 0,
                'The definite article is used before a superlative degree.'),

            /* ---------- Pronouns (59-65) ---------- */

            Q('Basic English Grammar', 'Fill in the blank: Between you and ____, the paper was quite easy.',
                ['me', 'I', 'myself', 'mine'], 0,
                'A pronoun following a preposition must be in the objective case.'),

            Q('Basic English Grammar', 'Fill in the blank: The candidate ____ we selected has already joined.',
                ['whom', 'whose', 'which', 'what'], 0,
                '"Whom" is the objective form of the relative pronoun, here the object of "selected".'),

            Q('Basic English Grammar', 'Fill in the blank: Every boy must bring ____ own notebook to the class.',
                ['his', 'their', 'its', 'them'], 0,
                'A pronoun must agree with its antecedent, and "every boy" is singular.'),

            Q('Basic English Grammar', 'Fill in the blank: He hurt ____ while running for the bus.',
                ['himself', 'him', 'his', 'he'], 0,
                'When the subject and object are the same person, a reflexive pronoun is used.'),

            Q('Basic English Grammar', 'Fill in the blank: Rohit and ____ were selected for the final round.',
                ['I', 'me', 'myself', 'mine'], 0,
                'A pronoun used as part of the subject must be in the nominative case.'),

            Q('Basic English Grammar', 'Fill in the blank: The director gave the certificates to Anil and ____.',
                ['me', 'I', 'myself', 'mine'], 0,
                'A pronoun functioning as an indirect object takes the objective case.'),

            Q('Basic English Grammar', 'Choose the sentence in which the pronoun reference is free from ambiguity:',
                ['When the manager met the clerk, the manager was in a great hurry.', 'When the manager met the clerk, he was in a great hurry.', 'When the manager met the clerk, they was in a great hurry.', 'When the manager met the clerk, him was in a great hurry.'], 0,
                'A pronoun must point clearly to one antecedent; repeating the noun removes the ambiguity of "he".'),

            /* ---------- Adjectives and adverbs (66-72) ---------- */

            Q('Basic English Grammar', 'Fill in the blank: She sings ____ than her elder sister.',
                ['more sweetly', 'more sweet', 'sweeter', 'most sweetly'], 0,
                'The verb "sings" needs an adverb, and adverbs in -ly form the comparative with "more".'),

            Q('Basic English Grammar', 'Fill in the blank: He is the ____ intelligent of the two brothers.',
                ['more', 'most', 'much', 'very'], 0,
                'When only two things are compared, the comparative degree is used.'),

            Q('Basic English Grammar', 'Fill in the blank: This is the ____ manuscript in the college library.',
                ['oldest', 'older', 'more old', 'most old'], 0,
                'The superlative degree is used when more than two things are compared.'),

            Q('Basic English Grammar', 'Fill in the blank: He drives very ____ on the highway.',
                ['carefully', 'careful', 'carefulness', 'more careful'], 0,
                'An adverb, not an adjective, modifies a verb.'),

            Q('Basic English Grammar', 'Fill in the blank: The coffee in the canteen tastes ____.',
                ['good', 'well', 'nicely', 'greatly'], 0,
                'After a linking verb such as "taste", a predicative adjective is used, not an adverb.'),

            Q('Basic English Grammar', 'Fill in the blank: She has bought a ____ table for the drawing room.',
                ['beautiful small round wooden', 'wooden round small beautiful', 'small beautiful wooden round', 'round wooden beautiful small'], 0,
                'The normal order of adjectives is opinion, size, shape and then material.'),

            Q('Basic English Grammar', 'Choose the grammatically correct sentence:',
                ['This box is heavier than that one.', 'This box is more heavier than that one.', 'This box is most heavier than that one.', 'This box is heavier more than that one.'], 0,
                'A double comparative such as "more heavier" is incorrect; the -er ending alone forms the comparative.'),

            /* ---------- Active and passive voice (73-77) ---------- */

            Q('Basic English Grammar', 'Change into passive voice: "The teacher explained the theorem."',
                ['The theorem was explained by the teacher.', 'The theorem is explained by the teacher.', 'The theorem has been explained by the teacher.', 'The theorem was being explained by the teacher.'], 0,
                'Simple past active becomes "was/were + past participle" in the passive.'),

            Q('Basic English Grammar', 'Change into passive voice: "They are repairing the server."',
                ['The server is being repaired.', 'The server is repaired.', 'The server has been repaired.', 'The server was being repaired.'], 0,
                'Present continuous active becomes "is/are being + past participle".'),

            Q('Basic English Grammar', 'Change into passive voice: "Someone has stolen my laptop."',
                ['My laptop has been stolen.', 'My laptop is stolen.', 'My laptop was being stolen.', 'My laptop had been stolen.'], 0,
                'Present perfect active becomes "has/have been + past participle"; an indefinite agent is dropped.'),

            Q('Basic English Grammar', 'Change into passive voice: "Open the door."',
                ['Let the door be opened.', 'Let the door is opened.', 'Let the door opened.', 'Let the door to be opened.'], 0,
                'An imperative sentence is made passive with "Let + object + be + past participle".'),

            Q('Basic English Grammar', 'Change into passive voice: "Who wrote this program?"',
                ['By whom was this program written?', 'Who was this program written by him?', 'Whom wrote this program?', 'By who this program was written?'], 0,
                'In passive questions "who" becomes "by whom" and the auxiliary precedes the subject.'),

            /* ---------- Direct and indirect speech (78-82) ---------- */

            Q('Basic English Grammar', 'Choose the correct indirect form: He said, "I am busy today."',
                ['He said that he was busy that day.', 'He said that he is busy today.', 'He said that he was busy today.', 'He told that he was busy that day.'], 0,
                'The reporting verb in the past shifts the tense back and changes "today" to "that day".'),

            Q('Basic English Grammar', 'Choose the correct indirect form: She said to me, "Where do you live?"',
                ['She asked me where I lived.', 'She asked me where did I live.', 'She asked me where I live.', 'She said me where I lived.'], 0,
                'A reported question takes the statement word order and no question mark.'),

            Q('Basic English Grammar', 'Choose the correct indirect form: The teacher said, "Water boils at 100 degrees Celsius."',
                ['The teacher said that water boils at 100 degrees Celsius.', 'The teacher said that water boiled at 100 degrees Celsius.', 'The teacher said that water had boiled at 100 degrees Celsius.', 'The teacher told water boils at 100 degrees Celsius.'], 0,
                'A universal truth keeps its present tense even after a past reporting verb.'),

            Q('Basic English Grammar', 'Choose the correct indirect form: He said to her, "Please help me with the code."',
                ['He requested her to help him with the code.', 'He said her to help him with the code.', 'He requested her that she helps him with the code.', 'He told her please help him with the code.'], 0,
                'A polite imperative is reported with "requested + object + to-infinitive".'),

            Q('Basic English Grammar', 'Choose the correct indirect form: She said, "What a beautiful campus this is!"',
                ['She exclaimed that it was a very beautiful campus.', 'She exclaimed that what a beautiful campus it was.', 'She said that it is a very beautiful campus.', 'She told that the campus was beautiful.'], 0,
                'Exclamatory sentences are reported with "exclaimed that" and the exclamatory word is replaced by "very".'),

            /* ---------- Question tags (83-85) ---------- */

            Q('Basic English Grammar', 'Choose the correct question tag: You have submitted the form, ____',
                ["haven't you?", "didn't you?", "isn't it?", "have you?"], 0,
                'A positive statement takes a negative tag that repeats the same auxiliary and subject pronoun.'),

            Q('Basic English Grammar', 'Choose the correct question tag: Let us begin the test, ____',
                ['shall we?', 'will you?', "don't we?", 'shall us?'], 0,
                'A sentence beginning with "Let us" takes the tag "shall we".'),

            Q('Basic English Grammar', 'Choose the correct question tag: He hardly ever misses a class, ____',
                ['does he?', "doesn't he?", 'is he?', 'has he?'], 0,
                '"Hardly" carries a negative sense, so the tag must be positive.'),

            /* ---------- Conjunctions and correlatives (86-90) ---------- */

            Q('Basic English Grammar', 'Fill in the blank: Not only the syllabus ____ also the examination pattern has changed.',
                ['but', 'and', 'or', 'nor'], 0,
                'The correlative pair is "not only...but also".'),

            Q('Basic English Grammar', 'Fill in the blank: Neither the manual ____ the online guide explains this error.',
                ['nor', 'or', 'and', 'but'], 0,
                'The correlative pair is "neither...nor".'),

            Q('Basic English Grammar', 'Fill in the blank: Either you apologise ____ you leave the laboratory.',
                ['or', 'nor', 'and', 'but'], 0,
                'The correlative pair is "either...or".'),

            Q('Basic English Grammar', 'Fill in the blank: No sooner had he entered the hall ____ the bell rang.',
                ['than', 'when', 'then', 'that'], 0,
                '"No sooner" is always followed by "than".'),

            Q('Basic English Grammar', 'Fill in the blank: Hardly had she finished the code ____ the system crashed.',
                ['when', 'than', 'then', 'that'], 0,
                '"Hardly/Scarcely" is followed by "when", not "than".'),

            /* ---------- Modals (91-95) ---------- */

            Q('Basic English Grammar', 'Fill in the blank: You ____ wear a laboratory coat while handling chemicals; it is a rule.',
                ['must', 'may', 'might', 'could'], 0,
                '"Must" expresses obligation or compulsion.'),

            Q('Basic English Grammar', 'Fill in the blank: He ____ swim across the river when he was young.',
                ['could', 'can', 'may', 'must'], 0,
                '"Could" expresses a past ability.'),

            Q('Basic English Grammar', 'Fill in the blank: You ____ to respect the rules of the examination hall.',
                ['ought', 'should', 'must', 'need'], 0,
                '"Ought" is the only modal followed by "to" before the main verb.'),

            Q('Basic English Grammar', 'Fill in the blank: ____ I borrow your notes for a day, sir?',
                ['May', 'Will', 'Shall', 'Would'], 0,
                '"May" is used to ask for permission formally.'),

            Q('Basic English Grammar', 'Fill in the blank: You need not ____ about the result now.',
                ['worry', 'to worry', 'worrying', 'worried'], 0,
                '"Need not" behaves as a modal and takes the bare infinitive.'),

            /* ---------- Determiners and quantifiers (96-100) ---------- */

            Q('Basic English Grammar', 'Fill in the blank: He has ____ friends in the hostel, so he feels rather lonely.',
                ['few', 'a few', 'little', 'a little'], 0,
                '"Few" means hardly any and carries a negative sense.'),

            Q('Basic English Grammar', 'Fill in the blank: She has ____ money in her account, so she can pay the fee.',
                ['a little', 'little', 'a few', 'few'], 0,
                '"A little" means some, and is used with uncountable nouns in a positive sense.'),

            Q('Basic English Grammar', 'Fill in the blank: How ____ candidates appeared for the test this year?',
                ['many', 'much', 'a lot', 'little'], 0,
                '"Many" is used with countable nouns; "much" is used with uncountable nouns.'),

            Q('Basic English Grammar', 'Fill in the blank: I do not have ____ information about the cut-off marks.',
                ['any', 'some', 'many', 'few'], 0,
                '"Any" is used in negative sentences and questions; "some" is used in affirmatives.'),

            Q('Basic English Grammar', 'Fill in the blank: There is not ____ time left before the examination.',
                ['much', 'many', 'a few', 'few'], 0,
                '"Time" is uncountable, so it takes "much".')
        ]
    });
})();
