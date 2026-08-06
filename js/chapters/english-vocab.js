/* ===========================================================
   NIMCET Prep 2027 — Chapter test: Vocabulary & Word Power
   100 original pattern-based questions covering every topic
   the official syllabus lists for this unit.
   =========================================================== */
(function () {
    const App = window.NIMCET;
    const Q = (topic, q, a, c, why) => ({ section: 'english', topic, q, a, c, why });

    App.registerChapterTest({
        section: 'english',
        unit: 'vocab',
        durationMin: 70,
        blurb: 'Synonyms, antonyms, one-word substitutions, confused pairs, idioms and word roots across 100 questions — pure recall, and the cheapest marks in the whole paper.',
        questions: [

            /* ---------- Synonyms (1-20) ---------- */

            Q('Vocabulary & Word Power', 'Choose the synonym of CANDID:',
                ['Frank', 'Secretive', 'Rude', 'Cautious'], 0,
                'Candid means open and straightforward in speech.'),

            Q('Vocabulary & Word Power', 'Choose the word most similar in meaning to ABATE:',
                ['Subside', 'Intensify', 'Postpone', 'Confuse'], 0,
                'To abate is to become less intense or widespread; the storm abated.'),

            Q('Vocabulary & Word Power', 'Choose the word most similar in meaning to TENACIOUS:',
                ['Persistent', 'Fragile', 'Careless', 'Generous'], 0,
                'Tenacious means holding firmly to a purpose and refusing to give up.'),

            Q('Vocabulary & Word Power', 'Choose the word most similar in meaning to FRUGAL:',
                ['Thrifty', 'Extravagant', 'Hostile', 'Talkative'], 0,
                'Frugal means sparing in the use of money or resources.'),

            Q('Vocabulary & Word Power', 'Choose the word most similar in meaning to PLACID:',
                ['Calm', 'Turbulent', 'Bitter', 'Curious'], 0,
                'Placid means peacefully calm and untroubled.'),

            Q('Vocabulary & Word Power', 'Choose the word most similar in meaning to AUGMENT:',
                ['Increase', 'Diminish', 'Conceal', 'Delay'], 0,
                'To augment is to make something greater by adding to it.'),

            Q('Vocabulary & Word Power', 'Choose the word most similar in meaning to LETHARGIC:',
                ['Sluggish', 'Energetic', 'Truthful', 'Fragrant'], 0,
                'Lethargic means lacking energy and enthusiasm; slow and drowsy.'),

            Q('Vocabulary & Word Power', 'Choose the word most similar in meaning to INTREPID:',
                ['Fearless', 'Timid', 'Wealthy', 'Clumsy'], 0,
                'Intrepid means showing no fear of danger; boldly adventurous.'),

            Q('Vocabulary & Word Power', 'Choose the word most similar in meaning to CORROBORATE:',
                ['Confirm', 'Contradict', 'Postpone', 'Translate'], 0,
                'To corroborate is to support a statement with fresh evidence.'),

            Q('Vocabulary & Word Power', 'Choose the word most similar in meaning to GARRULOUS:',
                ['Talkative', 'Reserved', 'Wealthy', 'Rude'], 0,
                'Garrulous means excessively talkative, especially on trivial matters.'),

            Q('Vocabulary & Word Power', 'Choose the word most similar in meaning to PRUDENT:',
                ['Sensible', 'Reckless', 'Impolite', 'Wealthy'], 0,
                'Prudent means acting with care and forethought about the future.'),

            Q('Vocabulary & Word Power', 'Choose the word most similar in meaning to AFFLUENT:',
                ['Wealthy', 'Impoverished', 'Fluent', 'Aggressive'], 0,
                'Affluent means having a great deal of money; well off.'),

            Q('Vocabulary & Word Power', 'Choose the word most similar in meaning to ALLEVIATE:',
                ['Relieve', 'Aggravate', 'Accuse', 'Elevate'], 0,
                'To alleviate is to make suffering or a problem less severe.'),

            Q('Vocabulary & Word Power', 'Choose the word most similar in meaning to PERTINENT:',
                ['Relevant', 'Irrelevant', 'Persistent', 'Impolite'], 0,
                'Pertinent means relevant to the matter being considered.'),

            Q('Vocabulary & Word Power', 'Choose the word most similar in meaning to SCRUTINY:',
                ['Close examination', 'Casual glance', 'Public praise', 'Formal apology'], 0,
                'Scrutiny is critical observation or careful, detailed examination.'),

            Q('Vocabulary & Word Power', 'Choose the word most similar in meaning to VINDICATE:',
                ['Clear of blame', 'Take revenge', 'Accuse formally', 'Postpone indefinitely'], 0,
                'To vindicate someone is to clear them of blame or suspicion.'),

            Q('Vocabulary & Word Power', 'Choose the word most similar in meaning to EPHEMERAL:',
                ['Short-lived', 'Everlasting', 'Delicate', 'Invisible'], 0,
                'Ephemeral means lasting for a very short time.'),

            Q('Vocabulary & Word Power', 'Choose the word most similar in meaning to AMELIORATE:',
                ['Improve', 'Worsen', 'Accuse', 'Postpone'], 0,
                'To ameliorate is to make a bad or unsatisfactory situation better.'),

            Q('Vocabulary & Word Power', 'Choose the word most similar in meaning to INDIGENT:',
                ['Poor', 'Wealthy', 'Angry', 'Native'], 0,
                'Indigent means needy and poverty-stricken; do not confuse it with indigenous, which means native.'),

            Q('Vocabulary & Word Power', 'Choose the word most similar in meaning to LACONIC:',
                ['Using very few words', 'Long-winded', 'Lazy', 'Illogical'], 0,
                'Laconic means expressing much in few words; terse.'),

            /* ---------- Antonyms (21-38) ---------- */

            Q('Vocabulary & Word Power', 'Choose the word most opposite in meaning to BENEVOLENT:',
                ['Malevolent', 'Charitable', 'Kind', 'Generous'], 0,
                'Benevolent means well meaning and kindly; malevolent means wishing harm.'),

            Q('Vocabulary & Word Power', 'Choose the word most opposite in meaning to TRANSIENT:',
                ['Permanent', 'Temporary', 'Brief', 'Fleeting'], 0,
                'Transient means lasting only a short time, so its opposite is permanent.'),

            Q('Vocabulary & Word Power', 'Choose the word most opposite in meaning to AMATEUR:',
                ['Professional', 'Novice', 'Beginner', 'Learner'], 0,
                'An amateur does something unpaid and non-professionally; the opposite is a professional.'),

            Q('Vocabulary & Word Power', 'Choose the word most opposite in meaning to CONDENSE:',
                ['Expand', 'Compress', 'Shorten', 'Thicken'], 0,
                'To condense is to make more concentrated or shorter; the opposite is to expand.'),

            Q('Vocabulary & Word Power', 'Choose the word most opposite in meaning to HOSTILE:',
                ['Friendly', 'Aggressive', 'Angry', 'Unfriendly'], 0,
                'Hostile means unfriendly and antagonistic, so friendly is the opposite.'),

            Q('Vocabulary & Word Power', 'Choose the word most opposite in meaning to OPTIONAL:',
                ['Compulsory', 'Voluntary', 'Selective', 'Elective'], 0,
                'Optional means left to choice; compulsory means required.'),

            Q('Vocabulary & Word Power', 'Choose the word most opposite in meaning to SCARCE:',
                ['Plentiful', 'Rare', 'Sparse', 'Limited'], 0,
                'Scarce means in short supply; plentiful means available in large amounts.'),

            Q('Vocabulary & Word Power', 'Choose the word most opposite in meaning to HUMBLE:',
                ['Arrogant', 'Modest', 'Meek', 'Simple'], 0,
                'Humble means having a modest view of oneself; arrogant is the opposite.'),

            Q('Vocabulary & Word Power', 'Choose the word most opposite in meaning to EXPLICIT:',
                ['Implicit', 'Clear', 'Definite', 'Precise'], 0,
                'Explicit means stated plainly; implicit means implied but not stated.'),

            Q('Vocabulary & Word Power', 'Choose the word most opposite in meaning to VOLUNTARY:',
                ['Forced', 'Willing', 'Optional', 'Intentional'], 0,
                'Voluntary means done of one\'s own free will; the opposite is forced.'),

            Q('Vocabulary & Word Power', 'Choose the word most opposite in meaning to ASCEND:',
                ['Descend', 'Climb', 'Rise', 'Mount'], 0,
                'To ascend is to go up; to descend is to go down.'),

            Q('Vocabulary & Word Power', 'Choose the word most opposite in meaning to FLEXIBLE:',
                ['Rigid', 'Adaptable', 'Elastic', 'Pliable'], 0,
                'Flexible means capable of bending or adjusting; rigid means stiff and unyielding.'),

            Q('Vocabulary & Word Power', 'Choose the word most opposite in meaning to GENUINE:',
                ['Counterfeit', 'Authentic', 'Real', 'Sincere'], 0,
                'Genuine means truly what it is said to be; counterfeit means fake.'),

            Q('Vocabulary & Word Power', 'Choose the word most opposite in meaning to LENIENT:',
                ['Strict', 'Merciful', 'Tolerant', 'Mild'], 0,
                'Lenient means more merciful than expected; strict is the opposite.'),

            Q('Vocabulary & Word Power', 'Choose the word most opposite in meaning to OBSCURE:',
                ['Obvious', 'Vague', 'Unclear', 'Hidden'], 0,
                'Obscure means not clearly expressed or little known; obvious is the opposite.'),

            Q('Vocabulary & Word Power', 'Choose the word most opposite in meaning to PROSPERITY:',
                ['Adversity', 'Wealth', 'Affluence', 'Success'], 0,
                'Prosperity is a state of flourishing; adversity is a state of hardship.'),

            Q('Vocabulary & Word Power', 'Choose the word most opposite in meaning to TRIVIAL:',
                ['Significant', 'Petty', 'Minor', 'Unimportant'], 0,
                'Trivial means of little value or importance; significant is the opposite.'),

            Q('Vocabulary & Word Power', 'Choose the word most opposite in meaning to VERBOSE:',
                ['Terse', 'Wordy', 'Rambling', 'Long-winded'], 0,
                'Verbose means using more words than needed; terse means brief and to the point.'),

            /* ---------- Meaning of words and phrases in context (39-46) ---------- */

            Q('Vocabulary & Word Power', 'In "The evidence against the accused was damning", the word "damning" means:',
                ['Strongly indicating guilt', 'Slightly doubtful', 'Loudly spoken', 'Legally invalid'], 0,
                'Damning evidence is evidence that strongly suggests guilt or wrongdoing.'),

            Q('Vocabulary & Word Power', 'In "She has a keen interest in astronomy", the word "keen" means:',
                ['Intense or eager', 'Sharp-edged', 'Reluctant', 'Occasional'], 0,
                'Here keen carries the sense of eager and enthusiastic, not physically sharp.'),

            Q('Vocabulary & Word Power', 'In "The manager proposed a novel solution to the bottleneck", the word "novel" means:',
                ['New and original', 'A work of fiction', 'Complicated', 'Traditional'], 0,
                'As an adjective, novel means new, original and not previously seen.'),

            Q('Vocabulary & Word Power', 'In "The company issued a terse statement", the word "terse" means:',
                ['Brief and abrupt', 'Detailed and lengthy', 'Polite and warm', 'Late and delayed'], 0,
                'Terse describes speech or writing that is sparing in words, often curtly so.'),

            Q('Vocabulary & Word Power', 'In "His arguments were perfectly sound", the word "sound" means:',
                ['Well founded and reliable', 'Noisy', 'Audible', 'Musical'], 0,
                'Sound here is an adjective meaning based on valid reasoning.'),

            Q('Vocabulary & Word Power', 'In "The findings were qualified by an important footnote", the word "qualified" means:',
                ['Limited or restricted', 'Certified as an expert', 'Completely rejected', 'Formally approved'], 0,
                'To qualify a statement is to add a reservation that limits its scope.'),

            Q('Vocabulary & Word Power', 'In "The professor is an authority on cryptography", the word "authority" means:',
                ['An acknowledged expert', 'A government department', 'A written permission', 'A stern command'], 0,
                'An authority on a subject is a person with expert knowledge of it.'),

            Q('Vocabulary & Word Power', 'In "The subsidy proved a boon to small farmers", the word "boon" means:',
                ['A great benefit', 'A heavy burden', 'A strict rule', 'A short delay'], 0,
                'A boon is something that is very helpful and makes life easier.'),

            /* ---------- One-word substitution (47-58) ---------- */

            Q('Vocabulary & Word Power', 'The one-word substitute for "one who does not believe in the existence of God" is:',
                ['Atheist', 'Agnostic', 'Heretic', 'Cynic'], 0,
                'An atheist denies the existence of God; an agnostic merely holds that it cannot be known.'),

            Q('Vocabulary & Word Power', 'The one-word substitute for "a speech delivered without any preparation" is:',
                ['Extempore', 'Eulogy', 'Soliloquy', 'Elegy'], 0,
                'An extempore speech is made on the spur of the moment.'),

            Q('Vocabulary & Word Power', 'The one-word substitute for "a person who is new to a job or activity" is:',
                ['Novice', 'Veteran', 'Patron', 'Connoisseur'], 0,
                'A novice is a beginner, someone inexperienced in a field.'),

            Q('Vocabulary & Word Power', 'The one-word substitute for "the study of the origin and history of words" is:',
                ['Etymology', 'Entomology', 'Ecology', 'Epistemology'], 0,
                'Etymology studies word origins; entomology studies insects.'),

            Q('Vocabulary & Word Power', 'The one-word substitute for "a place where money is coined" is:',
                ['Mint', 'Bank', 'Treasury', 'Vault'], 0,
                'A mint is the place where a country\'s coins are manufactured.'),

            Q('Vocabulary & Word Power', 'The one-word substitute for "one who can use both hands equally well" is:',
                ['Ambidextrous', 'Ambivalent', 'Amphibious', 'Ambiguous'], 0,
                'Ambidextrous means able to use the right and left hands equally well.'),

            Q('Vocabulary & Word Power', 'The one-word substitute for "a government run by officials" is:',
                ['Bureaucracy', 'Democracy', 'Aristocracy', 'Autocracy'], 0,
                'Bureaucracy is administration by appointed officials rather than elected leaders.'),

            Q('Vocabulary & Word Power', 'The one-word substitute for "words inscribed on the tomb of a person" is:',
                ['Epitaph', 'Epigram', 'Epilogue', 'Epithet'], 0,
                'An epitaph is the inscription on a gravestone.'),

            Q('Vocabulary & Word Power', 'The one-word substitute for "handwriting that cannot be read" is:',
                ['Illegible', 'Ineligible', 'Inaudible', 'Invisible'], 0,
                'Illegible means impossible to read; ineligible means not qualified.'),

            Q('Vocabulary & Word Power', 'The one-word substitute for "a medicine that counteracts a poison" is:',
                ['Antidote', 'Anecdote', 'Antibiotic', 'Antiseptic'], 0,
                'An antidote neutralises the effect of a poison.'),

            Q('Vocabulary & Word Power', 'The one-word substitute for "one who lives alone and avoids other people" is:',
                ['Recluse', 'Refugee', 'Rebel', 'Renegade'], 0,
                'A recluse deliberately lives in seclusion from society.'),

            Q('Vocabulary & Word Power', 'The one-word substitute for "a list of the books and articles referred to in a work" is:',
                ['Bibliography', 'Biography', 'Autobiography', 'Anthology'], 0,
                'A bibliography lists the sources consulted or cited.'),

            /* ---------- Commonly confused word pairs (59-68) ---------- */

            Q('Vocabulary & Word Power', 'Fill in the blank: The new policy will ______ every employee in the department.',
                ['affect', 'effect', 'affectation', 'effective'], 0,
                'Affect is the verb meaning to influence; effect is normally the noun meaning result.'),

            Q('Vocabulary & Word Power', 'Fill in the blank: The ______ of the college addressed the first-year students.',
                ['principal', 'principle', 'principles', 'principality'], 0,
                'Principal is the head of an institution; a principle is a rule or belief.'),

            Q('Vocabulary & Word Power', 'Fill in the blank: A dry white wine is the perfect ______ to grilled fish.',
                ['complement', 'compliment', 'complaint', 'comportment'], 0,
                'A complement completes or goes well with something; a compliment is praise.'),

            Q('Vocabulary & Word Power', 'Fill in the blank: The office ordered fresh ______ including pens, files and notepads.',
                ['stationery', 'stationary', 'stationing', 'stationed'], 0,
                'Stationery (with an e) means writing materials; stationary means not moving.'),

            Q('Vocabulary & Word Power', 'Fill in the blank: The program crashed because ______ memory allocation failed.',
                ['its', "it's", 'its\'', 'it has'], 0,
                'Its is the possessive form; it\'s is a contraction of it is or it has.'),

            Q('Vocabulary & Word Power', 'Fill in the blank: If you leave the screw ______, the panel will rattle.',
                ['loose', 'lose', 'loosing', 'losing'], 0,
                'Loose is the adjective meaning not tight; lose is the verb meaning to misplace.'),

            Q('Vocabulary & Word Power', 'Fill in the blank: Everyone attended the seminar ______ the two interns on leave.',
                ['except', 'accept', 'expect', 'aspect'], 0,
                'Except means excluding; accept means to receive willingly.'),

            Q('Vocabulary & Word Power', 'Fill in the blank: The committee voted to ______ the new set of rules without amendment.',
                ['adopt', 'adapt', 'adept', 'adroit'], 0,
                'To adopt is to take up or formally approve; to adapt is to modify to suit a purpose.'),

            Q('Vocabulary & Word Power', 'Fill in the blank: The police seized a large consignment of ______ liquor.',
                ['illicit', 'elicit', 'solicit', 'explicit'], 0,
                'Illicit means forbidden by law; elicit means to draw out a response.'),

            Q('Vocabulary & Word Power', 'Fill in the blank: A digital signal takes ______ values rather than continuous ones.',
                ['discrete', 'discreet', 'discretion', 'discreetly'], 0,
                'Discrete means separate and distinct; discreet means careful about what one says.'),

            /* ---------- Word roots, prefixes and suffixes (69-74) ---------- */

            Q('Vocabulary & Word Power', 'The prefix "mal-" in words such as malfunction and malpractice means:',
                ['Bad or wrongful', 'Many', 'Small', 'Before'], 0,
                'Mal- comes from Latin malus, bad, so a malfunction is a faulty working.'),

            Q('Vocabulary & Word Power', 'The root "chron" in chronology and synchronise refers to:',
                ['Time', 'Sound', 'Colour', 'Place'], 0,
                'Chronos is Greek for time, so chronology is the ordering of events in time.'),

            Q('Vocabulary & Word Power', 'The prefix "poly-" as in polygon and polymorphism means:',
                ['Many', 'One', 'Half', 'Against'], 0,
                'Poly- is Greek for many, so a polygon is a figure with many sides.'),

            Q('Vocabulary & Word Power', 'The suffix "-phobia" as in acrophobia and claustrophobia denotes:',
                ['An irrational fear', 'A strong liking', 'A disease of the blood', 'A branch of study'], 0,
                'Phobos is Greek for fear, so acrophobia is a fear of heights.'),

            Q('Vocabulary & Word Power', 'The root "bene" in benefactor and beneficial means:',
                ['Good or well', 'Life', 'Book', 'Twice'], 0,
                'Bene is Latin for well, so a benefactor is one who does good to others.'),

            Q('Vocabulary & Word Power', 'The prefix "ante-" in antecedent and antechamber means:',
                ['Before', 'Against', 'After', 'Beyond'], 0,
                'Ante- means before; an antechamber is a small room leading into a main one.'),

            /* ---------- Spelling (75-80) ---------- */

            Q('Vocabulary & Word Power', 'Choose the correctly spelt word:',
                ['Accommodation', 'Accomodation', 'Acommodation', 'Accommadation'], 0,
                'Accommodation takes a double c and a double m.'),

            Q('Vocabulary & Word Power', 'Choose the correctly spelt word:',
                ['Privilege', 'Priviledge', 'Privillege', 'Previlege'], 0,
                'Privilege has no d and only one l.'),

            Q('Vocabulary & Word Power', 'Choose the correctly spelt word:',
                ['Questionnaire', 'Questionaire', 'Questionnair', 'Questionniare'], 0,
                'Questionnaire takes a double n and ends in -aire.'),

            Q('Vocabulary & Word Power', 'Choose the correctly spelt word:',
                ['Liaison', 'Liason', 'Liasion', 'Liaisson'], 0,
                'Liaison keeps the i after the a: li-ai-son.'),

            Q('Vocabulary & Word Power', 'Choose the correctly spelt word:',
                ['Embarrass', 'Embarass', 'Embarras', 'Emberrass'], 0,
                'Embarrass takes a double r and a double s.'),

            Q('Vocabulary & Word Power', 'Choose the correctly spelt word:',
                ['Perseverance', 'Perseverence', 'Persaverance', 'Preseverance'], 0,
                'Perseverance ends in -ance, not -ence.'),

            /* ---------- Idioms and phrases (81-90) ---------- */

            Q('Vocabulary & Word Power', 'The idiom "a bird\'s eye view" means:',
                ['A general view from above', 'A detailed close inspection', 'A sudden attack', 'A narrow escape'], 0,
                'A bird\'s eye view is a broad overall view, as seen from a height.'),

            Q('Vocabulary & Word Power', 'The idiom "to let the cat out of the bag" means:',
                ['To reveal a secret unintentionally', 'To create confusion deliberately', 'To escape from danger', 'To waste an opportunity'], 0,
                'The phrase refers to disclosing something that was meant to be kept hidden.'),

            Q('Vocabulary & Word Power', 'The idiom "once in a blue moon" means:',
                ['Very rarely', 'Every month', 'All of a sudden', 'Late at night'], 0,
                'A blue moon is an unusual event, so the phrase means seldom.'),

            Q('Vocabulary & Word Power', 'The idiom "to beat about the bush" means:',
                ['To avoid coming to the point', 'To search a place thoroughly', 'To punish severely', 'To work in a garden'], 0,
                'Beating about the bush is talking around a subject instead of addressing it.'),

            Q('Vocabulary & Word Power', 'The idiom "at the eleventh hour" means:',
                ['At the last possible moment', 'Very early in the day', 'Exactly at eleven o\'clock', 'After an unusually long delay'], 0,
                'The eleventh hour is the latest possible time before a deadline.'),

            Q('Vocabulary & Word Power', 'The idiom "to smell a rat" means:',
                ['To suspect something is wrong', 'To find a hiding place', 'To fall suddenly ill', 'To admit a mistake'], 0,
                'To smell a rat is to sense trickery or deceit.'),

            Q('Vocabulary & Word Power', 'The idiom "to turn a deaf ear" means:',
                ['To refuse to listen', 'To listen very carefully', 'To speak too loudly', 'To become forgetful'], 0,
                'Turning a deaf ear is deliberately ignoring what is being said.'),

            Q('Vocabulary & Word Power', 'The idiom "a storm in a teacup" means:',
                ['Great excitement over a trivial matter', 'A sudden natural disaster', 'A carefully hidden danger', 'A long and useful discussion'], 0,
                'The phrase describes an unnecessary fuss about something unimportant.'),

            Q('Vocabulary & Word Power', 'The idiom "to keep someone at arm\'s length" means:',
                ['To avoid becoming closely involved', 'To hold something firmly', 'To measure very carefully', 'To share news willingly'], 0,
                'Keeping someone at arm\'s length is maintaining a deliberate distance from them.'),

            Q('Vocabulary & Word Power', 'The idiom "to make a clean breast of something" means:',
                ['To confess everything', 'To start life afresh', 'To clean thoroughly', 'To win very easily'], 0,
                'Making a clean breast of a matter is admitting the whole truth about it.'),

            /* ---------- Phrasal verbs (91-94) ---------- */

            Q('Vocabulary & Word Power', 'In "The meeting was put off till Monday", the phrasal verb "put off" means:',
                ['Postponed', 'Cancelled entirely', 'Attended', 'Shortened'], 0,
                'To put off an event is to reschedule it for a later time.'),

            Q('Vocabulary & Word Power', 'The phrasal verb "call off" means:',
                ['To cancel', 'To summon', 'To telephone someone', 'To criticise'], 0,
                'To call off an event is to cancel it altogether.'),

            Q('Vocabulary & Word Power', 'In "The old server gave way under the load", the phrasal verb "give way" means:',
                ['To collapse or yield', 'To donate freely', 'To speed up', 'To restart automatically'], 0,
                'To give way is to break down or yield under pressure.'),

            Q('Vocabulary & Word Power', 'In "The team will look into the reported bug", the phrasal verb "look into" means:',
                ['To investigate', 'To glance briefly', 'To ignore', 'To copy'], 0,
                'To look into a matter is to examine or investigate it.'),

            /* ---------- Technical and computing word senses (95-98) ---------- */

            Q('Vocabulary & Word Power', 'In computing, THROUGHPUT means:',
                ['The amount of work completed per unit of time', 'The delay before a response begins', 'The total storage available', 'The number of registered users'], 0,
                'Throughput measures the rate of useful work done, such as requests served per second.'),

            Q('Vocabulary & Word Power', 'In computing, a DETERMINISTIC algorithm is one that:',
                ['Always produces the same output for a given input', 'Uses random choices at each step', 'Runs in constant time', 'Requires no memory'], 0,
                'Deterministic means the behaviour is fully fixed by the input, with no randomness.'),

            Q('Vocabulary & Word Power', 'In software engineering, LEGACY code refers to:',
                ['Old code still in use and difficult to replace', 'Newly written experimental code', 'Code drafted by a legal team', 'Any open-source code'], 0,
                'Legacy code is inherited from earlier systems and is usually costly to modify.'),

            Q('Vocabulary & Word Power', 'In computing, OVERHEAD refers to:',
                ['Extra resources consumed beyond the essential work', 'The maximum memory available', 'The clock speed of the processor', 'The purchase cost of hardware'], 0,
                'Overhead is the additional time, memory or bandwidth a mechanism costs over the useful work itself.'),

            /* ---------- Phrasal verbs, contd. (99-100) ---------- */

            Q('Vocabulary & Word Power', 'In "The engineer will carry out the migration tonight", the phrasal verb "carry out" means:',
                ['To perform or execute', 'To remove physically', 'To postpone', 'To duplicate'], 0,
                'To carry out a task is to put it into effect.'),

            Q('Vocabulary & Word Power', 'In "If the upgrade fails we can fall back on the older release", the phrasal verb "fall back on" means:',
                ['To rely on as an alternative', 'To reject outright', 'To delay indefinitely', 'To delete permanently'], 0,
                'To fall back on something is to turn to it for support when the first choice fails.')
        ]
    });
})();
