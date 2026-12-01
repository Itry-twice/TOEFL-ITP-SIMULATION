// Banco de preguntas estilo TOEFL ITP (Level 1)
// 140 preguntas: Listening 50, Structure 40, Reading 50
// Formato oficial ETS: Listening 35 min / Structure 25 min / Reading 55 min

window.EXAM_DATA = {
  sections: [
    {
      id: 'listening',
      name: 'Listening Comprehension',
      es: 'Comprensión Auditiva',
      time: 35 * 60, // segundos
      totalQuestions: 50,
      parts: [
        { key: 'partA', label: 'Part A — Short Conversations', esLabel: 'Parte A — Conversaciones cortas' },
        { key: 'partB', label: 'Part B — Extended Conversations', esLabel: 'Parte B — Conversaciones largas' },
        { key: 'partC', label: 'Part C — Short Talks', esLabel: 'Parte C — Charlas breves' },
      ],
    },
    {
      id: 'structure',
      name: 'Structure and Written Expression',
      es: 'Estructura y Expresión Escrita',
      time: 25 * 60,
      totalQuestions: 40,
      parts: [
        { key: 'partA', label: 'Part A — Sentence Completion', esLabel: 'Parte A — Completar oraciones' },
        { key: 'partB', label: 'Part B — Error Identification', esLabel: 'Parte B — Identificar errores' },
      ],
    },
    {
      id: 'reading',
      name: 'Reading Comprehension',
      es: 'Comprensión de Lectura',
      time: 55 * 60,
      totalQuestions: 50,
      parts: [],
    },
  ],
};

/* ============================================================
   LISTENING
   ============================================================ */
window.LISTENING = {
  // 30 conversaciones cortas
  partA: [
    {
      audio: 'Woman: Are you going to the library after class?\nMan: I would like to, but I have to meet my advisor at three.',
      q: 'What will the man probably do?',
      options: ['Go to the library', 'Meet with his advisor', 'Attend a class', 'Call a friend'],
      answer: 1,
    },
    {
      audio: 'Man: Did you get the tickets for the concert?\nWoman: They were sold out, so we will have to catch it another time.',
      q: 'What does the woman mean?',
      options: ['She already saw the concert', 'The tickets were too expensive', 'They will not be able to attend the concert', 'She bought two tickets'],
      answer: 2,
    },
    {
      audio: 'Woman: The weather report says it is going to rain all weekend.\nMan: There goes our camping trip.',
      q: 'What does the man imply?',
      options: ['They should still go camping', 'The trip may be canceled', 'The weather report is wrong', 'He does not like camping'],
      answer: 1,
    },
    {
      audio: 'Man: Could you tell me where the chemistry lab is?\nWoman: Sure. It is on the third floor, right next to the elevator.',
      q: 'Where does this conversation probably take place?',
      options: ['In a chemistry lab', 'In an elevator', 'In a building', 'At a train station'],
      answer: 2,
    },
    {
      audio: 'Woman: I thought you were going to drop that course.\nMan: I decided to stick with it after all.',
      q: 'What does the man mean?',
      options: ['He dropped the course', 'He kept the course', 'He joined another course', 'He will decide later'],
      answer: 1,
    },
    {
      audio: 'Man: Is this seat taken?\nWoman: No, go ahead. My friend is not coming.',
      q: 'What will the man probably do?',
      options: ['Leave the seat empty', 'Sit down', 'Look for his friend', 'Take the seat to the front'],
      answer: 1,
    },
    {
      audio: 'Woman: You look exhausted. Did you stay up all night?\nMan: I had a paper due this morning.',
      q: 'Why is the man tired?',
      options: ['He was writing a paper', 'He was reading the news', 'He could not sleep', 'He was at a party'],
      answer: 0,
    },
    {
      audio: 'Man: How did you do on the history exam?\nWoman: Not as well as I had hoped.',
      q: 'What does the woman mean?',
      options: ['She did very well', 'She is satisfied', 'She is disappointed with her grade', 'She has not received her grade'],
      answer: 2,
    },
    {
      audio: 'Woman: The bus is running twenty minutes late.\nMan: Figures. It always does during rush hour.',
      q: 'What does the man mean?',
      options: ['He is surprised the bus is late', 'He expected the bus to be late', 'The bus is on time', 'He will drive instead'],
      answer: 1,
    },
    {
      audio: 'Man: Would you like me to help you carry those boxes?\nWoman: That would be great. They are heavier than they look.',
      q: 'What will the man probably do?',
      options: ['Open the boxes', 'Buy some boxes', 'Help the woman carry the boxes', 'Leave the boxes alone'],
      answer: 2,
    },
    {
      audio: 'Woman: Do you think Professor Adams will accept my late assignment?\nMan: She is usually pretty strict about deadlines.',
      q: 'What does the man imply?',
      options: ['The professor will accept the assignment', 'The professor may not accept the assignment', 'The deadline was extended', 'The assignment is easy'],
      answer: 1,
    },
    {
      audio: 'Man: I cannot find my notes from the last lecture.\nWoman: Why do you not ask Sarah? She takes very detailed notes.',
      q: 'What does the woman suggest the man do?',
      options: ['Look for his notes again', 'Borrow notes from Sarah', 'Take better notes', 'Skip the lecture'],
      answer: 1,
    },
    {
      audio: 'Woman: The museum closes in half an hour.\nMan: Then we had better hurry if we want to see the exhibit.',
      q: 'What will they probably do?',
      options: ['Go home', 'Visit the exhibit quickly', 'Come back tomorrow', 'Wait outside'],
      answer: 1,
    },
    {
      audio: 'Man: I heard you got a job at the campus bookstore.\nWoman: Yes, but the pay is not much to write home about.',
      q: 'What does the woman mean?',
      options: ['The job pays well', 'The job pays poorly', 'She does not like writing', 'She is proud of the job'],
      answer: 1,
    },
    {
      audio: 'Woman: Have you seen my blue jacket? I left it in the cafeteria.\nMan: You might check the lost and found office.',
      q: 'What does the man suggest the woman do?',
      options: ['Buy a new jacket', 'Check the lost and found', 'Return to the cafeteria', 'Ask a friend'],
      answer: 1,
    },
    {
      audio: 'Man: This math problem is impossible.\nWoman: Have you tried working on it with a study group?\nMan: Not yet, but that is not a bad idea.',
      q: 'What will the man probably do?',
      options: ['Give up on the problem', 'Work on it with a study group', 'Ask the teacher to solve it', 'Copy the answer'],
      answer: 1,
    },
    {
      audio: 'Woman: The seminar has been moved to room 204.\nMan: Good thing you told me. I was about to go to the wrong room.',
      q: 'What does the man mean?',
      options: ['He knew about the change', 'He was going to the wrong room', 'He is already in room 204', 'He will not attend the seminar'],
      answer: 1,
    },
    {
      audio: 'Man: Do you want to grab some lunch together?\nWoman: I would, but I am on a tight budget this week.',
      q: 'What does the woman mean?',
      options: ['She is not hungry', 'She has little money', 'She already ate', 'She does not like the cafeteria'],
      answer: 1,
    },
    {
      audio: 'Woman: The professor postponed the quiz until Friday.\nMan: That gives me an extra day to study. I am relieved.',
      q: 'How does the man feel?',
      options: ['Disappointed', 'Relieved', 'Angry', 'Confused'],
      answer: 1,
    },
    {
      audio: 'Man: I am thinking of taking a photography class next semester.\nWoman: You will need a camera for that, and they are not cheap.',
      q: 'What does the woman imply?',
      options: ['The class is full', 'Cameras are expensive', 'The class is easy', 'He should not take the class'],
      answer: 1,
    },
    {
      audio: 'Woman: The lines at the registration office are really long today.\nMan: I know. I have been standing here for over an hour.',
      q: 'Where are the speakers?',
      options: ['At a cafeteria', 'At a registration office', 'In a classroom', 'At a bank'],
      answer: 1,
    },
    {
      audio: 'Man: How was your weekend at the beach?\nWoman: It rained the whole time, so we mostly stayed indoors.',
      q: 'What can be inferred about the woman\'s weekend?',
      options: ['She enjoyed the sun', 'She spent most of the time inside', 'She did not go to the beach', 'She went hiking'],
      answer: 1,
    },
    {
      audio: 'Woman: I cannot decide between the red and the blue sweater.\nMan: The blue one really brings out your eyes.',
      q: 'What does the man suggest?',
      options: ['Buy the red sweater', 'Buy the blue sweater', 'Buy both sweaters', 'Buy neither sweater'],
      answer: 1,
    },
    {
      audio: 'Man: This coffee tastes a little strange.\nWoman: It might have been sitting in the pot since this morning.',
      q: 'What does the woman imply about the coffee?',
      options: ['It is very fresh', 'It is old', 'It is too hot', 'It is too strong'],
      answer: 1,
    },
    {
      audio: 'Woman: Are you planning to attend the career fair tomorrow?\nMan: I would not miss it for the world.',
      q: 'What does the man mean?',
      options: ['He will definitely attend the fair', 'He cannot attend the fair', 'He does not want to go', 'He is traveling tomorrow'],
      answer: 0,
    },
    {
      audio: 'Man: The printer in the computer lab is broken again.\nWoman: It seems like it is always out of order.',
      q: 'What does the woman mean?',
      options: ['The printer was just fixed', 'The printer breaks frequently', 'The printer is new', 'She does not use the printer'],
      answer: 1,
    },
    {
      audio: 'Woman: Do you think the movie is worth seeing?\nMan: I heard it got mixed reviews, but I would not let that stop you.',
      q: 'What does the man mean?',
      options: ['The movie is terrible', 'She should not see it', 'She should decide for herself', 'He has already seen it'],
      answer: 2,
    },
    {
      audio: 'Man: I need to return these books, but the library closes at five.\nWoman: You have just enough time if you leave now.',
      q: 'What does the woman suggest?',
      options: ['Wait until tomorrow', 'Leave immediately', 'Keep the books', 'Call the library'],
      answer: 1,
    },
    {
      audio: 'Woman: I cannot believe how much reading we have this week.\nMan: Tell me about it. I have barely made a dent.',
      q: 'What does the man mean?',
      options: ['He finished the reading', 'He has done very little of the reading', 'He enjoys the reading', 'He has no reading to do'],
      answer: 1,
    },
    {
      audio: 'Man: Are you still looking for a part-time job?\nWoman: Actually, I got an offer from the tutoring center yesterday.',
      q: 'What does the woman mean?',
      options: ['She is still looking for a job', 'She accepted a job offer', 'She has a job offer', 'She turned down a job'],
      answer: 2,
    },
  ],

  // 2 conversaciones largas, 4 preguntas cada una
  partB: [
    {
      audio: [
        'Woman: Hi, Mark. I saw you checking out books on marine biology. Are you taking the course this term?',
        'Man: Yes, and I am really struggling with the reading load. The professor assigned five chapters this week alone.',
        'Woman: Five chapters is a lot. Have you tried the study sessions at the science learning center?',
        'Man: I have not. Do they actually help?',
        'Woman: They helped me a lot when I took biology last year. They have tutors who explain the material in simpler terms.',
        'Man: That sounds useful. When do they meet?',
        'Woman: They meet twice a week, on Tuesdays and Thursdays, at four in the afternoon.',
        'Man: Perfect. My only class on Thursday ends at three, so I can make it. Thanks for the tip.',
      ].join('\n'),
      questions: [
        { q: 'What is the main topic of the conversation?', options: ['The cost of textbooks', 'Help with a difficult course', 'A trip to the library', 'Choosing a major'], answer: 1 },
        { q: 'What is the man\'s problem?', options: ['He cannot afford his books', 'He is failing marine biology', 'He is having trouble with the reading load', 'He missed several classes'], answer: 2 },
        { q: 'When do the study sessions take place?', options: ['Tuesdays and Thursdays at four', 'Mondays and Wednesdays at three', 'Tuesdays and Thursdays at three', 'Every day at four'], answer: 0 },
        { q: 'What will the man probably do next?', options: ['Drop the course', 'Attend a study session', 'Ask the professor for extra credit', 'Buy a study guide'], answer: 1 },
      ],
    },
    {
      audio: [
        'Man: Excuse me, I would like to register for the community service program. Is this the right office?',
        'Woman: It is. Are you a first-time volunteer?',
        'Man: Yes, I have never done this before. What kind of opportunities are available?',
        'Woman: We have several. You can tutor elementary students, help at the local food bank, or work at the animal shelter.',
        'Man: The animal shelter sounds interesting. Do I need any special training?',
        'Woman: You will need to attend a short orientation session this Saturday morning. It takes about two hours.',
        'Man: Saturday works for me. Is there anything I should bring?',
        'Woman: Just a form of identification. We will provide all the training materials.',
        'Man: Great. I will be there.',
      ].join('\n'),
      questions: [
        { q: 'Why does the man go to the office?', options: ['To register for a program', 'To adopt an animal', 'To ask for directions', 'To pay a fee'], answer: 0 },
        { q: 'Which opportunity does the man choose?', options: ['Tutoring students', 'The food bank', 'The animal shelter', 'The library'], answer: 2 },
        { q: 'What is required before the man can start?', options: ['A background check', 'An orientation session', 'A letter of recommendation', 'A small payment'], answer: 1 },
        { q: 'What should the man bring on Saturday?', options: ['Training materials', 'Food for the animals', 'A form of identification', 'A permission slip'], answer: 2 },
      ],
    },
  ],

  // 3 charlas breves, 4 preguntas cada una
  partC: [
    {
      audio: [
        'Narrator: Questions 31 through 34. Listen to a short talk about the history of chocolate.',
        'Speaker: Chocolate has a long and fascinating history that stretches back more than three thousand years. The cacao tree, which grows in the warm, humid regions near the equator, produces pods containing cacao beans. The ancient Maya and Aztec peoples of Central America were among the first to use these beans. They ground them into a paste and mixed them with water and spices to create a bitter drink that was reserved for royalty and religious ceremonies. In fact, cacao beans were so valuable that they were sometimes used as money. When Spanish explorers arrived in the Americas in the sixteenth century, they brought cacao back to Europe. There, sugar was added to the drink, making it sweet and popular among the wealthy. It was not until the nineteenth century, with the invention of new machines, that solid chocolate bars were produced on a large scale and became affordable for ordinary people.',
      ].join('\n'),
      questions: [
        { q: 'What is the talk mainly about?', options: ['How to grow cacao trees', 'The history of chocolate', 'Ancient religious ceremonies', 'The invention of machines'], answer: 1 },
        { q: 'Who were among the first people to use cacao beans?', options: ['Spanish explorers', 'European merchants', 'The Maya and Aztec peoples', 'Nineteenth-century inventors'], answer: 2 },
        { q: 'According to the talk, what was done with cacao beans besides making a drink?', options: ['They were used as money', 'They were used to build homes', 'They were given to children', 'They were thrown away'], answer: 0 },
        { q: 'When did chocolate bars become affordable for ordinary people?', options: ['In the sixteenth century', 'In the nineteenth century', 'Three thousand years ago', 'In the twentieth century'], answer: 1 },
      ],
    },
    {
      audio: [
        'Narrator: Questions 35 through 38. Listen to a talk about the migration of monarch butterflies.',
        'Speaker: Every year, millions of monarch butterflies travel thousands of kilometers from Canada and the northern United States to the forests of central Mexico. This journey, which can cover more than four thousand kilometers, is one of the most remarkable migrations in the animal kingdom. What makes it even more astonishing is that no single butterfly completes the entire round trip. The butterflies that arrive in Mexico in the fall have never been there before; the journey is completed over several generations. Scientists believe the monarchs use a combination of the position of the sun and an internal magnetic compass to find their way. Unfortunately, the monarch population has declined sharply in recent years, mainly because the milkweed plants they depend on are disappearing due to the use of certain chemicals and the expansion of farmland. Conservation groups are now working to protect both the butterflies and the plants they need to survive.',
      ].join('\n'),
      questions: [
        { q: 'What is the main topic of the talk?', options: ['The life cycle of a butterfly', 'The migration of monarch butterflies', 'The forests of Canada', 'Farming in Mexico'], answer: 1 },
        { q: 'How far can the monarch migration cover?', options: ['More than four thousand kilometers', 'About four hundred kilometers', 'Less than one hundred kilometers', 'Over ten thousand kilometers'], answer: 0 },
        { q: 'According to the talk, why has the monarch population declined?', options: ['Because of cold weather', 'Because milkweed plants are disappearing', 'Because of too many predators', 'Because the butterflies cannot migrate'], answer: 1 },
        { q: 'How do monarchs find their way during migration?', options: ['By following rivers', 'Using the sun and an internal compass', 'By following other animals', 'Using landmarks'], answer: 1 },
      ],
    },
    {
      audio: [
        'Narrator: Questions 39 through 42. Listen to a talk about the benefits of studying a second language.',
        'Speaker: Research has shown that learning a second language offers far more than the ability to communicate in a foreign country. Studies indicate that bilingual people tend to have better problem-solving skills and greater mental flexibility. When a person switches between two languages, the brain must constantly manage and select between competing words and rules, and this exercise appears to strengthen the areas of the brain responsible for attention and control. Some studies even suggest that being bilingual may delay the onset of age-related memory loss by several years. In addition to cognitive benefits, learning another language can improve career opportunities, since employers increasingly value workers who can interact with international clients. It can also deepen our understanding of other cultures, allowing us to appreciate different ways of thinking and living. Whether you begin as a child or as an adult, the advantages of becoming bilingual are well worth the effort.',
      ].join('\n'),
      questions: [
        { q: 'What is the talk mainly about?', options: ['How children learn languages', 'The benefits of studying a second language', 'The history of language', 'Why languages disappear'], answer: 1 },
        { q: 'According to the talk, what happens in the brain of a bilingual person?', options: ['It grows new cells', 'It must manage and select between languages', 'It stops developing', 'It only stores one language'], answer: 1 },
        { q: 'What might bilingualism delay, according to some studies?', options: ['Physical aging', 'Age-related memory loss', 'The need to exercise', 'Career changes'], answer: 1 },
        { q: 'What is mentioned as a career benefit of learning a language?', options: ['Higher starting salary', 'The ability to work with international clients', 'More vacation time', 'A guaranteed promotion'], answer: 1 },
      ],
    },
  ],
};

/* ============================================================
   STRUCTURE
   ============================================================ */
window.STRUCTURE = {
  // 15 oraciones para completar
  partA: [
    { stem: '____ a good idea to start the project early.', options: ['It is', 'There is', 'This is', 'That are'], answer: 0 },
    { stem: 'The professor asked the students ____ their essays by Friday.', options: ['hand in', 'to hand in', 'handing in', 'handed in'], answer: 1 },
    { stem: 'Neither the students nor the teacher ____ satisfied with the result.', options: ['were', 'was', 'are', 'have been'], answer: 1 },
    { stem: 'The company has ____ employees this year than it did last year.', options: ['many', 'more', 'most', 'much'], answer: 1 },
    { stem: 'By the time the guests arrived, dinner ____ ready.', options: ['has been', 'was already', 'had already been', 'is'], answer: 2 },
    { stem: 'The scientist, ____ work is widely respected, won the award.', options: ['who', 'whom', 'whose', 'which'], answer: 2 },
    { stem: 'If I ____ more time, I would have finished the report.', options: ['had had', 'have', 'would have', 'had'], answer: 0 },
    { stem: 'The museum is open every day ____ Mondays.', options: ['except for', 'in spite of', 'because of', 'in addition to'], answer: 0 },
    { stem: 'She was ____ tired that she fell asleep immediately.', options: ['such', 'so', 'too', 'very'], answer: 1 },
    { stem: 'The report should be submitted ____ no later than noon.', options: ['by', 'until', 'at', 'in'], answer: 0 },
    { stem: '____ the heavy traffic, we arrived at the airport on time.', options: ['Although', 'Despite', 'Because', 'Since'], answer: 1 },
    { stem: 'The new policy will take effect ____ of next month.', options: ['at the beginning', 'in beginning', 'on beginning', 'for the beginning'], answer: 0 },
    { stem: 'It is important that every student ____ the safety rules.', options: ['knows', 'know', 'knew', 'has known'], answer: 1 },
    { stem: 'The hotel room, ____ was expensive, did not even have hot water.', options: ['that', 'what', 'which', 'where'], answer: 2 },
    { stem: 'Hardly had we sat down ____ the movie began.', options: ['when', 'than', 'that', 'then'], answer: 0 },
  ],

  // 25 identificacion de errores. El texto usa ^ ^ para marcar las 4 partes subrayadas (A, B, C, D).
  partB: [
    { text: 'The committee ^has decided^ that the meeting ^will be postponed^ until the members ^can all attend^ ^it^.', answer: 3 },
    { text: 'Each of the students ^were asked^ to bring ^his or her^ own ^materials^ to the ^laboratory^.', answer: 0 },
    { text: 'She ^is one of^ the few researchers who ^has^ published a paper ^on^ this ^subject^.', answer: 1 },
    { text: 'The book, ^along with^ the pen and the notebook, ^were^ left on ^the desk^ ^by mistake^.', answer: 1 },
    { text: 'He ^has been working^ in the laboratory ^since^ he ^has graduated^ from ^the university^.', answer: 2 },
    { text: 'Neither of the two solutions ^seem^ to ^be^ effective enough ^to solve^ the ^problem^.', answer: 0 },
    { text: 'The teacher asked the students ^to not^ leave ^the classroom^ until ^they had^ finished ^the exam^.', answer: 0 },
    { text: 'The number of people ^who^ speak English as a second language ^are^ increasing ^rapidly^ ^every year^.', answer: 1 },
    { text: 'Despite of ^the rain^, the ^construction^ workers continued ^to work^ on the ^new bridge^.', answer: 0 },
    { text: 'The manager, ^as well as^ his assistants, ^were^ responsible for ^the mistake^ in the ^report^.', answer: 1 },
    { text: 'I would rather ^to stay^ at home this weekend ^than^ go to the crowded ^shopping^ ^center^.', answer: 0 },
    { text: 'The new software ^is^ not only ^more faster^ but also ^more reliable^ than the ^old one^.', answer: 1 },
    { text: 'She ^must have^ finished the project yesterday, ^but^ she did not, ^so^ she had to ^work late^.', answer: 0 },
    { text: 'There ^was^ a large amount of people ^waiting^ in line ^to buy^ tickets for the ^concert^.', answer: 0 },
    { text: 'The professor suggested that the student ^revises^ his paper before ^submitting^ it ^for^ the ^final grade^.', answer: 0 },
    { text: 'By the time ^he will arrive^ at the station, the train ^will have^ already ^left^ the ^platform^.', answer: 0 },
    { text: 'The reason ^he was late^ to the meeting ^was because^ his car ^broke down^ on the ^highway^.', answer: 1 },
    { text: 'Many of the problems ^faced^ by the company ^could have been^ avoided if better ^decisions^ ^were made^.', answer: 0 },
    { text: 'She enjoys ^to read^ novels ^more than^ she enjoys ^watching^ television in her ^free time^.', answer: 0 },
    { text: 'The amount of information ^available^ on the Internet ^are^ so great that it is ^difficult^ to ^process^.', answer: 1 },
    { text: 'He is ^interested^ in learning ^more about^ the culture and ^to visit^ the historical ^sites^ of the country.', answer: 2 },
    { text: 'If the weather ^would have been^ better, we ^would have gone^ to the beach instead of ^staying^ ^at home^.', answer: 0 },
    { text: 'The students, ^tired from^ the long journey, ^was happy^ to finally ^reach^ their ^destination^.', answer: 1 },
    { text: 'It is essential that every employee ^is^ familiar with the new ^safety^ procedures ^before^ beginning ^work^.', answer: 0 },
    { text: 'The speaker ^emphasized^ the importance of ^practicing^ every day and ^to review^ the material ^regularly^.', answer: 2 },
  ],
};

/* ============================================================
   READING
   ============================================================ */
window.READING = [
  {
    title: 'The Ancient Silk Road',
    passage: [
      'The Silk Road was not a single road but a vast network of trade routes that connected East Asia with the Mediterranean world for more than a thousand years. It received its name from the valuable silk that was carried along these routes from China to the West, though many other goods also traveled the same paths, including spices, glass, paper, and precious metals.',
      'The routes developed gradually, beginning around the second century B.C., when the Han Dynasty of China sought to establish contact with distant lands. As merchants moved goods from one region to another, they rarely traveled the entire distance themselves. Instead, goods were passed from one trader to the next, often changing hands many times before reaching their final destination. This system made the journey slow and expensive, but it also allowed ideas and technologies to spread along with the merchandise.',
      'Among the most important things to travel the Silk Road were not goods at all, but ideas. Buddhism, which originated in India, spread eastward into China and beyond largely along these routes. Techniques for making paper, and later for printing, moved westward. The exchange of such knowledge transformed the societies it touched.',
      'The Silk Road began to decline in the fifteenth century, partly because sea routes became faster and safer for long-distance trade, and partly because political changes made overland travel more dangerous. Although the original routes are no longer used for trade, their influence is still felt today in the many cultural connections they created between distant peoples.',
    ].join('\n\n'),
    questions: [
      { q: 'What is the main idea of the passage?', options: ['Silk was the only product traded on the Silk Road', 'The Silk Road was a network that traded goods and ideas between distant regions', 'The Silk Road was created by the Han Dynasty', 'Sea routes quickly replaced the Silk Road'], answer: 1 },
      { q: 'The word "vast" in paragraph 1 is closest in meaning to', options: ['ancient', 'enormous', 'unknown', 'complicated'], answer: 1 },
      { q: 'According to the passage, merchants on the Silk Road generally', options: ['traveled the entire route themselves', 'only traded in silk', 'passed goods from one trader to another', 'avoided contact with foreign cultures'], answer: 2 },
      { q: 'The word "it" in paragraph 3 refers to', options: ['Buddhism', 'China', 'the route', 'paper'], answer: 0 },
      { q: 'Which of the following traveled westward along the Silk Road according to the passage?', options: ['The techniques for making paper', 'The technique for making silk', 'The Chinese language', 'The Buddhist religion alone'], answer: 0 },
      { q: 'The word "transformed" in paragraph 3 is closest in meaning to', options: ['divided', 'preserved', 'changed', 'weakened'], answer: 2 },
      { q: 'Why did the Silk Road begin to decline?', options: ['The demand for silk disappeared', 'Sea routes became faster and safer', 'The Han Dynasty collapsed', 'Merchants stopped trading goods'], answer: 1 },
      { q: 'It can be inferred from the passage that the Silk Road', options: ['was a single well-paved road', 'only carried goods from China', 'facilitated cultural exchange', 'was built by the Romans'], answer: 2 },
      { q: 'The author mentions Buddhism in order to', options: ['describe a religion that originated in China', 'give an example of an idea that spread along the Silk Road', 'explain why the Silk Road declined', 'compare it with other religions'], answer: 1 },
      { q: 'Which of the following best describes the organization of the passage?', options: ['A description of the rise, importance, and decline of the Silk Road', 'A comparison of land and sea trade', 'A list of goods traded in ancient times', 'A biography of the Han Dynasty'], answer: 0 },
    ],
  },
  {
    title: 'Life in the Deep Ocean',
    passage: [
      'The deep ocean is one of the most extreme environments on Earth. Below a depth of about one thousand meters, sunlight cannot reach, the water is near freezing, and the pressure is strong enough to crush most objects. Despite these harsh conditions, the deep sea is far from empty. Scientists estimate that millions of species may live there, most of which have never been seen by humans.',
      'Because there is no sunlight, plants cannot grow in the deep ocean. As a result, most deep-sea animals rely on food that sinks down from the surface, often in the form of dead organisms. This is called marine snow. However, in the late 1970s, scientists made a surprising discovery: entire communities of animals living around hydrothermal vents on the ocean floor. These vents release hot, mineral-rich water from beneath the Earth\'s crust.',
      'The animals around hydrothermal vents do not depend on sunlight at all. Instead, they depend on bacteria that produce energy from the chemicals in the vent water, a process known as chemosynthesis. Giant tube worms, clams, and shrimp all feed on or live with these bacteria. This discovery changed our understanding of life on Earth, because it showed that life can exist without sunlight.',
      'Studying the deep ocean is extremely difficult because of the crushing pressure and the darkness. Researchers use special submarines and remote-controlled vehicles to explore these depths. Every expedition brings back new and strange creatures, reminding us how little we still know about the planet we call home.',
    ].join('\n\n'),
    questions: [
      { q: 'What is the passage mainly about?', options: ['The dangers of submarines', 'Life in the deep ocean', 'The process of chemosynthesis', 'How marine snow is formed'], answer: 1 },
      { q: 'The word "extreme" in paragraph 1 is closest in meaning to', options: ['common', 'severe', 'remote', 'ordinary'], answer: 1 },
      { q: 'Why cannot plants grow in the deep ocean?', options: ['The water is too salty', 'There is no sunlight', 'The pressure is too low', 'The temperature is too high'], answer: 1 },
      { q: 'The phrase "marine snow" in paragraph 2 refers to', options: ['frozen water in the deep sea', 'dead organisms sinking from the surface', 'bacteria near vents', 'minerals from the ocean floor'], answer: 1 },
      { q: 'What did scientists discover in the late 1970s?', options: ['Plants growing in the dark', 'Communities of animals around hydrothermal vents', 'Sunlight reaching the ocean floor', 'A new kind of submarine'], answer: 1 },
      { q: 'The word "they" in paragraph 3 refers to', options: ['scientists', 'bacteria', 'animals', 'hydrothermal vents'], answer: 2 },
      { q: 'According to the passage, what do animals near hydrothermal vents depend on?', options: ['Sunlight from above', 'Bacteria that produce energy from chemicals', 'Marine snow from the surface', 'Plants that grow on rocks'], answer: 1 },
      { q: 'Why was the discovery at hydrothermal vents important?', options: ['It proved the ocean was warmer than expected', 'It showed that life can exist without sunlight', 'It found new sources of oil', 'It explained how marine snow forms'], answer: 1 },
      { q: 'The word "crushing" in paragraph 4 is closest in meaning to', options: ['intense', 'gentle', 'changing', 'freezing'], answer: 0 },
      { q: 'What can be inferred about our knowledge of the deep ocean?', options: ['It is complete', 'It is still very limited', 'It is growing slower each year', 'It is no longer changing'], answer: 1 },
    ],
  },
  {
    title: 'The Science of Sleep',
    passage: [
      'Every night, most people spend about a third of their lives asleep, yet sleep remains one of the least understood human activities. Scientists have long asked why we need sleep, and although several theories exist, no single explanation has been universally accepted. What is clear, however, is that sleep is essential: animals deprived of sleep for long periods become ill and may even die.',
      'Sleep is divided into several stages that repeat in cycles throughout the night. One of the most important stages is called REM sleep, or rapid eye movement sleep, during which the eyes move quickly behind closed lids and most dreaming occurs. Interestingly, the brain is highly active during REM sleep, almost as active as when a person is awake. Because of this, REM sleep is sometimes called paradoxical sleep.',
      'One leading theory suggests that sleep helps to consolidate memory. According to this view, the brain uses sleep to strengthen and organize information learned during the day. Experiments have shown that people who sleep after learning a new task often perform better on tests the next day than those who stay awake. This has led many experts to advise students not to sacrifice sleep before an important exam.',
      'Another theory holds that sleep allows the brain to clear away waste products that build up during waking hours. Regardless of which theory proves correct, the message from modern research is consistent: getting enough sleep is one of the most important things a person can do for their health and mental performance.',
    ].join('\n\n'),
    questions: [
      { q: 'What is the main purpose of the passage?', options: ['To describe the stages of sleep', 'To explain why sleep is important and why we need it', 'To compare REM and non-REM sleep', 'To describe dreaming'], answer: 1 },
      { q: 'The word "deprived" in paragraph 1 is closest in meaning to', options: ['cured', 'denied', 'rewarded', 'freed'], answer: 1 },
      { q: 'What is characteristic of REM sleep?', options: ['The body is completely still', 'The eyes move rapidly and most dreaming occurs', 'The brain is inactive', 'It happens only once per night'], answer: 1 },
      { q: 'Why is REM sleep called "paradoxical sleep"?', options: ['Because the brain is very active even though the person is asleep', 'Because it is easy to wake someone', 'Because it only happens in the morning', 'Because no dreaming occurs'], answer: 0 },
      { q: 'According to one theory, how does sleep help memory?', options: ['It erases useless memories', 'It strengthens and organizes information', 'It replaces old memories with new ones', 'It prevents the brain from working'], answer: 1 },
      { q: 'What does the evidence about learning and sleep suggest?', options: ['Sleeping before a test is harmful', 'Students should sleep after learning to perform better', 'Studying is more important than sleep', 'Memory is unaffected by sleep'], answer: 1 },
      { q: 'The word "consolidate" in paragraph 3 is closest in meaning to', options: ['weaken', 'strengthen', 'forget', 'delay'], answer: 1 },
      { q: 'According to the passage, what happens to animals that do not sleep for long periods?', options: ['They become stronger', 'They become ill and may die', 'They learn faster', 'They sleep less later'], answer: 1 },
      { q: 'What does the author suggest students do before an exam?', options: ['Study all night', 'Get enough sleep', 'Drink coffee', 'Exercise instead of sleeping'], answer: 1 },
      { q: 'Which of the following is mentioned as a possible function of sleep?', options: ['Removing waste products from the brain', 'Increasing heart rate', 'Reducing the need for food', 'Improving eyesight'], answer: 0 },
    ],
  },
  {
    title: 'The Rise of Public Libraries',
    passage: [
      'Today, public libraries are found in nearly every town and city in the developed world, but this was not always the case. For much of history, books were rare and expensive, and access to them was limited to the wealthy or to members of religious institutions. The idea that ordinary people should have free access to books is relatively modern.',
      'The first libraries open to the general public appeared in Europe in the seventeenth century, but true public libraries, supported by taxes and open to everyone, did not become widespread until the nineteenth century. This change was driven by several forces. The Industrial Revolution created a need for educated workers who could read instructions and operate machinery. At the same time, reformers argued that public libraries would help workers spend their free time in a useful and moral way.',
      'The development of public libraries was closely tied to the growth of public education. As more children learned to read, there was a growing demand for reading material. Libraries met this demand, and in doing so, they encouraged even more reading. The two institutions, schools and libraries, grew up together and reinforced each other.',
      'In the twenty-first century, libraries have faced new challenges from the rise of the Internet and digital books. Rather than disappearing, however, many libraries have adapted by offering computers, Internet access, and digital collections alongside traditional books. In this way, the library remains what it has always been: a place where anyone, regardless of wealth or background, can come to learn.',
    ].join('\n\n'),
    questions: [
      { q: 'What is the passage mainly about?', options: ['How books became expensive', 'The development of public libraries', 'The Industrial Revolution', 'The history of the Internet'], answer: 1 },
      { q: 'According to the passage, who had access to books in early history?', options: ['Everyone', 'Only the wealthy and religious institutions', 'Only children', 'Only government officials'], answer: 1 },
      { q: 'When did true public libraries become widespread?', options: ['In the seventeenth century', 'In the nineteenth century', 'In the twenty-first century', 'In ancient times'], answer: 1 },
      { q: 'The word "widespread" in paragraph 2 is closest in meaning to', options: ['common', 'rare', 'expensive', 'temporary'], answer: 0 },
      { q: 'What did the Industrial Revolution create, according to the passage?', options: ['A need for more books', 'A need for educated workers', 'A decline in reading', 'A need for religious institutions'], answer: 1 },
      { q: 'The word "they" in paragraph 3 refers to', options: ['children', 'schools', 'libraries', 'books'], answer: 2 },
      { q: 'How did libraries and schools affect each other?', options: ['They competed for readers', 'They reinforced each other', 'They had no connection', 'Schools replaced libraries'], answer: 1 },
      { q: 'What challenge do libraries face in the twenty-first century?', options: ['A lack of readers', 'The rise of the Internet and digital books', 'A shortage of books', 'The closing of schools'], answer: 1 },
      { q: 'The word "adapted" in paragraph 4 is closest in meaning to', options: ['disappeared', 'adjusted', 'failed', 'expanded slowly'], answer: 1 },
      { q: 'What does the author suggest about the future of libraries?', options: ['They will disappear', 'They will continue by offering new services', 'They will only offer digital books', 'They will become private'], answer: 1 },
    ],
  },
  {
    title: 'Coral Reefs in Danger',
    passage: [
      'Coral reefs are often called the rainforests of the sea because of the extraordinary variety of life they support. Although they cover less than one percent of the ocean floor, they are home to about a quarter of all marine species. Fish, crabs, sea turtles, and countless other creatures depend on reefs for food and shelter. Reefs also protect coastlines from storms and provide food and income for millions of people.',
      'Despite their importance, coral reefs around the world are in serious danger. One major threat is rising ocean temperatures. Corals are very sensitive to heat, and when the water becomes too warm, they expel the colorful algae that live inside them and provide them with food. Without these algae, the corals turn white, a condition known as coral bleaching. Bleached corals are weak and often die if the water does not cool down soon enough.',
      'A second threat comes from pollution. Runoff from farms and cities carries chemicals and sediment into the ocean, which can smother the corals and reduce the light they need to grow. Overfishing also harms reefs by removing fish that help keep the reef healthy by eating harmful algae.',
      'Scientists and conservation groups are working to save the reefs. Some are growing corals in nurseries and then planting them on damaged reefs. Others are working to reduce pollution and establish protected areas where fishing is limited. The hope is that these efforts, combined with global action to slow climate change, will allow the reefs to recover.',
    ].join('\n\n'),
    questions: [
      { q: 'Why are coral reefs called the rainforests of the sea?', options: ['Because they are green', 'Because of the variety of life they support', 'Because they are found in rainforests', 'Because they receive a lot of rain'], answer: 1 },
      { q: 'The word "extraordinary" in paragraph 1 is closest in meaning to', options: ['average', 'remarkable', 'small', 'natural'], answer: 1 },
      { q: 'About what fraction of marine species live on reefs?', options: ['Half', 'One quarter', 'One percent', 'Three quarters'], answer: 1 },
      { q: 'What happens during coral bleaching?', options: ['Corals become more colorful', 'Corals expel their algae and turn white', 'Corals grow faster', 'Corals move to cooler water'], answer: 1 },
      { q: 'The word "they" in paragraph 2 refers to', options: ['corals', 'algae', 'oceans', 'scientists'], answer: 0 },
      { q: 'What causes coral bleaching, according to the passage?', options: ['Pollution from ships', 'Rising ocean temperatures', 'Overfishing', 'Excess sunlight'], answer: 1 },
      { q: 'How does pollution harm corals?', options: ['It makes the water too cold', 'It carries chemicals and sediment that smother the corals', 'It attracts predators', 'It increases the light they receive'], answer: 1 },
      { q: 'How does overfishing harm reefs?', options: ['It removes fish that eat harmful algae', 'It increases the number of predators', 'It reduces water temperature', 'It adds chemicals to the water'], answer: 0 },
      { q: 'The word "recover" in paragraph 4 is closest in meaning to', options: ['collapse', 'return to health', 'move away', 'change color'], answer: 1 },
      { q: 'Which of the following is mentioned as an effort to save reefs?', options: ['Growing corals in nurseries and planting them', 'Painting the corals', 'Moving reefs to the poles', 'Building walls around reefs'], answer: 0 },
    ],
  },
];
