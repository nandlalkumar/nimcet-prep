/* ===========================================================
   NIMCET Prep 2027 — Chapter test: Reading Comprehension
   100 original pattern-based questions covering every topic
   the official syllabus lists for this unit.
   =========================================================== */
(function () {
    const App = window.NIMCET;
    const Q = (topic, q, a, c, why) => ({ section: 'english', topic, q, a, c, why });

    /* Each question carries its own passage, because the engine presents
       questions one at a time in shuffled order. */
    const P = (passage, question, a, c, why) =>
        Q('Reading Comprehension', `<i>Read the passage:</i><br>"${passage}"<br><br>${question}`, a, c, why);

    const p1 = 'Version control did not become standard practice because developers grew more disciplined. It spread because merging changes by hand became impossible once teams passed a certain size. Tooling followed necessity, not virtue. The same pattern recurs throughout the history of engineering: a practice is dismissed as bureaucratic overhead until the cost of doing without it becomes unbearable, at which point it is quietly reclassified as common sense.';

    const p2 = 'Bacteria do not acquire resistance because they are exposed to antibiotics; exposure merely selects for the resistant individuals that already exist in any large population. Every course of treatment that is abandoned midway leaves behind precisely those organisms best equipped to survive the drug. Resistance, therefore, is not an accident of medicine but an inevitable consequence of using it carelessly.';

    const p3 = 'Cities are warmer than the countryside that surrounds them, and the difference is not caused by the extra heat that engines and air conditioners release. It arises chiefly from the materials of which cities are built. Concrete and asphalt absorb solar radiation through the day and surrender it slowly through the night, so the city never fully cools. Trees and open water, which lose heat by evaporation, are precisely what cities lack.';

    const p4 = 'Examinations reward what they can measure, and what they can measure most cheaply is recall. It is unsurprising, then, that students learn to recall. To blame them for memorising is to blame the traveller for following the only road that has been built. If we wish students to reason, we must first be willing to pay the higher cost of assessing reasoning, and to accept the delay and the disagreement that such assessment brings.';

    const p5 = 'A price index is an average, and every average conceals as much as it reveals. The single figure announced each month is assembled from a basket of goods whose contents are fixed by statisticians, not by any actual household. A family that spends most of its income on food and fuel may experience inflation quite unlike the published rate, and will reasonably suspect the figure of being untrue to its own condition.';

    const p6 = 'The printing press is usually credited with spreading new ideas, but its first and largest effect was to standardise old ones. Before print, every copy of a text differed slightly from every other, and error accumulated with each transcription. Print froze a text in a single form, so that a scholar in one city could argue with a scholar in another about the same sentence. Agreement about the text preceded disagreement about its meaning.';

    const p7 = 'Memory is not a recording but a reconstruction. Each time an episode is recalled it is assembled afresh from fragments, and details supplied by expectation are stored alongside those supplied by experience. The confidence with which a witness reports an event is therefore a poor guide to its accuracy. Vividness measures how often a memory has been rehearsed, not how faithfully it corresponds to what actually occurred.';

    const p8 = 'Platforms are not designed to make us angry; they are designed to hold our attention, and anger holds attention better than most things. The machinery is indifferent to the emotion it selects for. This is what makes the problem difficult. A malicious designer could be dismissed and replaced, but an optimising system pursuing an innocuous goal will keep rediscovering the same unfortunate means, however often its operators are changed.';

    const p9 = 'When a language ceases to be spoken, what is lost is not merely a set of words. Every language encodes a particular way of dividing experience into categories, and those divisions are seldom preserved in translation. A community that abandons its language for a more useful one gains access to a wider world and loses a private one. Neither the gain nor the loss should be denied by those who study such changes.';

    const p10 = 'A learning system has no access to the world; it has access only to a record of the world. If that record was produced by a process that treated some group unfairly, the system will learn the unfairness as faithfully as it learns anything else, and will report it in the neutral language of probability. The difficulty is not that such systems are biased but that their bias arrives dressed as arithmetic.';

    const p11 = 'Vaccination protects two populations at once. The first is the vaccinated individual, whose immune system is prepared in advance. The second, larger and less visible, consists of those who cannot be vaccinated at all: the very young, and those whose immunity has been suppressed by illness or by treatment. They are shielded only when transmission has been made difficult for everyone else. Their safety is borrowed from the choices of their neighbours.';

    const p12 = 'Recycling is presented to the public as an individual duty, and this framing is convenient for those who produce the waste. A household can wash and sort its plastics with great diligence, yet the fate of that material is decided by markets and municipal contracts over which the household has no influence whatsoever. Responsibility has been distributed downward while control has remained exactly where it always was.';

    const p13 = 'Open source software is often explained by generosity, but generosity alone would not have produced anything so durable. A firm that publishes its code is buying something: review it could not afford, adoption it could not purchase, and a supply of engineers already trained in its tools. The gift is real, and so is the return. Arrangements that survive for decades are rarely sustained by virtue alone.';

    const p14 = 'The Indian monsoon is often described as a season of rain, which is misleading. It is a reversal of wind. Through the summer the land heats faster than the ocean, air over the subcontinent rises, and moist air is drawn inland to replace it. The rain is a consequence of this circulation, not its cause. When the contrast in heating weakens, the rain fails, and it fails over a very wide area at once.';

    const p15 = 'A public library is one of the few institutions that asks nothing of those who enter it. There is no purchase to be made and no membership to be justified. Precisely because it demands so little, it is difficult to defend when budgets are examined, for its benefits cannot be attributed to any particular reader on any particular day. What is available to everyone is easily counted as belonging to no one.';

    const p16 = 'Flexible work is genuinely valued by those who choose it and genuinely resented by those who do not. The same contract that permits a student to work between classes obliges a driver to remain available for hours that are never paid. Arguments about such arrangements often fail because each side describes a different worker and then assumes that the other is arguing in bad faith.';

    const p17 = 'The railway network of colonial India was built to move raw material to ports, and its geometry still shows it. Lines converge on a handful of coastal cities and connect poorly with one another inland. Independence changed the purpose of the network long before it could change its shape, and the cost of that inheritance is paid in every journey that must be made in two directions in order to travel in one.';

    const p18 = 'Sleep is not an interruption of mental work but a stage of it. During the hours that follow learning, the brain replays the day\'s sequences and transfers what it judges worth keeping into more permanent storage. A student who studies through the night has not gained those hours; he has spent them acquiring material that will never be consolidated. Effort without sleep produces fatigue and very little memory.';

    const p19 = 'People do not leave villages because cities are pleasant. They leave because the village offers one occupation and the city offers many, and the failure of a single crop is enough to settle the question. What looks from a distance like the lure of the city is, examined closely, the absence of alternatives at home. Policies that make cities less attractive therefore do not reduce migration; they merely make the migrant poorer.';

    const p20 = 'A translator is asked to do something impossible and then judged for having done it imperfectly. Words carry associations that were never chosen by anyone and cannot be reproduced on demand. The best translations are therefore not the most literal but the most honest about what has been surrendered. A version that reads smoothly while quietly discarding half the original is not faithful; it is merely comfortable.';

    const p21 = 'The strength of a modern cipher does not lie in the secrecy of its method. The method is published, examined and attacked for years before anyone trusts it; only the key is kept hidden. A scheme whose security depends on nobody knowing how it works has merely postponed its failure, because the moment the design leaks, every message ever sent under it is exposed at once.';

    const p22 = 'A quantum computer is not simply a faster version of the machine on your desk. It is useful only for problems with a particular structure, where many possible answers can be made to interfere so that wrong ones cancel and right ones reinforce. For tasks without that structure it offers no advantage at all. Much of the excitement surrounding these machines rests on a quiet substitution of some problems for all problems.';

    const p23 = 'The cost of solar generation has fallen further and faster than almost any forecast allowed, and forecasters have generally responded by revising the next decade rather than examining the method that produced the error. The difficulty is that manufacturing costs fall with cumulative production, which is a curve, while most projections assume a straight line. Cheap prediction becomes expensive when infrastructure is built upon it.';

    const p24 = 'We have arranged our affairs so that waiting is almost always avoidable, and we have lost, without noticing, the particular kind of thought that only waiting permits. A question left unanswered for a week is worked on quietly by a part of the mind that cannot be summoned on demand. Answer it in four seconds and that work is never done. Convenience is not free; it is merely billed elsewhere.';

    const p25 = 'Every wave of automation has destroyed particular occupations and created others, and the aggregate figures have generally been reassuring. But an average is cold comfort to the individual who is fifty years old and whose trade has vanished. The honest argument for automation is not that nobody is harmed; it is that the harm is concentrated while the benefit is diffuse, and that a society which accepts the benefit owes something to those who bear the cost.';

    App.registerChapterTest({
        section: 'english',
        unit: 'comprehension',
        durationMin: 90,
        blurb: 'Main idea, tone, inference and vocabulary in context across 100 questions on 25 short passages — answer only from the text, never from outside knowledge.',
        questions: [

            /* ---------- Passage 1 ---------- */
            P(p1, 'According to the passage, version control spread because:',
                ['Manual merging stopped scaling with team size', 'Developers became more disciplined', 'Managers mandated it', 'It was cheaper than the alternatives'], 0,
                'The passage attributes adoption to the impossibility of hand-merging once teams passed a certain size.'),
            P(p1, 'It can be inferred from the passage that an engineering practice is most likely to be adopted when:',
                ['The cost of continuing without it becomes intolerable', 'Its moral superiority has been demonstrated', 'A majority of engineers vote in its favour', 'It has been taught in universities for some years'], 0,
                'The closing sentence says a practice is dismissed until the cost of doing without it becomes unbearable.'),
            P(p1, 'The central idea of the passage is that:',
                ['Engineering practices are adopted out of necessity rather than virtue', 'Version control tools are technically superior to manual merging', 'Large teams are inherently less disciplined than small ones', 'Bureaucratic overhead should always be resisted in software projects'], 0,
                'The sentence "Tooling followed necessity, not virtue" states the theme directly.'),
            P(p1, 'The word "reclassified" as used in the passage means:',
                ['Relabelled or newly categorised', 'Kept secret from outsiders', 'Divided into smaller parts', 'Restored to an earlier condition'], 0,
                'A practice once called bureaucratic overhead is later called common sense, that is, put in a new category.'),

            /* ---------- Passage 2 ---------- */
            P(p2, 'According to the passage, exposure to antibiotics:',
                ['Selects for resistant individuals already present in the population', 'Causes bacteria to invent new resistance genes', 'Kills every organism in the population', 'Has no effect at all on bacterial survival'], 0,
                'The first sentence says exposure merely selects for resistant individuals that already exist.'),
            P(p2, 'It can be inferred from the passage that completing a prescribed course of antibiotics:',
                ['Reduces the survival advantage enjoyed by resistant organisms', 'Guarantees that resistant bacteria can never emerge', 'Is unnecessary once the symptoms disappear', 'Makes the drug itself stronger over time'], 0,
                'Since abandoning treatment midway leaves the hardiest organisms behind, completing it removes that advantage.'),
            P(p2, 'The word "selects" as used in the passage means:',
                ['Favours the survival of', 'Chooses deliberately', 'Isolates for laboratory study', 'Removes entirely'], 0,
                'The sense is that resistant individuals survive the drug while the others do not.'),
            P(p2, 'The tone of the passage is best described as:',
                ['Explanatory and cautionary', 'Nostalgic and sentimental', 'Sarcastic and dismissive', 'Neutral and undecided'], 0,
                'The passage explains a mechanism and warns against the careless use of medicine.'),

            /* ---------- Passage 3 ---------- */
            P(p3, 'According to the passage, the chief cause of a city being warmer than its surroundings is:',
                ['The heat-absorbing materials from which cities are built', 'The heat released by engines and air conditioners', 'The greater density of the urban population', 'The absence of wind between tall buildings'], 0,
                'The passage says the difference arises chiefly from the materials of which cities are built.'),
            P(p3, 'The passage is chiefly concerned with:',
                ['Explaining why urban areas retain more heat than rural ones', 'Arguing that air conditioners should be banned in cities', 'Describing how trees cool the atmosphere by evaporation', 'Comparing the climates of different countries'], 0,
                'Every sentence contributes to an explanation of the urban temperature difference.'),
            P(p3, 'It can be inferred from the passage that planting trees within a city would:',
                ['Lower urban temperatures by increasing evaporative cooling', 'Have no measurable effect on urban temperature', 'Increase the retention of heat at night', 'Remove the need for concrete and asphalt'], 0,
                'Trees and open water are said to lose heat by evaporation and to be exactly what cities lack.'),
            P(p3, 'The word "surrender" as used in the passage means:',
                ['Release or give up', 'Yield in defeat', 'Hand over to an authority', 'Abandon a legal claim'], 0,
                'Concrete and asphalt absorb radiation by day and release it slowly by night.'),

            /* ---------- Passage 4 ---------- */
            P(p4, 'According to the passage, what examinations can measure most cheaply is:',
                ['Recall', 'Reasoning', 'Creativity', 'Practical skill'], 0,
                'The opening sentence states this explicitly.'),
            P(p4, 'The attitude of the author towards students who memorise is:',
                ['Sympathetic, treating their behaviour as a rational response', 'Contemptuous, treating them as intellectually lazy', 'Indifferent, treating the matter as unimportant', 'Alarmed, treating the practice as a moral failure'], 0,
                'The author says it is unfair to blame the traveller for following the only road that has been built.'),
            P(p4, 'It can be inferred from the passage that assessing reasoning is:',
                ['More expensive than assessing recall', 'Impossible in large examinations', 'Already the norm in most systems', 'Less reliable than assessing recall'], 0,
                'The author says we must be willing to pay the higher cost of assessing reasoning.'),
            P(p4, 'The reference to blaming the traveller for following the only road that has been built serves to:',
                ['Illustrate that students respond rationally to the incentives offered them', 'Suggest that road building is a wasteful public expense', 'Argue that travellers seldom know where they are going', 'Show that examinations should be abolished altogether'], 0,
                'The analogy shifts responsibility from the student to the system that shapes the choice.'),

            /* ---------- Passage 5 ---------- */
            P(p5, 'According to the passage, the contents of the basket of goods are fixed by:',
                ['Statisticians', 'Individual households', 'Retail traders', 'The central bank'], 0,
                'The passage says the basket is fixed by statisticians, not by any actual household.'),
            P(p5, 'It can be inferred from the passage that the published inflation rate:',
                ['May not describe the experience of any particular household', 'Is deliberately falsified by the authorities', 'Is always lower than the true rate', 'Applies most accurately to poorer families'], 0,
                'The basket belongs to no actual household, so a given family may experience something quite different.'),
            P(p5, 'The word "conceals" as used in the passage means:',
                ['Hides from view', 'Distorts deliberately', 'Exaggerates', 'Simplifies for convenience'], 0,
                'An average hides the variation that lies behind the single announced figure.'),
            P(p5, 'The best title for the passage would be:',
                ['What an Average Price Hides', 'A History of Statistical Method', 'Why Food Prices Keep Rising', 'How Households Ought to Budget'], 0,
                'The passage is about what the single averaged figure fails to show.'),

            /* ---------- Passage 6 ---------- */
            P(p6, 'According to the passage, the first and largest effect of the printing press was to:',
                ['Standardise existing texts', 'Spread revolutionary new ideas', 'Reduce the price of books', 'Increase the number of scholars'], 0,
                'The opening sentence contrasts the usual credit with the actual first effect, standardisation.'),
            P(p6, 'The central point of the passage is that:',
                ['Print made scholarly debate possible by fixing texts in a common form', 'Manuscript copying was a more careful craft than printing', 'New ideas began to spread only after the invention of print', 'Scholars in different cities rarely communicated before print'], 0,
                'Agreement about the text is said to have preceded disagreement about its meaning.'),
            P(p6, 'The word "froze" as used in the passage means:',
                ['Fixed in an unchanging form', 'Chilled to a low temperature', 'Halted suddenly in fear', 'Concealed from public view'], 0,
                'Print stopped the drift that accumulated with each hand transcription.'),
            P(p6, 'It can be inferred from the passage that before printing, scholarly disputes were hampered because:',
                ['Different copies of the same work did not agree', 'Scholars were forbidden to write to one another', 'Very few people were able to read', 'Texts were written in too many languages'], 0,
                'Every copy differed slightly, so two scholars could not be sure of arguing about the same sentence.'),

            /* ---------- Passage 7 ---------- */
            P(p7, 'According to the passage, the vividness of a memory measures:',
                ['How often it has been rehearsed', 'How accurate it is', 'How recently the event occurred', 'How emotionally significant the event was'], 0,
                'The last sentence states this contrast explicitly.'),
            P(p7, 'It can be inferred from the passage that a highly confident eyewitness:',
                ['May nevertheless be substantially mistaken', 'Is more likely to be accurate than a hesitant one', 'Has necessarily rehearsed the memory less often', 'Should always be disbelieved'], 0,
                'Confidence is called a poor guide to accuracy, which permits error but does not require it.'),
            P(p7, 'The word "faithfully" as used in the passage means:',
                ['Accurately', 'Devotedly', 'Religiously', 'Persistently'], 0,
                'The phrase concerns how truly a memory corresponds to what occurred.'),
            P(p7, 'The tone of the passage is best described as:',
                ['Analytical and measured', 'Indignant and accusatory', 'Playful and ironic', 'Despairing and resigned'], 0,
                'The author states a mechanism and draws a careful conclusion without emotion.'),

            /* ---------- Passage 8 ---------- */
            P(p8, 'According to the passage, platforms are designed to:',
                ['Hold attention', 'Provoke anger', 'Sell advertisements', 'Encourage public debate'], 0,
                'The first sentence says they are designed to hold attention, and anger merely serves that end.'),
            P(p8, 'The attitude of the author towards the problem described is:',
                ['Concerned, regarding it as structural rather than malicious', 'Outraged, regarding designers as deliberately cruel', 'Amused, regarding the anxiety as overstated', 'Optimistic, regarding the problem as nearly solved'], 0,
                'The author calls the machinery indifferent and the problem difficult for that very reason.'),
            P(p8, 'The best title for the passage would be:',
                ['Anger as a By-product of Optimisation', 'The Malice of Modern Designers', 'How Advertising Pays for the Internet', 'The Decline of Public Manners'], 0,
                'The passage explains anger as an incidental means chosen by a system pursuing attention.'),
            P(p8, 'It can be inferred from the passage that replacing the people who design such platforms would:',
                ['Not by itself remove the tendency described', 'Immediately solve the problem', 'Make the systems more malicious still', 'Reduce the attention users give to platforms'], 0,
                'The passage says the optimising system will keep rediscovering the same means however often its operators change.'),

            /* ---------- Passage 9 ---------- */
            P(p9, 'According to the passage, what a community gains by abandoning its language is:',
                ['Access to a wider world', 'Greater economic prosperity', 'A more precise vocabulary', 'Freedom from the need for translation'], 0,
                'The passage says the community gains access to a wider world and loses a private one.'),
            P(p9, 'The word "encodes" as used in the passage means:',
                ['Embodies in its structure', 'Conceals in a secret cipher', 'Borrows from another tongue', 'Writes down for storage'], 0,
                'The point is that a way of dividing experience is built into the language itself.'),
            P(p9, 'It can be inferred from the passage that translation:',
                ['Cannot fully carry across a language\'s categories of experience', 'Is unnecessary between closely related languages', 'Preserves meaning perfectly when done with care', 'Is the chief cause of language death'], 0,
                'The passage says those divisions are seldom preserved in translation.'),
            P(p9, 'The tone of the passage is best described as:',
                ['Balanced and reflective', 'Angry and accusatory', 'Detached and statistical', 'Triumphant and celebratory'], 0,
                'The closing sentence insists that neither the gain nor the loss should be denied.'),

            /* ---------- Passage 10 ---------- */
            P(p10, 'According to the passage, a learning system has access to:',
                ['A record of the world', 'The world itself', 'The intentions of its designers', 'An independent standard of fairness'], 0,
                'The opening sentence draws exactly this distinction.'),
            P(p10, 'It can be inferred from the passage that the greatest danger of such systems is that their bias:',
                ['Appears objective and therefore escapes scrutiny', 'Is deliberately introduced by programmers', 'Can never be measured at all', 'Grows worse with every additional example'], 0,
                'The final sentence says the difficulty is that the bias arrives dressed as arithmetic.'),
            P(p10, 'The central idea of the passage is that:',
                ['Learning systems reproduce the unfairness contained in their data', 'Probability is an unreliable branch of mathematics', 'Designers of learning systems are usually prejudiced', 'Records of the world are always incomplete'], 0,
                'The passage traces the bias of the system to the process that produced its record.'),
            P(p10, 'The phrase "dressed as arithmetic" as used in the passage suggests that bias:',
                ['Is given the appearance of neutral calculation', 'Is expressed in unnecessarily complex formulae', 'Can be corrected by better mathematics', 'Originates in errors of computation'], 0,
                'The system reports the unfairness in the neutral language of probability.'),

            /* ---------- Passage 11 ---------- */
            P(p11, 'According to the passage, the second population protected by vaccination consists of:',
                ['Those who cannot themselves be vaccinated', 'Those who refuse vaccination on principle', 'Those who have already recovered from the illness', 'Those living in remote areas'], 0,
                'The passage names the very young and those whose immunity has been suppressed.'),
            P(p11, 'It can be inferred from the passage that if vaccination rates fall:',
                ['Those who cannot be vaccinated become more exposed', 'Vaccinated individuals lose their own immunity', 'Transmission becomes harder for the disease', 'The very young acquire immunity naturally'], 0,
                'The second group is shielded only when transmission has been made difficult for everyone else.'),
            P(p11, 'The purpose of the last sentence of the passage is to:',
                ['Emphasise that protection of the vulnerable depends on collective behaviour', 'Suggest that vaccination should be made compulsory by law', 'Criticise neighbours who make selfish choices', 'Explain how immunity is inherited within families'], 0,
                'Safety being borrowed from the choices of neighbours points to collective dependence.'),
            P(p11, 'The word "suppressed" as used in the passage means:',
                ['Weakened or held down', 'Concealed from examination', 'Cured completely', 'Stimulated artificially'], 0,
                'Illness or treatment is said to have reduced the immunity of these individuals.'),

            /* ---------- Passage 12 ---------- */
            P(p12, 'According to the passage, the fate of sorted household plastic is decided by:',
                ['Markets and municipal contracts', 'The diligence of the household', 'International environmental treaties', 'The manufacturers of the plastic'], 0,
                'The passage states this while noting that the household has no influence over them.'),
            P(p12, 'The passage is chiefly concerned with:',
                ['The mismatch between where responsibility is placed and where control lies', 'Techniques for sorting household waste efficiently', 'The chemical difficulty of recycling plastics', 'The rising cost of municipal contracts'], 0,
                'The last sentence states that responsibility moved downward while control did not.'),
            P(p12, 'The tone of the passage is best described as:',
                ['Critical and pointed', 'Enthusiastic and encouraging', 'Impartial and purely descriptive', 'Apologetic and hesitant'], 0,
                'Calling the framing convenient for those who produce the waste carries clear criticism.'),
            P(p12, 'It can be inferred from the passage that the author regards the emphasis on individual duty as:',
                ['Serving the interests of those who produce the waste', 'The most effective remedy available', 'An unintended result of poor drafting', 'A recent invention of municipal authorities'], 0,
                'The framing is described as convenient for the producers of waste.'),

            /* ---------- Passage 13 ---------- */
            P(p13, 'According to the passage, a firm that publishes its code obtains:',
                ['Review, adoption and a supply of trained engineers', 'Immediate licence revenue', 'Legal protection against competitors', 'Exclusive control of the standard'], 0,
                'These three returns are listed explicitly in the passage.'),
            P(p13, 'The word "durable" as used in the passage means:',
                ['Long-lasting', 'Rigid and inflexible', 'Widely admired', 'Expensive to produce'], 0,
                'The passage speaks of arrangements that survive for decades.'),
            P(p13, 'It can be inferred from the passage that the author considers explanations based purely on generosity to be:',
                ['Incomplete', 'Entirely false', 'Deliberately dishonest', 'Impossible to test'], 0,
                'The author says the gift is real but so is the return, so generosity is part of the story and not all of it.'),
            P(p13, 'The author would most likely agree that:',
                ['Lasting arrangements usually rest on mutual advantage as well as goodwill', 'Firms should stop publishing their source code', 'Generosity plays no part whatever in open source software', 'Engineers should not be trained on any single firm\'s tools'], 0,
                'The closing sentence says such arrangements are rarely sustained by virtue alone.'),

            /* ---------- Passage 14 ---------- */
            P(p14, 'According to the passage, the monsoon is essentially:',
                ['A reversal of wind', 'A season of continuous rainfall', 'A movement of ocean currents', 'A rise in sea surface temperature'], 0,
                'The passage says plainly that it is a reversal of wind and that the rain is a consequence.'),
            P(p14, 'It can be inferred from the passage that the monsoon rains would weaken if:',
                ['The land ceased to heat faster than the ocean', 'The ocean warmed more slowly during summer', 'Air over the subcontinent began to rise more quickly', 'Moist air were drawn inland in greater quantity'], 0,
                'The rain fails when the contrast in heating between land and ocean weakens.'),
            P(p14, 'The best title for the passage would be:',
                ['The Monsoon as a Wind System', 'Rainfall Patterns of South Asia', 'The Failure of the Indian Harvest', 'Measuring Ocean Temperature'], 0,
                'The passage corrects the popular description by presenting the monsoon as a circulation of wind.'),
            P(p14, 'The word "contrast" as used in the passage refers to:',
                ['The difference in heating between land and ocean', 'The difference between wet and dry seasons', 'The opposition between wind and rain', 'The variation of rainfall from region to region'], 0,
                'The preceding sentences describe the land heating faster than the ocean.'),

            /* ---------- Passage 15 ---------- */
            P(p15, 'According to the passage, a public library asks of those who enter it:',
                ['Nothing', 'A modest membership fee', 'Proof of residence', 'A commitment to read regularly'], 0,
                'The opening sentence says it asks nothing of those who enter.'),
            P(p15, 'The tone of the passage is best described as:',
                ['Appreciative and mildly regretful', 'Hostile and dismissive', 'Excited and promotional', 'Detached and statistical'], 0,
                'The author values the institution and regrets that its worth is hard to defend.'),
            P(p15, 'It can be inferred from the passage that libraries are vulnerable when budgets are examined because:',
                ['Their benefits cannot easily be assigned to identifiable individuals', 'They are used by very few people', 'Their buildings are costly to maintain', 'They are visited chiefly by those who cannot vote'], 0,
                'The passage says the benefits cannot be attributed to any particular reader on any particular day.'),
            P(p15, 'The purpose of the last sentence of the passage is to:',
                ['Explain why a benefit open to all is easily undervalued', 'Argue that libraries should restrict entry', 'Recommend that readers be charged a fee', 'Describe the legal ownership of library buildings'], 0,
                'What belongs to everyone is counted as belonging to no one, and so is discounted.'),

            /* ---------- Passage 16 ---------- */
            P(p16, 'According to the passage, arguments about flexible work often fail because:',
                ['Each side describes a different kind of worker', 'Reliable data on earnings are unavailable', 'The contracts are written in obscure language', 'Governments refuse to intervene'], 0,
                'The last sentence states this reason directly.'),
            P(p16, 'The central idea of the passage is that:',
                ['The value of flexible work depends on whether it has been chosen', 'Flexible work is harmful to everyone who undertakes it', 'Students are the chief beneficiaries of modern labour law', 'Bad faith is the main obstacle to all public debate'], 0,
                'The first sentence contrasts those who choose such work with those who do not.'),
            P(p16, 'The word "obliges" as used in the passage means:',
                ['Compels', 'Assists', 'Permits', 'Rewards'], 0,
                'It is set against "permits" in the same sentence, so it carries the sense of compulsion.'),
            P(p16, 'It can be inferred from the passage that the author believes both sides of the debate:',
                ['Are describing something real', 'Are equally dishonest', 'Have misunderstood the contracts', 'Ought to abandon the argument'], 0,
                'The author calls both the value and the resentment genuine.'),

            /* ---------- Passage 17 ---------- */
            P(p17, 'According to the passage, the colonial railway network was built in order to:',
                ['Move raw material to ports', 'Connect inland towns to one another', 'Carry passengers between provinces', 'Transport troops to the frontier'], 0,
                'The opening sentence states the purpose explicitly.'),
            P(p17, 'It can be inferred from the passage that a journey between two inland towns often requires:',
                ['A detour through a coastal city', 'A change from rail to road transport', 'Official permission from the authorities', 'A journey lasting several days'], 0,
                'Lines converge on coastal cities, so one must travel in two directions in order to travel in one.'),
            P(p17, 'The word "inheritance" as used in the passage refers to:',
                ['The shape of the network left behind by colonial planning', 'The wealth accumulated during colonial rule', 'The legal ownership of the railways', 'The customs of railway employees'], 0,
                'The passage says the purpose changed long before the shape could, and that shape is what is inherited.'),
            P(p17, 'The passage is chiefly concerned with:',
                ['How a network built for one purpose constrains another', 'The engineering achievements of colonial India', 'The economics of port cities', 'The decline of raw material exports'], 0,
                'The whole passage explains how the old geometry still governs present journeys.'),

            /* ---------- Passage 18 ---------- */
            P(p18, 'According to the passage, during the hours that follow learning the brain:',
                ['Replays sequences and transfers selected material to permanent storage', 'Suspends all activity until morning', 'Repairs the damage caused by fatigue', 'Discards the whole of the previous day'], 0,
                'The second sentence describes exactly this replay and transfer.'),
            P(p18, 'It can be inferred from the passage that a student who sacrifices sleep in order to study:',
                ['Retains much less of what was studied', 'Learns faster but forgets sooner', 'Should study in the early morning instead', 'Will suffer no consequence if he is young'], 0,
                'The material acquired is said never to be consolidated, producing very little memory.'),
            P(p18, 'The purpose of the passage is chiefly to:',
                ['Explain why sleep is necessary for learning', 'Recommend a fixed number of hours of sleep', 'Describe the anatomy of the sleeping brain', 'Warn against studying difficult subjects'], 0,
                'The passage presents sleep as a stage of mental work rather than an interruption of it.'),
            P(p18, 'The tone of the passage is best described as:',
                ['Instructive and cautionary', 'Humorous and light', 'Bitter and accusing', 'Uncertain and speculative'], 0,
                'It explains a process and warns the student against a common mistake.'),

            /* ---------- Passage 19 ---------- */
            P(p19, 'According to the passage, people leave villages because:',
                ['The village offers only one occupation', 'City life is more comfortable', 'Urban wages are guaranteed', 'Village housing is inadequate'], 0,
                'The passage contrasts the single occupation of the village with the many of the city.'),
            P(p19, 'The central idea of the passage is that:',
                ['Migration is driven by the lack of options at home rather than by urban attraction', 'Cities should be made less attractive in order to reduce crowding', 'Agriculture is an unreliable occupation everywhere', 'Migrants are generally poorer than city residents'], 0,
                'What looks like the lure of the city is called the absence of alternatives at home.'),
            P(p19, 'It can be inferred from the passage that the author regards policies designed to discourage migration as:',
                ['Misdirected, because they address the wrong cause', 'Effective, but unjust to villagers', 'Necessary, given urban overcrowding', 'Untested, because no data exist'], 0,
                'Such policies are said not to reduce migration but merely to make the migrant poorer.'),
            P(p19, 'The word "lure" as used in the passage means:',
                ['Attraction', 'Deception', 'Reputation', 'Convenience'], 0,
                'The word describes what the city appears to exert upon the villager when seen from a distance.'),

            /* ---------- Passage 20 ---------- */
            P(p20, 'According to the passage, the best translations are:',
                ['The most honest about what has been lost', 'The most literal', 'The most fluent to read', 'The most widely admired'], 0,
                'The passage states this contrast between literalness and honesty directly.'),
            P(p20, 'The word "surrendered" as used in the passage means:',
                ['Given up or lost', 'Handed over to an enemy', 'Openly admitted', 'Deliberately hidden'], 0,
                'The reference is to what the translation has had to sacrifice from the original.'),
            P(p20, 'It can be inferred from the passage that a smoothly readable translation:',
                ['May conceal substantial losses from the original', 'Is always superior to a literal rendering', 'Requires no knowledge of the source language', 'Cannot be honest about its own choices'], 0,
                'A version that reads smoothly while discarding half the original is called comfortable, not faithful.'),
            P(p20, 'The attitude of the author towards translators is:',
                ['Sympathetic', 'Scornful', 'Indifferent', 'Suspicious'], 0,
                'The translator is said to be asked to do the impossible and then judged for doing it imperfectly.'),

            /* ---------- Passage 21 ---------- */
            P(p21, 'According to the passage, in a modern cipher what is kept hidden is:',
                ['The key alone', 'The method alone', 'Both the method and the key', 'Neither the method nor the key'], 0,
                'The passage says the method is published and only the key is kept hidden.'),
            P(p21, 'The purpose of the last sentence of the passage is to:',
                ['Explain the danger of relying on a secret design', 'Describe how design documents are usually leaked', 'Recommend changing keys at frequent intervals', 'Argue that no cipher can ever be trusted'], 0,
                'It shows that such a scheme fails all at once as soon as the design becomes known.'),
            P(p21, 'It can be inferred from the passage that publishing a cipher\'s design:',
                ['Strengthens confidence in it by inviting attack', 'Weakens it by assisting adversaries', 'Is required by international law', 'Makes the key unnecessary'], 0,
                'The method is examined and attacked for years before anyone trusts it.'),
            P(p21, 'The best title for the passage would be:',
                ['Why Ciphers Are Published Rather Than Hidden', 'A History of Secret Writing', 'How to Choose a Strong Key', 'The Limits of Mathematical Proof'], 0,
                'The passage argues that openness of method, not secrecy, is the source of strength.'),

            /* ---------- Passage 22 ---------- */
            P(p22, 'According to the passage, a quantum computer is useful only for problems in which:',
                ['Wrong answers can be made to cancel and right ones to reinforce', 'The data set is extremely large', 'The calculation must be repeated many times', 'Exact answers are not required'], 0,
                'This is the particular structure the passage describes.'),
            P(p22, 'It can be inferred from the passage that for ordinary computing tasks a quantum machine would:',
                ['Offer no particular benefit', 'Be considerably slower than a classical machine', 'Produce incorrect results', 'Consume far less power'], 0,
                'For tasks without the required structure it is said to offer no advantage at all.'),
            P(p22, 'The last sentence of the passage serves chiefly to:',
                ['Identify a misleading step in popular enthusiasm', 'Praise the ingenuity of quantum engineers', 'Summarise the mathematics of interference', 'Predict when such machines will be built'], 0,
                'It names the quiet substitution of some problems for all problems.'),
            P(p22, 'The author would most likely agree that:',
                ['Claims made about quantum computing are frequently overstated', 'Quantum computers will soon replace ordinary computers', 'Interference is an unimportant detail of the design', 'Classical computers have reached their theoretical limit'], 0,
                'The excitement is said to rest on an unjustified generalisation.'),

            /* ---------- Passage 23 ---------- */
            P(p23, 'According to the passage, most projections assume that costs fall along:',
                ['A straight line', 'A curve of cumulative production', 'A fixed annual percentage', 'An entirely unpredictable path'], 0,
                'The passage contrasts the actual curve with the straight line assumed by projections.'),
            P(p23, 'The passage is chiefly concerned with:',
                ['A recurring flaw in the way falling costs are forecast', 'The engineering of solar panels', 'The environmental benefits of solar power', 'Government subsidies for renewable energy'], 0,
                'Every sentence bears on the method by which forecasts are made and repeated.'),
            P(p23, 'The tone of the passage is best described as:',
                ['Critical of forecasting practice', 'Enthusiastic about renewable energy', 'Neutral and purely descriptive', 'Pessimistic about the cost of solar power'], 0,
                'The author faults forecasters for revising numbers instead of examining their method.'),
            P(p23, 'It can be inferred from the passage that forecasters have responded to their errors by:',
                ['Adjusting the figures without questioning the method', 'Abandoning long-term forecasts entirely', 'Adopting curved models of cost decline', 'Blaming interference by governments'], 0,
                'They are said to revise the next decade rather than examine the method that produced the error.'),

            /* ---------- Passage 24 ---------- */
            P(p24, 'According to the passage, a question left unanswered for a week is:',
                ['Worked on quietly by a part of the mind', 'Usually forgotten altogether', 'Answered eventually by someone else', 'Made permanently harder to solve'], 0,
                'The second sentence states this, adding that this part of the mind cannot be summoned on demand.'),
            P(p24, 'The tone of the passage is best described as:',
                ['Reflective and gently critical', 'Angry and denunciatory', 'Cheerful and encouraging', 'Cold and clinical'], 0,
                'The author muses on a loss suffered without notice rather than attacking anyone.'),
            P(p24, 'The purpose of the final sentence of the passage is to suggest that:',
                ['Convenience carries a hidden cost', 'Modern services have grown too expensive', 'Waiting ought to be charged for', 'Bills are rarely itemised accurately'], 0,
                'Convenience is said to be not free but merely billed elsewhere.'),
            P(p24, 'The author would most likely agree that:',
                ['Some kinds of thinking require unhurried time', 'Speed of response is the best measure of intelligence', 'Technology should be abandoned wherever possible', 'Waiting is always unpleasant and should be minimised'], 0,
                'The passage says a certain kind of thought is permitted only by waiting.'),

            /* ---------- Passage 25 ---------- */
            P(p25, 'According to the passage, the harm caused by automation is:',
                ['Concentrated among particular individuals', 'Spread evenly across the whole of society', 'Confined to the very young', 'Temporary in every case'], 0,
                'The closing sentence says the harm is concentrated while the benefit is diffuse.'),
            P(p25, 'The central argument of the passage is that:',
                ['Automation is defensible only if those it harms are owed something in return', 'Automation should be halted until its effects are understood', 'Aggregate employment figures are usually falsified', 'Older workers adapt more readily than is generally supposed'], 0,
                'The author frames the honest argument as one that admits harm and accepts an obligation.'),
            P(p25, 'The tone of the passage is best described as:',
                ['Reasoned and morally serious', 'Alarmed and hostile to technology', 'Light-hearted and dismissive', 'Resigned and hopeless'], 0,
                'The author argues carefully and closes on an explicit question of obligation.'),
            P(p25, 'The author would most likely agree that:',
                ['Society owes support to workers displaced by automation', 'Aggregate statistics adequately describe individual experience', 'Automation ought to be prevented by legislation', 'Displaced workers alone are responsible for their retraining'], 0,
                'The passage says a society that accepts the benefit owes something to those who bear the cost.')
        ]
    });
})();
