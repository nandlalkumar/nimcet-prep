/* ===========================================================
   NIMCET Prep 2027 — Chapter test: Sentence Correction & Technical Writing
   100 original pattern-based questions covering every topic
   the official syllabus lists for this unit.
   =========================================================== */
(function () {
    const App = window.NIMCET;
    const Q = (topic, q, a, c, why) => ({ section: 'english', topic, q, a, c, why });

    App.registerChapterTest({
        section: 'english',
        unit: 'usage',
        durationMin: 85,
        blurb: 'Error spotting, sentence improvement, para jumbles, idioms and clear technical prose across 100 questions — the examiner always rewards the plainest correct sentence.',
        questions: [

            /* ---------- Spotting errors in sentences (1-22) ---------- */

            Q('Sentence Correction & Technical Writing', 'Identify the error: "Each of the modules were tested separately."',
                ['"were" should be "was"', '"modules" should be "module"', '"tested" should be "testing"', 'No error'], 0,
                '"Each" is singular, so the verb must be "was".'),

            Q('Sentence Correction & Technical Writing', 'Identify the error: "One of the students have not submitted the assignment."',
                ['"have" should be "has"', '"students" should be "student"', '"submitted" should be "submit"', 'No error'], 0,
                'In "one of the + plural noun", the subject is "one", which is singular, so the verb is "has".'),

            Q('Sentence Correction & Technical Writing', 'Identify the error: "He said that he will complete the project by Friday."',
                ['"will" should be "would"', '"said" should be "says"', '"complete" should be "completed"', 'No error'], 0,
                'Sequence of tenses: after a past reporting verb, "will" is backshifted to "would".'),

            Q('Sentence Correction & Technical Writing', 'Identify the error: "The program is compatible to the new operating system."',
                ['"to" should be "with"', '"compatible" should be "compatibility"', '"is" should be "was"', 'No error'], 0,
                'The fixed collocation is "compatible with", not "compatible to".'),

            Q('Sentence Correction & Technical Writing', 'Identify the error: "She is an university topper in computer science."',
                ['"an" should be "a"', '"topper" should be "topper of"', '"is" should be "was"', 'No error'], 0,
                'The article depends on sound, not spelling. "University" begins with the consonant sound /ju:/, so "a" is used.'),

            Q('Sentence Correction & Technical Writing', 'Identify the error: "Between you and I, the deadline is unrealistic."',
                ['"I" should be "me"', '"Between" should be "Among"', '"is" should be "was"', 'No error'], 0,
                'A preposition takes the objective case, so it must be "between you and me".'),

            Q('Sentence Correction & Technical Writing', 'Identify the error: "This algorithm is more faster than the earlier one."',
                ['"more faster" should be "faster"', '"than" should be "then"', '"algorithm" should be "algorithms"', 'No error'], 0,
                'Double comparative: "faster" is already comparative, so "more" is wrong.'),

            Q('Sentence Correction & Technical Writing', 'Identify the error: "Neither the manager nor the engineers were informed about the change."',
                ['No error', '"were" should be "was"', '"Neither" should be "Either"', '"nor" should be "or"'], 0,
                'With "neither ... nor", the verb agrees with the nearer subject "engineers", so "were" is correct.'),

            Q('Sentence Correction & Technical Writing', 'Identify the error: "The number of bugs reported in the last release were alarming."',
                ['"were" should be "was"', '"bugs" should be "bug"', '"reported" should be "reporting"', 'No error'], 0,
                '"The number of" always takes a singular verb; only "a number of" takes a plural verb.'),

            Q('Sentence Correction & Technical Writing', 'Identify the error: "Since 2019, the company has been developed mobile applications."',
                ['"developed" should be "developing"', '"Since" should be "For"', '"has" should be "have"', 'No error'], 0,
                'The present perfect continuous is "has been developing"; "has been developed" is passive and does not fit an object.'),

            Q('Sentence Correction & Technical Writing', 'Identify the error: "The students were divided in four groups."',
                ['"in" should be "into"', '"divided" should be "dividing"', '"were" should be "was"', 'No error'], 0,
                'Movement or separation into parts takes "into": divided into four groups.'),

            Q('Sentence Correction & Technical Writing', 'Identify the error: "Neither of the two solutions was acceptable to the client."',
                ['No error', '"was" should be "were"', '"Neither" should be "None"', '"the two" should be "two"'], 0,
                '"Neither" refers to two items and takes a singular verb, so the sentence is correct.'),

            Q('Sentence Correction & Technical Writing', 'Identify the error: "The manager asked Ravi and myself to prepare the report."',
                ['"myself" should be "me"', '"asked" should be "asks"', '"to prepare" should be "for preparing"', 'No error'], 0,
                'A reflexive pronoun is used only when the subject and object are the same person; the object here must be "me".'),

            Q('Sentence Correction & Technical Writing', 'Identify the error: "If I were the project lead, I would postpone the release."',
                ['No error', '"were" should be "was"', '"would" should be "will"', '"postpone" should be "postponed"'], 0,
                'This is a second conditional; the subjunctive "were" with "would" is correct.'),

            Q('Sentence Correction & Technical Writing', 'Identify the error: "He has been working here since five years."',
                ['"since" should be "for"', '"has" should be "have"', '"working" should be "worked"', 'No error'], 0,
                '"Since" marks a point of time; a period of time takes "for".'),

            Q('Sentence Correction & Technical Writing', 'Identify the error: "By the time we reached the lab, the demonstration already ended."',
                ['"already ended" should be "had already ended"', '"reached" should be "reach"', '"By the time" should be "Till the time"', 'No error'], 0,
                'The earlier of two past actions takes the past perfect.'),

            Q('Sentence Correction & Technical Writing', 'Identify the error: "The memory of this laptop is superior than that of the older model."',
                ['"than" should be "to"', '"superior" should be "superiour"', '"that of" should be "those of"', 'No error'], 0,
                'Latin comparatives such as superior, inferior, senior and prior are followed by "to", never "than".'),

            Q('Sentence Correction & Technical Writing', 'Identify the error: "Each of the four modules has its own test suite."',
                ['No error', '"has" should be "have"', '"its" should be "their"', '"Each" should be "Every"'], 0,
                '"Each" is singular and is correctly matched with "has" and "its".'),

            Q('Sentence Correction & Technical Writing', 'Identify the error: "She joined the college as a assistant professor last year."',
                ['"a" should be "an"', '"joined" should be "has joined"', '"as" should be "for"', 'No error'], 0,
                '"Assistant" begins with a vowel sound, so the article is "an".'),

            Q('Sentence Correction & Technical Writing', 'Identify the error: "Mathematics are my favourite subject."',
                ['"are" should be "is"', '"Mathematics" should be "Mathematic"', '"subject" should be "subjects"', 'No error'], 0,
                'Subjects such as mathematics, physics and economics are singular in spite of the final -s.'),

            Q('Sentence Correction & Technical Writing', 'Identify the error: "The list of approved vendors is available on the intranet."',
                ['No error', '"is" should be "are"', '"vendors" should be "vendor"', '"on" should be "in"'], 0,
                'The subject is "the list", which is singular; the prepositional phrase does not change the verb.'),

            Q('Sentence Correction & Technical Writing', 'Identify the error: "He insisted to pay the entire bill."',
                ['"to pay" should be "on paying"', '"insisted" should be "insists"', '"entire" should be "whole of"', 'No error'], 0,
                '"Insist" is followed by "on" plus a gerund, not by an infinitive.'),

            /* ---------- Sentence improvement (23-32) ---------- */

            Q('Sentence Correction & Technical Writing', 'Choose the best replacement for the underlined part: "The new interface is <u>more better</u> than the previous one."',
                ['better', 'more better', 'much more better', 'more good'], 0,
                '"Better" is already the comparative of "good"; adding "more" creates a double comparative.'),

            Q('Sentence Correction & Technical Writing', 'Choose the best replacement for the underlined part: "If he <u>would have</u> tested the code, the bug would not have appeared."',
                ['had', 'would have', 'has', 'will have'], 0,
                'In a third conditional, the if-clause takes the past perfect: "If he had tested ...".'),

            Q('Sentence Correction & Technical Writing', 'Choose the best replacement for the underlined part: "The manager, along with his team members, <u>are attending</u> the review."',
                ['is attending', 'are attending', 'have attended', 'were attending'], 0,
                'A phrase introduced by "along with" does not change the number of the subject "manager".'),

            Q('Sentence Correction & Technical Writing', 'Choose the best replacement for the underlined part: "Hardly had we deployed the build <u>than</u> the server crashed."',
                ['when', 'than', 'then', 'that'], 0,
                'The correlative pair is "hardly ... when"; only "no sooner" pairs with "than".'),

            Q('Sentence Correction & Technical Writing', 'Choose the best replacement for the underlined part: "He is one of the few engineers who <u>understands</u> kernel internals."',
                ['understand', 'understands', 'is understanding', 'has understood'], 0,
                'The relative pronoun "who" refers to the plural "engineers", so the verb is plural.'),

            Q('Sentence Correction & Technical Writing', 'Choose the best replacement for the underlined part: "No sooner did the release go live <u>when</u> complaints started pouring in."',
                ['than', 'when', 'then', 'as'], 0,
                'The fixed correlative is "no sooner ... than".'),

            Q('Sentence Correction & Technical Writing', 'Choose the best replacement for the underlined part: "The documentation is <u>very much unique</u> in its clarity."',
                ['unique', 'very much unique', 'more unique', 'most uniquest'], 0,
                '"Unique" is an absolute adjective and cannot be graded or compared.'),

            Q('Sentence Correction & Technical Writing', 'Choose the best replacement for the underlined part: "Neither the tester nor the developers <u>was</u> available for the call."',
                ['were', 'was', 'has been', 'is'], 0,
                'With "neither ... nor", the verb agrees with the nearer subject, the plural "developers".'),

            Q('Sentence Correction & Technical Writing', 'Choose the best replacement for the underlined part: "The team <u>has been working</u> on the migration since January."',
                ['No improvement', 'has been worked', 'is working', 'have been work'], 0,
                'An action that began in the past and continues takes the present perfect continuous, which is already used correctly.'),

            Q('Sentence Correction & Technical Writing', 'Choose the best replacement for the underlined part: "The senior developer explained me the design pattern."',
                ['explained the design pattern to me', 'explained me the design pattern', 'explained to me about the design pattern', 'explained me about the design pattern'], 0,
                '"Explain" cannot take an indirect object without "to": explain something to someone.'),

            /* ---------- Redundancy and wordiness (33-37) ---------- */

            Q('Sentence Correction & Technical Writing', 'Choose the sentence that is free from redundancy:',
                ['Please return the borrowed manual to the library.', 'Please return back the borrowed manual to the library.', 'Please return the borrowed manual back to the library again.', 'Please repeat again the return of the borrowed manual.'], 0,
                '"Return" already contains the idea of "back", so "return back" is redundant.'),

            Q('Sentence Correction & Technical Writing', 'In the sentence "The vendor offered a free gift with every purchase", the redundancy lies in:',
                ['"free gift" — a gift is by definition free', '"every purchase"', '"the vendor offered"', 'There is no redundancy'], 0,
                'A gift costs nothing, so "free" adds no information.'),

            Q('Sentence Correction & Technical Writing', 'Choose the most concise version:',
                ['Plan the release schedule carefully.', 'Do advance planning of the release schedule carefully in advance.', 'Carry out advance planning for the release schedule beforehand.', 'Make an advance plan in advance for the release schedule.'], 0,
                'All planning is done in advance, so "advance planning ... in advance" is doubly redundant.'),

            Q('Sentence Correction & Technical Writing', 'Which of the following expressions is redundant?',
                ['revert back', 'revert', 'reply', 'respond'], 0,
                '"Revert" already means to go back, so "revert back" repeats the idea.'),

            Q('Sentence Correction & Technical Writing', 'Choose the sentence that avoids wordiness:',
                ['The module failed because the input was empty.', 'The module failed due to the fact that the input was empty.', 'The reason why the module failed was because the input was empty.', 'Owing to the fact of an empty input, the module experienced a failure.'], 0,
                '"Due to the fact that" and "the reason ... was because" are padded ways of saying "because".'),

            /* ---------- Double comparatives and faulty comparison (38-41) ---------- */

            Q('Sentence Correction & Technical Writing', 'Choose the sentence in which the comparison is correctly framed:',
                ['The memory usage of Python is higher than that of C.', 'The memory usage of Python is higher than C.', 'The memory usage of Python is more higher than C.', 'The memory usage of Python is higher than of C.'], 0,
                'Like must be compared with like: usage with usage, which the pointer word "that of" supplies.'),

            Q('Sentence Correction & Technical Writing', 'Choose the grammatically correct sentence:',
                ['This laptop is costlier than any other laptop in the store.', 'This laptop is costlier than any laptop in the store.', 'This laptop is more costlier than any other laptop in the store.', 'This laptop is the costliest than all laptops in the store.'], 0,
                'When one member of a group is compared with the rest, "any other" is required; "any laptop" would absurdly include the laptop itself.'),

            Q('Sentence Correction & Technical Writing', 'Identify the error: "The second release was much more simpler to install."',
                ['"more simpler" should be "simpler"', '"much" should be "very"', '"to install" should be "for installing"', 'No error'], 0,
                'Double comparative: "simpler" is already comparative.'),

            Q('Sentence Correction & Technical Writing', 'Choose the sentence in which like is compared with like:',
                ['The salary of a data scientist is greater than that of a tester.', 'The salary of a data scientist is greater than a tester.', 'The salary of a data scientist is more greater than a tester.', 'The salary of a data scientist is greater to that of a tester.'], 0,
                'A salary must be compared with a salary, and "greater" takes "than".'),

            /* ---------- Misplaced and dangling modifiers (42-46) ---------- */

            Q('Sentence Correction & Technical Writing', 'Choose the sentence that contains no dangling modifier:',
                ['While testing the module, we found three memory leaks.', 'While testing the module, three memory leaks were found.', 'While testing the module, the memory leaks were obvious.', 'While testing the module, the report was written.'], 0,
                'The introductory participial phrase must describe the subject of the main clause; only "we" can do the testing.'),

            Q('Sentence Correction & Technical Writing', 'Identify the sentence in which the modifier is misplaced:',
                ['He almost fixed every bug reported in the sprint.', 'He fixed almost every bug reported in the sprint.', 'Almost every bug reported in the sprint was fixed by him.', 'He fixed nearly every bug reported in the sprint.'], 0,
                '"Almost fixed" modifies the verb and implies that no bug was actually fixed; "almost" must sit before "every".'),

            Q('Sentence Correction & Technical Writing', 'Choose the correct sentence:',
                ['Running the script as root, the administrator deleted the log files.', 'Running the script as root, the log files were deleted.', 'Running the script as root, deletion of the log files took place.', 'The log files, running the script as root, were deleted.'], 0,
                'Only a person can run a script, so the subject of the main clause must be "the administrator".'),

            Q('Sentence Correction & Technical Writing', 'Identify the error: "Wrapped in bubble wrap, the technician carried the server board."',
                ['The opening phrase wrongly modifies "the technician"', '"carried" should be "carries"', '"Wrapped" should be "Wrapping"', 'No error'], 0,
                'The board, not the technician, was wrapped; the modifier is attached to the wrong noun.'),

            Q('Sentence Correction & Technical Writing', 'Which sentence places "only" so that it means the script does nothing except copy the log files?',
                ['The script only copies the log files.', 'Only the script copies the log files.', 'The script copies only the log files.', 'The script copies the log files only.'], 0,
                '"Only" modifies whatever follows it; placed before the verb, it limits the action to copying.'),

            /* ---------- Parallel structure (47-50) ---------- */

            Q('Sentence Correction & Technical Writing', 'Choose the sentence with correct parallel structure:',
                ['The course covers designing, coding and testing.', 'The course covers designing, coding and to test.', 'The course covers design, to code and testing.', 'The course covers to design, coding and test.'], 0,
                'Items in a series must take the same grammatical form, here all gerunds.'),

            Q('Sentence Correction & Technical Writing', 'Identify the error: "She is responsible for writing the specification, reviewing the code and to deploy the build."',
                ['"to deploy" should be "deploying"', '"writing" should be "to write"', '"responsible for" should be "responsible of"', 'No error'], 0,
                'Parallelism: after "responsible for", every item in the list must be a gerund.'),

            Q('Sentence Correction & Technical Writing', 'Choose the sentence in which the correlative pair joins parallel structures:',
                ['He likes not only writing code but also documenting it.', 'He likes not only writing code but also to document it.', 'He likes not only to write code but also documenting it.', 'He not only likes writing code but also he documents it too.'], 0,
                'The structures joined by "not only ... but also" must match, here gerund with gerund.'),

            Q('Sentence Correction & Technical Writing', 'Identify the error: "The manual explains how to install the software, how to configure it and the running of the tests."',
                ['"the running of the tests" should be "how to run the tests"', '"explains" should be "explain"', '"how to install" should be "the installation of"', 'No error'], 0,
                'The third item breaks the parallel "how to + verb" pattern of the first two.'),

            /* ---------- Faulty pronoun reference (51-53) ---------- */

            Q('Sentence Correction & Technical Writing', 'Which sentence contains an ambiguous pronoun reference?',
                ['When Rahul met Arjun, he said the build had failed.', 'When Rahul met Arjun, Rahul said the build had failed.', 'Rahul told Arjun that the build had failed.', 'Arjun heard from Rahul that the build had failed.'], 0,
                '"He" could refer to either Rahul or Arjun, so the reference is ambiguous.'),

            Q('Sentence Correction & Technical Writing', 'Choose the sentence with a clear pronoun reference:',
                ['The server crashed because its cooling fan failed.', 'The server crashed because it failed.', 'The server crashed and it was because of it.', 'It crashed because its fan, which it has, failed.'], 0,
                'Every pronoun must have one obvious antecedent; only the first sentence provides it.'),

            Q('Sentence Correction & Technical Writing', 'Identify the error: "Ravi told his brother that he had been selected for the internship."',
                ['The pronoun "he" may refer either to Ravi or to his brother', '"told" should be "said"', '"had been" should be "has been"', 'No error'], 0,
                'Faulty pronoun reference: the antecedent of "he" is not determinable.'),

            /* ---------- Commonly confused word pairs (54-62) ---------- */

            Q('Sentence Correction & Technical Writing', 'Fill in the blank: "The router lost ___ configuration after the power cut."',
                ['its', "it's", "its'", 'it is'], 0,
                '"Its" is the possessive form; "it\'s" is the contraction of "it is".'),

            Q('Sentence Correction & Technical Writing', 'Fill in the blank: "The patch did not ___ the throughput of the system."',
                ['affect', 'effect', 'affects', 'effects'], 0,
                '"Affect" is the verb meaning to influence; "effect" is normally the noun meaning result.'),

            Q('Sentence Correction & Technical Writing', 'Fill in the blank: "There are ___ bugs in this release than in the last one."',
                ['fewer', 'less', 'lesser', 'least'], 0,
                '"Fewer" is used with countable nouns such as bugs; "less" is used with uncountable quantities.'),

            Q('Sentence Correction & Technical Writing', 'Fill in the blank: "The workload was distributed ___ the five team members."',
                ['among', 'between', 'within', 'along'], 0,
                '"Between" is used for two, "among" for more than two.'),

            Q('Sentence Correction & Technical Writing', 'Fill in the blank: "The candidate ___ we interviewed yesterday has accepted the offer."',
                ['whom', 'who', 'which', 'whose'], 0,
                'The pronoun is the object of "interviewed", so the objective form "whom" is required.'),

            Q('Sentence Correction & Technical Writing', 'Fill in the blank: "The technician asked us to ___ the cables along the wall."',
                ['lay', 'lie', 'lied', 'lain'], 0,
                '"Lay" is transitive and takes an object; "lie" is intransitive.'),

            Q('Sentence Correction & Technical Writing', 'Fill in the blank: "The ___ reason for the delay was a hardware failure."',
                ['principal', 'principle', 'principles', 'principled'], 0,
                '"Principal" as an adjective means chief; "principle" is a noun meaning a rule or truth.'),

            Q('Sentence Correction & Technical Writing', 'Choose the correctly written sentence:',
                ["It's the compiler's job to detect its own syntax errors.", "Its the compiler's job to detect it's own syntax errors.", "It's the compilers job to detect it's own syntax errors.", "Its' the compiler's job to detect its own syntax errors."], 0,
                '"It\'s" stands for "it is", the possessive of a singular noun takes an apostrophe plus s, and "its" is the possessive pronoun.'),

            Q('Sentence Correction & Technical Writing', 'Fill in the blank: "The two modules ___ each other perfectly."',
                ['complement', 'compliment', 'complementing', 'compliments'], 0,
                '"Complement" means to complete or go well with; "compliment" means to praise.'),

            /* ---------- Idioms and phrases (63-68) ---------- */

            Q('Sentence Correction & Technical Writing', 'In "The project manager decided to call off the meeting", the phrase "call off" means:',
                ['cancel', 'postpone', 'summon', 'shout at'], 0,
                'The phrasal verb "call off" means to cancel something already arranged.'),

            Q('Sentence Correction & Technical Writing', 'In "After the server crash, the team had to start from scratch", the idiom "from scratch" means:',
                ['from the very beginning', 'in a great hurry', 'with borrowed code', 'after a short break'], 0,
                '"From scratch" means starting afresh with nothing prepared beforehand.'),

            Q('Sentence Correction & Technical Writing', 'Complete the idiom: "The senior developer told the intern not to beat about the ___."',
                ['bush', 'tree', 'branch', 'point'], 0,
                'The idiom "beat about the bush" means to avoid coming to the main point.'),

            Q('Sentence Correction & Technical Writing', 'In "The tester was asked to keep an eye on the log files", the idiom means to:',
                ['watch them carefully', 'delete them regularly', 'ignore them completely', 'copy them quickly'], 0,
                '"Keep an eye on" means to watch or monitor something closely.'),

            Q('Sentence Correction & Technical Writing', 'Choose the sentence in which the idiom is used correctly:',
                ['The two teams finally buried the hatchet and resumed work.', 'The two teams finally buried the axe and resumed work.', 'The two teams finally dug the hatchet and resumed work.', 'The two teams finally buried the hatchet in the ground and resumed work.'], 0,
                'The idiom "bury the hatchet" means to end a quarrel; its wording cannot be altered or expanded.'),

            Q('Sentence Correction & Technical Writing', 'In "The new framework has really caught on among web developers", the phrase "caught on" means:',
                ['become popular', 'been discontinued', 'been criticised', 'become expensive'], 0,
                'The phrasal verb "catch on" means to become widely accepted or fashionable.'),

            /* ---------- Sentence rearrangement (69-74) ---------- */

            Q('Sentence Correction & Technical Writing', 'Rearrange P, Q, R and S to form a coherent paragraph: P: it converts the entire source program into machine code at once. Q: A compiler is a system program. R: An interpreter, in contrast, translates and executes the program line by line. S: The object file produced in this way can be executed any number of times.',
                ['QPSR', 'QSPR', 'PQRS', 'SQPR'], 0,
                'Q defines the term, P states what it does, S follows up on the object file produced by P, and R closes with the contrast.'),

            Q('Sentence Correction & Technical Writing', 'Rearrange P, Q, R and S to form a coherent paragraph: P: Later, it was standardised by ANSI in 1989. Q: C was developed by Dennis Ritchie at Bell Labs. R: This standard version is popularly called ANSI C. S: It was originally created to rewrite the UNIX operating system.',
                ['QSPR', 'QPSR', 'SQPR', 'PQRS'], 0,
                'Q introduces the language, S gives the original purpose, P moves to standardisation and R names that standard.'),

            Q('Sentence Correction & Technical Writing', 'Rearrange P, Q, R and S to form a coherent paragraph: P: Testing therefore begins as soon as the first module is ready. Q: Software defects are cheapest to fix when they are found early. R: The cost rises sharply once the product reaches the customer. S: Late detection, on the other hand, forces expensive rework.',
                ['QSRP', 'QRSP', 'SQRP', 'PQRS'], 0,
                'Q states the principle, S gives the contrast, R extends the contrast to its extreme and P draws the conclusion signalled by "therefore".'),

            Q('Sentence Correction & Technical Writing', 'Rearrange P, Q, R and S to form a coherent paragraph: P: Each of them holds a copy of the same data. Q: A distributed database stores information on several machines. R: Consistency protocols keep these copies in agreement. S: Users, however, see a single logical database.',
                ['QPRS', 'QSPR', 'PQRS', 'SQRP'], 0,
                'Q introduces the system, P explains the machines mentioned in Q, R deals with the copies mentioned in P and S gives the closing contrast.'),

            Q('Sentence Correction & Technical Writing', 'Rearrange P, Q, R and S to form a coherent paragraph: P: The first electronic computers filled entire rooms. Q: Today a smartphone carries more computing power than all of them together. R: Transistors then replaced the bulky vacuum tubes. S: They used thousands of vacuum tubes and consumed enormous power.',
                ['PSRQ', 'PRSQ', 'SPRQ', 'QPSR'], 0,
                'P opens the account, S elaborates on those machines, R marks the next stage signalled by "then", and Q closes with the present day.'),

            Q('Sentence Correction & Technical Writing', 'Rearrange P, Q, R and S to form a coherent paragraph: P: A good user manual answers that question first. Q: Every reader of a technical document arrives with one question. R: Only then does it describe the advanced options. S: That question is simply, "What must I do next?"',
                ['QSPR', 'QPSR', 'SQPR', 'PQRS'], 0,
                'Q raises the question, S states it, P says the manual answers it first and R gives what follows, signalled by "only then".'),

            /* ---------- Fill in the blanks (75-81) ---------- */

            Q('Sentence Correction & Technical Writing', 'Fill in the blank: "The compiler ___ an error message when it encounters an undeclared variable."',
                ['generates', 'generate', 'generating', 'to generate'], 0,
                'The singular subject "compiler" takes the singular present-tense verb "generates".'),

            Q('Sentence Correction & Technical Writing', 'Fill in the blanks: "___ the documentation was clear, the users still ___ difficulty in installing the package."',
                ['Although / faced', 'Because / faced', 'Although / face', 'Since / faces'], 0,
                'The contrast between clarity and difficulty needs "although", and the past narrative needs "faced".'),

            Q('Sentence Correction & Technical Writing', 'Fill in the blanks: "The engineer was commended ___ his prompt response ___ the outage."',
                ['for / to', 'on / for', 'for / for', 'to / on'], 0,
                'The fixed collocations are "commended for" and "response to".'),

            Q('Sentence Correction & Technical Writing', 'Fill in the blanks: "Neither the report ___ the annexures ___ been signed."',
                ['nor / have', 'or / have', 'nor / has', 'nor / having'], 0,
                '"Neither" pairs with "nor", and the verb agrees with the nearer plural subject "annexures".'),

            Q('Sentence Correction & Technical Writing', 'Fill in the blanks: "The team worked ___ the night ___ meet the deadline."',
                ['through / to', 'across / to', 'along / to', 'through / for'], 0,
                '"Work through the night" is the idiom, and purpose is expressed by the infinitive "to meet".'),

            Q('Sentence Correction & Technical Writing', 'Fill in the blanks: "Hardly ___ the presentation begun ___ the projector failed."',
                ['had / when', 'has / than', 'had / than', 'did / when'], 0,
                'After the inverted "hardly", the past perfect is used and the clause is completed by "when".'),

            Q('Sentence Correction & Technical Writing', 'Fill in the blanks: "The senior architect insisted ___ a formal review ___ every design change."',
                ['on / for', 'for / on', 'in / of', 'at / to'], 0,
                '"Insist on" is fixed, and "a review for every change" states the purpose correctly.'),

            /* ---------- Punctuation (82-86) ---------- */

            Q('Sentence Correction & Technical Writing', 'Which sentence contains a comma splice?',
                ['The build failed, the logs were not saved.', 'The build failed; the logs were not saved.', 'The build failed, and the logs were not saved.', 'Because the build failed, the logs were not saved.'], 0,
                'Two independent clauses cannot be joined by a comma alone; a semicolon or a conjunction is needed.'),

            Q('Sentence Correction & Technical Writing', 'Choose the correctly punctuated sentence:',
                ['The lab has three servers: one for testing, one for staging and one for production.', 'The lab has three servers, one for testing; one for staging; and one for production.', 'The lab has three servers; one for testing, one for staging and one for production.', 'The lab has three servers: one for testing; one for staging, and one for production.'], 0,
                'A colon introduces the list, and simple list items are separated by commas.'),

            Q('Sentence Correction & Technical Writing', 'Choose the sentence in which the apostrophe is used correctly:',
                ["The developers' laptops were upgraded last week.", 'The developers laptops were upgraded last week.', "The developer's laptops' were upgraded last week.", "The developers's laptops were upgraded last week."], 0,
                'A regular plural noun forms the possessive by adding only an apostrophe after the s.'),

            Q('Sentence Correction & Technical Writing', 'Choose the sentence that uses the semicolon correctly:',
                ['The patch was released on Monday; the hotfix followed on Tuesday.', 'The patch was released on Monday; and the hotfix followed on Tuesday.', 'The patch was released on Monday; because the hotfix was ready.', 'The patch; released on Monday; fixed the crash.'], 0,
                'A semicolon joins two independent clauses without a conjunction.'),

            Q('Sentence Correction & Technical Writing', 'Choose the sentence in which the colon is used correctly:',
                ['The kit contains the following items: a cable, an adapter and a manual.', 'The kit contains: a cable, an adapter and a manual.', 'The kit contains the following items; a cable, an adapter and a manual.', 'The kit contains, the following items: a cable, an adapter and a manual.'], 0,
                'A colon must follow a complete independent clause, and no comma separates a verb from its object.'),

            /* ---------- Technical writing conventions (87-100) ---------- */

            Q('Sentence Correction & Technical Writing', 'Choose the clearest technical sentence:',
                ['The scheduler assigns each task a priority.', 'A priority is assigned to each task by the scheduler.', 'Each task is being assigned a priority by the scheduler.', 'The assignment of a priority to each task is performed by the scheduler.'], 0,
                'Technical writing prefers the active voice with the doer as the subject and a strong verb.'),

            Q('Sentence Correction & Technical Writing', 'Choose the clearest instruction for a user guide:',
                ['Press Enter to save the file.', 'The Enter key may be pressed in order that the file gets saved.', 'Saving of the file is done by pressing Enter.', 'It is to be noted that Enter is the key for the saving of files.'], 0,
                'Instructions are written as short imperative commands, action first.'),

            Q('Sentence Correction & Technical Writing', 'Choose the sentence that avoids unnecessary jargon:',
                ['We will simplify the login screen.', 'We will leverage a paradigm shift to optimise the login screen experience.', 'We will action a holistic re-imagination of login screen touchpoints.', 'We will operationalise synergies in the login screen domain.'], 0,
                'Plain words carry the meaning; buzzwords add length without adding information.'),

            Q('Sentence Correction & Technical Writing', 'Which instruction is free from ambiguity?',
                ['Delete the temporary files before you restart the server.', 'Delete the temporary files and restart the server before you do that.', 'Before restarting, files that are temporary may be deleted or not.', 'The temporary files should possibly be deleted when the server is restarted.'], 0,
                'A clear instruction states one action and one unambiguous order of steps.'),

            Q('Sentence Correction & Technical Writing', 'Choose the most precise sentence for a performance report:',
                ['The query returns results in about 200 milliseconds.', 'The query returns results very fast.', 'The query is quite quick in returning results.', 'The query returns results in no time at all.'], 0,
                'Technical writing replaces vague qualifiers with measurable quantities.'),

            Q('Sentence Correction & Technical Writing', 'A manual refers to the same control as a "button" in one paragraph, a "key" in the next and a "switch" in the third. This violates the principle of:',
                ['consistency of terminology', 'parallel structure', 'subject-verb agreement', 'preference for the active voice'], 0,
                'One concept must be given one name throughout a technical document.'),

            Q('Sentence Correction & Technical Writing', 'In technical writing, an abbreviation such as API should normally be:',
                ['expanded in full the first time it is used', 'expanded every single time it appears', 'left unexpanded, since all readers are experts', 'expanded only in the final paragraph'], 0,
                'Terms and abbreviations are defined at first use so that the reader is never left guessing.'),

            Q('Sentence Correction & Technical Writing', 'Choose the clearest sentence for a configuration step:',
                ['Enter the port number in the field marked Port.', 'The number of the port is to be entered in the field which has been marked as Port.', 'Entry of the port number into the Port-marked field is required.', 'The Port field is where the entering of the port number happens.'], 0,
                'A direct imperative with concrete nouns is shorter and less ambiguous than a nominalised passive.'),

            Q('Sentence Correction & Technical Writing', 'Which sentence is written in the preferred active voice?',
                ['The system logs every failed login attempt.', 'Every failed login attempt is logged by the system.', 'Logging of every failed login attempt is done by the system.', 'It is logged by the system whenever a login attempt fails.'], 0,
                'The active voice names the actor first and uses fewer words.'),

            Q('Sentence Correction & Technical Writing', 'Choose the clearest step for a user guide:',
                ['Click Save, then close the window.', 'The window should be closed after Save has been clicked by the user.', 'Closing of the window follows the clicking of Save.', 'Save is to be clicked prior to the closing of the said window.'], 0,
                'Steps are stated in the order in which they are performed, in the imperative mood.'),

            Q('Sentence Correction & Technical Writing', 'Which instruction avoids an ambiguous pronoun?',
                ['Copy the configuration file to the backup folder and rename the copy.', 'Copy the configuration file to the backup folder and rename it.', 'Copy it to the backup folder and rename the file.', 'The file should be copied and it renamed thereafter.'], 0,
                'In an instruction, "it" may point to either file; naming the object removes the doubt.'),

            Q('Sentence Correction & Technical Writing', 'Choose the most concise sentence:',
                ['The service restarts automatically after a crash.', 'In the event of a crash occurring, the service will restart itself automatically on its own.', 'After the occurrence of a crash, an automatic restart of the service takes place.', 'Should a crash happen, the service has the capability of restarting automatically.'], 0,
                'Nominalisations such as "the occurrence of" and padding such as "on its own" should be cut.'),

            Q('Sentence Correction & Technical Writing', 'Which word is preferable in plain technical English?',
                ['use', 'utilise', 'operationalise', 'leverage'], 0,
                'Plain-language guidelines favour the short common word over its longer formal substitute.'),

            Q('Sentence Correction & Technical Writing', 'Choose the clearest warning message for a user interface:',
                ['Deleting this record cannot be undone.', 'This record, once deleted, may possibly not be capable of being restored.', 'Deletion of this record is not something that is reversible in nature.', 'The undoing of the deletion of this record is not going to be possible.'], 0,
                'A warning must be short, definite and free of hedging or nominalisation.')
        ]
    });
})();
