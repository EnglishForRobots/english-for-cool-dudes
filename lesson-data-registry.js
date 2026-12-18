/* ═══════════════════════════════════════════════════════════════
   TUBE LESSON — COMPLETE RICH DATA
   This is the flagship template. Every future lesson follows 
   exactly this structure. Copy, fill in, done.
   
   HOW TO ADD A NEW LESSON:
   1. Copy this entire block
   2. Change the key (e.g. 'sandwich-beginner')
   3. Fill in all sections with content from your lesson
   4. Add the key to LESSON_VOCAB_REGISTRY in lesson-completion-rewards.js
   5. Done — review game works automatically
═══════════════════════════════════════════════════════════════ */

const LESSON_DATA_REGISTRY = {

  'london-underground-beginner': {

    // ── IDENTITY ─────────────────────────────────────────────
    id:    'london-underground-beginner',
    title: 'The London Underground',
    level: 'Beginner',
    track: 'beginner',
    emoji: '🚇',
    badge: 'Tube Expert',

    // ── VOCAB ────────────────────────────────────────────────
    // word: the target word
    // definition: clear simple definition
    // example: a sentence using the word, with ___ where the word goes
    // distractors: 2-3 wrong answers for gap fill (should be plausible)
    vocab: [
      {
        word:        'platform',
        definition:  'The area at a station where you wait for the train and get on or off',
        example:     'Stand back from the edge of the ___ — the train is arriving!',
        distractors: ['carriage', 'tunnel', 'station'],
      },
      {
        word:        'journey',
        definition:  'A trip from one place to another, especially by transport',
        example:     'The ___ from London to Heathrow takes about 50 minutes on the Tube.',
        distractors: ['delay', 'platform', 'ticket'],
      },
      {
        word:        'carriage',
        definition:  'One section of a train — like a room on wheels with seats inside',
        example:     'Please move down inside the ___ to make space for other passengers.',
        distractors: ['platform', 'tunnel', 'journey'],
      },
      {
        word:        'delay',
        definition:  'When something is late and does not arrive at the expected time',
        example:     'We apologise for the ___ — the train will arrive in 8 minutes.',
        distractors: ['journey', 'signal', 'platform'],
      },
      {
        word:        'crowded',
        definition:  'Full of people — the opposite of empty',
        example:     'The Central Line is extremely ___ during rush hour every morning.',
        distractors: ['delayed', 'fast', 'business'],
      },
      {
        word:        'underground',
        definition:  'Below the ground — tunnels and railways built beneath a city',
        example:     'London\'s ___ railway opened in 1863 and is the oldest in the world.',
        distractors: ['overground', 'subway', 'metro'],
      },
      {
        word:        'Oyster card',
        definition:  'The blue card Londoners use to pay for the Tube, buses and trains',
        example:     'Tap your ___ on the yellow reader before you go through the gate.',
        distractors: ['travel card', 'ticket', 'pass'],
      },
      {
        word:        'Mind the gap',
        definition:  'The warning to be careful of the space between the train and the platform',
        example:     '"___!" — you hear this announcement at every London Underground station.',
        distractors: ['Watch your step', 'Hold the door', 'Stand clear'],
      },
    ],

    // ── GRAMMAR ──────────────────────────────────────────────
    // topic: the grammar point covered in this lesson
    // rule: simple explanation shown to class before exercises
    // exercises: gap-fill questions testing the grammar point
    //   sentence: the sentence with ___ where the answer goes
    //   answer: the correct word/phrase
    //   wrong: 3 wrong options (make them believable — common errors)
    //   explain: one-line explanation shown after answering
    grammar: {
      topic: 'Superlatives',
      rule:  'Short adjectives (1-2 syllables): add -EST → old → the oldest. Long adjectives (3+ syllables): use MOST → the most famous. Always use THE before a superlative.',
      exercises: [
        {
          sentence: 'The London Underground is ___ underground railway in the world.',
          answer:   'the oldest',
          wrong:    ['the most old', 'the older', 'oldest'],
          explain:  '"Old" is short → use -EST → "the oldest". Never "most old".',
        },
        {
          sentence: 'The Tube map is one of ___ graphic designs in history.',
          answer:   'the most famous',
          wrong:    ['the famousest', 'the more famous', 'the most fame'],
          explain:  '"Famous" has 2 syllables → use MOST → "the most famous".',
        },
        {
          sentence: 'Which is ___ station on the London Underground?',
          answer:   'the busiest',
          wrong:    ['the most busy', 'the more busiest', 'busiest'],
          explain:  '"Busy" → "busiest" (y changes to i). Always add THE.',
        },
        {
          sentence: 'Beck\'s design was ___ idea in transport history.',
          answer:   'the best',
          wrong:    ['the most good', 'the goodest', 'the most better'],
          explain:  'Irregular superlative: good → better → THE BEST.',
        },
      ],
    },

    // ── GRAMMAR 2 ─────────────────────────────────────────────
    // Second grammar point — prepositions of time
    grammar2: {
      topic: 'Prepositions of time: IN / ON / AT',
      rule:  'IN = months, years, seasons (in 1863, in January). ON = days and dates (on Monday, on 10 January). AT = clock times (at 8am, at midnight).',
      exercises: [
        {
          sentence: 'The Underground opened ___ 10 January 1863.',
          answer:   'on',
          wrong:    ['in', 'at', 'during'],
          explain:  'Specific date → ON. "On 10 January 1863."',
        },
        {
          sentence: 'Harry Beck designed the map ___ 1931.',
          answer:   'in',
          wrong:    ['on', 'at', 'by'],
          explain:  'Year → IN. "In 1931."',
        },
        {
          sentence: 'The Night Tube runs ___ midnight on Fridays.',
          answer:   'at',
          wrong:    ['in', 'on', 'from'],
          explain:  'Clock time → AT. "At midnight."',
        },
        {
          sentence: 'The Tube is very crowded ___ rush hour.',
          answer:   'at',
          wrong:    ['in', 'on', 'from'],
          explain:  'Rush hour = a specific time period → AT. "At rush hour."',
        },
      ],
    },

    // ── SENTENCE BUILDER ────────────────────────────────────
    // Students tap words in the correct order
    // words: all the words shuffled (game shuffles them again)
    // answer: the correct sentence
    // hint: a small clue shown below
    sentences: [
      {
        words:  ['oldest', 'The', 'underground', 'in', 'the', 'Tube', 'the', 'world', 'is', 'railway'],
        answer: 'The Tube is the oldest underground railway in the world',
        hint:   '🌍 Superlative + fact about the Tube',
      },
      {
        words:  ['careful', 'space', 'be', 'train', 'the', 'the', 'of', 'and', 'the', 'platform', 'between'],
        answer: 'be careful of the space between the train and the platform',
        hint:   '📢 What does "Mind the gap" mean?',
      },
      {
        words:  ['the', 'card', 'tap', 'yellow', 'Oyster', 'your', 'on', 'reader'],
        answer: 'tap your Oyster card on the yellow reader',
        hint:   '💳 How do you pay for the Tube?',
      },
      {
        words:  ['Beck', 'map', 'Harry', 'the', 'like', 'drew', 'circuit', 'diagram', 'an', 'electrical'],
        answer: 'Harry Beck drew the map like an electrical circuit diagram',
        hint:   '🗺️ Who designed the Tube map and how?',
      },
    ],

    // ── WORD BUILDER ────────────────────────────────────────
    // Letters are scrambled — students rebuild the word
    // The game shows the definition as a clue
    // These should be vocab words from the lesson
    word_builder: [
      { word:'platform',  definition:'Where you wait for the train' },
      { word:'carriage',  definition:'One section of a train' },
      { word:'crowded',   definition:'Full of people' },
      { word:'journey',   definition:'A trip from A to B' },
      { word:'delay',     definition:'When the train is late' },
      { word:'oyster',    definition:'The card you tap to pay' },
    ],

    // ── TRUE / FALSE ─────────────────────────────────────────
    // Fun facts and deliberate mistakes — class shouts the answer
    // correct: true or false
    // reveal: the explanation shown after answering
    true_false: [
      {
        statement: 'The London Underground is the OLDEST underground railway in the world.',
        correct:   true,
        reveal:    '✅ TRUE! It opened on 10 January 1863 — over 160 years ago!',
      },
      {
        statement: 'The famous Tube map shows the REAL distances between stations.',
        correct:   false,
        reveal:    '❌ FALSE! The map is NOT geographically accurate — it\'s a design diagram. Harry Beck made it simple and clear, not accurate.',
      },
      {
        statement: 'There are 11 different lines on the London Underground.',
        correct:   true,
        reveal:    '✅ TRUE! 11 lines, each with its own colour — Central (red), Piccadilly (dark blue), Circle (yellow) and more.',
      },
      {
        statement: '"Mind the gap" means: be careful of the train door.',
        correct:   false,
        reveal:    '❌ FALSE! "Mind the gap" means be careful of the SPACE between the train and the PLATFORM — not the door!',
      },
      {
        statement: 'The Tube runs 24 hours every night of the week.',
        correct:   false,
        reveal:    '❌ FALSE! Most lines stop between midnight and 5am. The Night Tube only runs on Fridays and Saturdays on 5 lines.',
      },
      {
        statement: 'Harry Beck was paid five guineas (about £5) for designing the Tube map.',
        correct:   true,
        reveal:    '✅ TRUE! One of the most famous graphic designs in history — and he received just £5. Shocking!',
      },
      {
        statement: 'You say "the Underground" if you are a Londoner.',
        correct:   false,
        reveal:    '❌ FALSE! Londoners say "the TUBE". Tourists say "the Underground". Now you know which one to say! 😄',
      },
      {
        statement: 'The Oyster card is named after the phrase "the world is your oyster".',
        correct:   true,
        reveal:    '✅ TRUE! The name suggests the card opens up the whole city for you — like an oyster opening to reveal a pearl.',
      },
    ],

  },

  // ══════════════════════════════════════════════════════════
  // ADD NEW LESSONS HERE following the same structure above
  // Copy the entire block above and fill in your content
  // ══════════════════════════════════════════════════════════

  'sandwich-beginner': {
    id:    'sandwich-beginner',
    title: 'The Earl of Sandwich',
    level: 'Beginner',
    track: 'beginner',
    emoji: '🥪',
    badge: 'Sandwich Expert',

    vocab: [
      { word:'invention',  definition:'Something new that someone creates for the first time',       example:'The sandwich is probably the greatest ___ in food history.',           distractors:['discovery','idea','creation'] },
      { word:'nobleman',   definition:'A person from a high social class in history',                example:'The ___ refused to leave the gambling table to eat a proper meal.',    distractors:['merchant','soldier','servant'] },
      { word:'gambling',   definition:'Playing games for money',                                     example:'He loved ___ so much that he did not want to stop to eat dinner.',     distractors:['hunting','eating','sleeping'] },
      { word:'slice',      definition:'A flat piece cut from something larger',                      example:'He asked for a ___ of bread with meat inside.',                        distractors:['piece','chunk','block'] },
      { word:'filling',    definition:'The food that goes inside a sandwich',                        example:'What is your favourite sandwich ___? Ham? Cheese? Tuna?',              distractors:['topping','layer','bread'] },
      { word:'popular',    definition:'Liked by many people',                                        example:'The sandwich became so ___ that people named it after him.',           distractors:['famous','common','usual'] },
    ],

    grammar: {
      topic: 'Past Simple — regular verbs',
      rule:  'Regular verbs: add -ED in the past. work → worked, want → wanted, ask → asked. Spelling: if verb ends in E, just add D. love → loved.',
      exercises: [
        { sentence:'The Earl ___ to leave the gambling table.',  answer:'refused',  wrong:['refuse','was refusing','has refused'],  explain:'"Refuse" is regular → add D → "refused".' },
        { sentence:'He ___ a servant to bring him bread and meat.',  answer:'asked',  wrong:['ask','was asking','has asked'],  explain:'"Ask" is regular → add ED → "asked".' },
        { sentence:'The idea ___ very quickly across England.',  answer:'spread',  wrong:['spreaded','was spreading','has spread'],  explain:'"Spread" is irregular — no change: spread → spread.' },
        { sentence:'People ___ the sandwich after the Earl of Sandwich.',  answer:'named',  wrong:['name','was naming','has named'],  explain:'"Name" ends in E → add D only → "named".' },
      ],
    },

    grammar2: {
      topic: 'Past Simple — irregular verbs',
      rule:  'Some common verbs are irregular in the past. You must learn these: eat → ate, make → made, give → gave, become → became, take → took.',
      exercises: [
        { sentence:'The Earl ___ bread and meat at the gambling table.',  answer:'ate',  wrong:['eated','eat','has eaten'],  explain:'Irregular: eat → ATE.' },
        { sentence:'The sandwich ___ the most popular food in Britain.',  answer:'became',  wrong:['becomed','become','was become'],  explain:'Irregular: become → BECAME.' },
        { sentence:'His servant ___ him two slices of bread with beef inside.',  answer:'gave',  wrong:['gived','give','has given'],  explain:'Irregular: give → GAVE.' },
        { sentence:'The idea ___ off very quickly.',  answer:'took',  wrong:['taked','take','has took'],  explain:'Irregular: take → TOOK.' },
      ],
    },

    sentences: [
      { words:['the','asked','meat','of','slices','The','Earl','bread','between','two','for'], answer:'The Earl asked for meat between two slices of bread', hint:'🥪 The original sandwich order' },
      { words:['gambling','stop','to','did','not','He','want','to','eat'], answer:'He did not want to stop gambling to eat', hint:'🎲 Why he invented the sandwich' },
      { words:['popular','sandwich','The','so','became','very','quickly'], answer:'The sandwich became very popular so quickly', hint:'🌍 How fast did it spread?' },
    ],

    word_builder: [
      { word:'invention',  definition:'Something created for the first time' },
      { word:'nobleman',   definition:'A person from a high social class' },
      { word:'filling',    definition:'What goes inside a sandwich' },
      { word:'popular',    definition:'Liked by many people' },
      { word:'gambling',   definition:'Playing games for money' },
    ],

    true_false: [
      { statement:'The sandwich was invented by a cook in a London restaurant.',  correct:false,  reveal:'❌ FALSE! It was the Earl of Sandwich — a nobleman who did not want to stop gambling to eat a proper meal.' },
      { statement:'The Earl of Sandwich gave his name to the sandwich.',  correct:true,  reveal:'✅ TRUE! John Montagu, the 4th Earl of Sandwich, is the man behind the name.' },
      { statement:'The sandwich was invented in the 18th century.',  correct:true,  reveal:'✅ TRUE! Around 1762 — nearly 260 years ago!' },
      { statement:'"Filling" means the bread on the outside of a sandwich.',  correct:false,  reveal:'❌ FALSE! The filling is the food INSIDE — the ham, cheese, tuna etc. The bread is the outside.' },
    ],
  },



'ikea-effect-intermediate': {
 
    id:    'ikea-effect-intermediate',
    title: 'Why Do We Love Building IKEA Furniture?',
    level: 'Intermediate',
    track: 'intermediate',
    emoji: '🛋️',
    badge: 'Flat-Pack Expert',
 
    // ── VOCAB ──────────────────────────────────────────────────
    vocab: [
      {
        word:        'conventional',
        definition:  'Following the usual or expected way of doing things',
        example:     'IKEA is certainly not ___ — it asks customers to build their own furniture.',
        distractors: ['successful', 'Swedish', 'popular'],
      },
      {
        word:        'designated',
        definition:  'Officially assigned or set aside for a particular purpose',
        example:     'There is a ___ road that all customers must follow through the store.',
        distractors: ['secret', 'stupid', 'yellow-brick'],
      },
      {
        word:        'preassembled',
        definition:  'Already put together before the customer receives it',
        example:     'Unlike most furniture retailers that sell products ___, IKEA customers build their own.',
        distractors: ['discounted', 'broken', 'prepared'],
      },
      {
        word:        'phenomena',
        definition:  'Remarkable or observable events or facts - plural of phenomenon',
        example:     'Researchers noticed similar ___ in other products and businesses.',
        distractors: ['problems', 'solutions', 'strategies'],
      },
      {
        word:        'mass market appeal',
        definition:  'The quality of being attractive or popular to a very wide range of people',
        example:     'Today, IKEA is the very definition of ___ — students and millionaires both shop there.',
        distractors: ['online presence', 'brand loyalty', 'luxury status'],
      },
      {
        word:        'flat-packed',
        definition:  'Compressed into a thin flat box for efficient storage and shipping',
        example:     'Furniture could be ___ to massively reduce the cost of transportation.',
        distractors: ['recycled', 'hand-made', 'colour-coded'],
      },
      {
        word:        'democratic design',
        definition:  'The philosophy that well-designed products should be affordable for everyone',
        example:     'IKEA\'s long-term philosophy is called ___ — good design for all, not just the wealthy.',
        distractors: ['minimal design', 'sustainable design', 'Swedish style'],
      },
      {
        word:        'coined',
        definition:  'Invented or created a new word or phrase for the first time',
        example:     'The term "IKEA effect" was first ___ in 2011 by independent researchers.',
        distractors: ['discovered', 'rejected', 'published'],
      },
      {
        word:        'runaway success',
        definition:  'An overwhelming or unstoppable success that grows very fast',
        example:     'How have these retail strategies contributed to the company\'s ___?',
        distractors: ['global presence', 'profit margin', 'marketing budget'],
      },
      {
        word:        'obsession',
        definition:  'An extreme all-consuming focus on something',
        example:     'That ___ with low prices is a large part of why IKEA is the world\'s largest furniture retailer.',
        distractors: ['strategy', 'approach', 'ambition'],
      },
    ],
 
    // ── GRAMMAR 1: Reported Speech ─────────────────────────────
    grammar: {
      topic: 'Reported Speech — backshifting tenses',
      rule:  'When reporting what someone said, tenses shift back: present simple → past simple, will → would, can → could, must/have to → had to. Pronouns also change: I → he/she, we → they.',
      exercises: [
        {
          sentence: 'She said the store ___ not a grab-a-carton-of-milk-and-get-out kind of place.',
          answer:   'was',
          wrong:    ['is', 'has been', 'were'],
          explain:  '"is" → "was" — present simple shifts to past simple in reported speech.',
        },
        {
          sentence: 'He said the product ___ be just cool looking — it ___ be all of those things.',
          answer:   "couldn't / had to",
          wrong:    ["can't / has to", 'wouldn\'t / must', "didn't / needs to"],
          explain:  '"can\'t" → "couldn\'t" and "has to" → "had to" — modals backshift too.',
        },
        {
          sentence: 'He said lots of people ___ buy LED bulbs if they ___ achieve it.',
          answer:   'would / could',
          wrong:    ['will / can', 'shall / may', 'would / can'],
          explain:  '"will" → "would" and "can" → "could" — standard modal backshifts.',
        },
        {
          sentence: 'The narrator concluded that labour ___ to love.',
          answer:   'leads',
          wrong:    ['led', 'had led', 'would lead'],
          explain:  'General truths often stay in the present tense even in reported speech.',
        },
      ],
    },
 
    // ── GRAMMAR 2: Conditionals ────────────────────────────────
    grammar2: {
      topic: '2nd & 3rd Conditionals — imaginary situations',
      rule:  '2nd conditional (imaginary present): If + past simple → would + infinitive. 3rd conditional (imaginary past — didn\'t happen): If + past perfect → would have + past participle.',
      exercises: [
        {
          sentence: 'If Kamprad ___ flat-packing, IKEA ___ the world\'s largest furniture retailer.',
          answer:   "hadn't invented / wouldn't have become",
          wrong:    ["didn't invent / wouldn't become", "hadn't invented / won't have become", "wouldn't invent / wouldn't become"],
          explain:  '3rd conditional — imagining a different past. If + past perfect, would have + past participle.',
        },
        {
          sentence: 'If IKEA ___ customers to build furniture, people ___ it as much.',
          answer:   "didn't ask / wouldn't value",
          wrong:    ["hadn't asked / wouldn't value", "doesn't ask / won't value", "didn't ask / won't have valued"],
          explain:  '2nd conditional — imagining a hypothetical present. If + past simple, would + infinitive.',
        },
        {
          sentence: 'If researchers ___ the IKEA effect, companies ___ how to use it in marketing.',
          answer:   "hadn't identified / wouldn't know",
          wrong:    ["didn't identify / won't know", "haven't identified / don't know", "hadn't identified / won't know"],
          explain:  '3rd conditional — researchers DID identify it in 2011. If + past perfect, would + infinitive.',
        },
        {
          sentence: 'If IKEA ___ its prices, it ___ its mass market appeal.',
          answer:   "raised / would lose",
          wrong:    ["had raised / wouldn\'t have lost", "raises / will have lost", "raised / will lose"],
          explain:  '2nd conditional — imaginary present scenario. If + past simple, would + infinitive.',
        },
      ],
    },
 
    // ── SENTENCE BUILDER ──────────────────────────────────────
    sentences: [
      {
        words:  ['IKEA', 'not', 'is', 'certainly', 'conventional'],
        answer: 'IKEA is certainly not conventional',
        hint:   '🛋️ How does the video describe IKEA?',
      },
      {
        words:  ['labour', 'love', 'leads', 'to'],
        answer: 'labour leads to love',
        hint:   '🔨 The key idea of the IKEA effect',
      },
      {
        words:  ['design', 'should', 'everyone', 'for', 'good', 'be'],
        answer: 'good design should be for everyone',
        hint:   '📐 The idea behind democratic design',
      },
      {
        words:  ['the', 'invented', 'flat-pack', 'concept', 'Kamprad', 'Ingvar'],
        answer: 'Ingvar Kamprad invented the flat-pack concept',
        hint:   '📦 Who came up with the flat-pack idea?',
      },
    ],
 
    // ── WORD BUILDER ──────────────────────────────────────────
    word_builder: [
      { word:'conventional',  definition:'Following the usual or expected way' },
      { word:'designated',    definition:'Officially set aside for a purpose' },
      { word:'obsession',     definition:'An extreme focus on something' },
      { word:'phenomena',     definition:'Remarkable observable facts (plural)' },
      { word:'coined',        definition:'Invented a new word or phrase' },
    ],
 
    // ── TRUE / FALSE ──────────────────────────────────────────
    true_false: [
      {
        statement: 'IKEA\'s confusing floor plan is an ACCIDENT — not deliberate.',
        correct:   false,
        reveal:    '❌ FALSE! The winding layout is completely intentional — it forces customers to walk through the whole store and make impulse purchases.',
      },
      {
        statement: 'The IKEA effect means people VALUE things MORE when they build them themselves.',
        correct:   true,
        reveal:    '✅ TRUE! The more effort you put into something, the more you value it. Labour leads to love.',
      },
      {
        statement: 'IKEA was founded in DENMARK in 1943.',
        correct:   false,
        reveal:    '❌ FALSE! IKEA was founded in SWEDEN. The founder, Ingvar Kamprad, was Swedish.',
      },
      {
        statement: 'IKEA sometimes decides the PRICE of a product BEFORE designing it.',
        correct:   true,
        reveal:    '✅ TRUE! The $1 LED light bulb example — they set the price target first, then designed backward to achieve it.',
      },
      {
        statement: 'The term "IKEA effect" was invented by IKEA\'s own marketing department.',
        correct:   false,
        reveal:    '❌ FALSE! It was coined in 2011 by independent researchers — not by IKEA.',
      },
      {
        statement: 'An average IKEA store is about the size of FIVE American football fields.',
        correct:   true,
        reveal:    '✅ TRUE! Around 300,000 square feet — that\'s a lot of walking through meatballs and flat-pack boxes.',
      },
      {
        statement: '"CONVENTIONAL" means unusual or different from the expected way.',
        correct:   false,
        reveal:    '❌ FALSE! "Conventional" means FOLLOWING the usual way. UN-conventional means unusual. IKEA is unconventional.',
      },
      {
        statement: '"DEMOCRATIC DESIGN" means the public votes on which products IKEA makes.',
        correct:   false,
        reveal:    '❌ FALSE! Democratic design means well-designed products should be affordable for EVERYONE — not just the wealthy. It\'s a philosophy, not a voting system.',
      },
    ],
 
  },

   'royal-corgis-beginner': {
    id:    'royal-corgis-beginner',
    title: "The Queen's Corgis",
    level: 'Beginner',
    track: 'beginner',
    emoji: '🐾',
    badge: 'Royal Corgi Expert',
 
    vocab: [
      { word:'breed',     definition:'A particular type of dog or other animal', example:'The Pembroke Welsh Corgi is the ___ that Queen Elizabeth loved most.',  distractors:['palace','collar','kennel'] },
      { word:'loyal',     definition:'Always supporting and caring about someone', example:'Corgis are famous for being ___ — they always stayed close to the Queen.', distractors:['noisy','pampered','retired'] },
      { word:'companion', definition:'A friend or animal that spends a lot of time with you', example:"The Queen's corgis were her closest ___ for over 70 years.", distractors:['guard','servant','palace'] },
      { word:'palace',    definition:'A very large grand house where a king or queen lives', example:'The corgis slept inside Buckingham ___ — not outside in kennels.', distractors:['kennel','garden','cottage'] },
      { word:'inherit',   definition:'To receive something from someone after they die', example:"Many of the Queen's later corgis ___ their looks from Susan, her first dog.", distractors:['breed','pamper','retire'] },
      { word:'pampered',  definition:'Given too much care and comfort', example:'The royal corgis were completely ___ — silver bowls, royal chefs, their own room!', distractors:['retired','loyal','trained'] },
      { word:'royal',     definition:'Connected to a king or queen and their family', example:'The corgis had a very ___ life — they lived just like the Queen!', distractors:['normal','simple','boring'] },
      { word:'retired',   definition:'Stopped working — usually because of old age', example:'When the corgis got old, they ___ and lived a quiet comfortable life.', distractors:['inherited','pampered','escaped'] },
    ],
 
    grammar: {
      topic: 'Past Simple — regular verbs',
      rule:  'Regular verbs: add -ED in the past. walk → walked, cook → cooked, receive → received. If the verb ends in E, just add D: receive → received, love → loved.',
      exercises: [
        { sentence:"Queen Elizabeth ___ her first corgi on her 18th birthday.", answer:'received', wrong:['receive','receiving','has received'], explain:'"Receive" is regular → add D → "received". Finished action in the past.' },
        { sentence:'Royal chefs ___ special meals for the corgis every day.', answer:'cooked', wrong:['cook','cooking','has cooked'], explain:'"Cook" is regular → add ED → "cooked".' },
        { sentence:'The Queen ___ her corgis everywhere — on holidays and in the car.', answer:'took', wrong:['take','taking','has taken'], explain:'"Take" is IRREGULAR → took.' },
        { sentence:"The corgis ___ in special wicker baskets inside the palace.", answer:'slept', wrong:['sleep','sleeping','has slept'], explain:'"Sleep" is IRREGULAR → sleep → slept. Must learn these!' },
      ],
    },
 
    grammar2: {
      topic: 'Past Simple — irregular verbs',
      rule:  'Some verbs are irregular — they do NOT add -ED. You must learn them. go → went, take → took, sleep → slept, eat → ate, have → had.',
      exercises: [
        { sentence:"The Queen ___ her corgis with her on her honeymoon!", answer:'took', wrong:['taked','take','has taken'], explain:'Irregular: take → TOOK. Never "taked"!' },
        { sentence:'The corgis ___ to Andrew and Sarah after the Queen died.', answer:'went', wrong:['goed','go','have gone'], explain:'Irregular: go → WENT. Never "goed"!' },
        { sentence:'Queen Elizabeth ___ over 30 corgis during her life.', answer:'had', wrong:['haved','have','has had'], explain:'Irregular: have → HAD. Very common — learn it!' },
        { sentence:"The royal corgis ___ from silver bowls every day.", answer:'ate', wrong:['eated','eat','has eaten'], explain:'Irregular: eat → ATE. Never "eated"!' },
      ],
    },
 
    sentences: [
      { words:['corgi','means','dog','Welsh','dwarf','in'], answer:'corgi means dwarf dog in Welsh', hint:'🏴󠁧󠁢󠁷󠁬󠁳󠁥 What does the word corgi mean?' },
      { words:['silver','ate','corgis','bowls','The','from','royal'], answer:'The royal corgis ate from silver bowls', hint:'🍽️ How did the corgis eat?' },
      { words:['companion','was','closest','The','her','corgi'], answer:'The corgi was her closest companion', hint:'🐾 What was the corgi to the Queen?' },
      { words:['Susan','first','corgi','called','was','Her'], answer:'Her first corgi was called Susan', hint:'🎂 What was the name of the first corgi?' },
    ],
 
    word_builder: [
      { word:'loyal',    definition:'Always on your side — a loyal friend' },
      { word:'palace',   definition:'Where a king or queen lives' },
      { word:'breed',    definition:'A type of dog or animal' },
      { word:'pampered', definition:'Given too much comfort and luxury' },
      { word:'inherit',  definition:'To receive something after someone dies' },
    ],
 
    true_false: [
      { statement:"Queen Elizabeth owned MORE THAN 30 corgis in her lifetime.", correct:true, reveal:"✅ TRUE! Over 30 corgis. Her first was Susan — a gift for her 18th birthday in 1944." },
      { statement:"The word CORGI comes from French and means 'small friend'.", correct:false, reveal:"❌ FALSE! Corgi comes from WELSH — cor (dwarf) + gi (dog). So corgi = dwarf dog!" },
      { statement:"The royal corgis slept OUTSIDE in kennels in the palace garden.", correct:false, reveal:"❌ FALSE! They slept INSIDE the palace — in their own room, in wicker baskets. Very pampered!" },
      { statement:"CORGIS are small dogs with short legs and a long body.", correct:true, reveal:"✅ TRUE! Corgis are small with short legs and a long body — and a very big personality!" },
      { statement:"Daniel Craig walked with the Queen's REAL corgis in the 2012 Olympics.", correct:true, reveal:"✅ TRUE! In the famous James Bond opening ceremony — with the real Queen and her real corgis!" },
      { statement:"PAMPERED means given too much care and luxury.", correct:true, reveal:"✅ TRUE! The royal corgis were completely pampered — silver bowls, royal chefs, their own bedroom. What a life!" },
      { statement:"After the Queen died, her corgis were given to a dog home.", correct:false, reveal:"❌ FALSE! They were given to Prince Andrew and Sarah Ferguson — still living in comfort!" },
      { statement:"INHERIT means to buy something expensive from a shop.", correct:false, reveal:"❌ FALSE! Inherit means to RECEIVE something from someone who died. 'She inherited the house from her grandmother.'" },
    ],
  },

   'crown-estate-intermediate': {
    id:    'crown-estate-intermediate',
    title: 'The Crown Estate — Who Really Owns Britain?',
    level: 'Intermediate',
    track: 'intermediate',
    emoji: '👑',
    badge: 'Crown Estate Expert',
 
    vocab: [
      { word:'estate',    definition:'A large area of land or property owned by one person or organisation', example:'The Crown ___ includes Regent Street, Windsor Great Park and half the seabed.', distractors:['revenue','surplus','grant'] },
      { word:'sovereign', definition:'A king or queen — the supreme ruler of a country', example:'The King receives money through the ___ Grant every year.', distractors:['treasury','portfolio','exempt'] },
      { word:'treasury',  definition:'The government department that manages a country\'s money and taxes', example:'All Crown Estate profits are paid directly to the ___.', distractors:['estate','sovereign','surplus'] },
      { word:'revenue',   definition:'Income earned by a government or company from taxes, sales or rents', example:'The ___ from offshore wind farm leases has increased dramatically.', distractors:['grant','exempt','portfolio'] },
      { word:'grant',     definition:'A sum of money given for a specific purpose, usually by a government', example:'The Sovereign ___ is set at 12% of Crown Estate profits.', distractors:['revenue','estate','surplus'] },
      { word:'exempt',    definition:'Not required to pay a tax or follow a rule that applies to others', example:'Some royal residences are ___ from certain categories of local taxation.', distractors:['sovereign','surplus','portfolio'] },
      { word:'portfolio', definition:'A collection of investments, properties or financial assets', example:'The Crown Estate\'s ___ includes central London properties and seabed leases.', distractors:['grant','revenue','treasury'] },
      { word:'surplus',   definition:'An amount left over after all costs and obligations have been met', example:'After the Sovereign Grant is paid, a significant ___ remains in the Treasury.', distractors:['estate','exempt','sovereign'] },
    ],
 
    grammar: {
      topic: 'Passive Voice — present passive',
      rule:  'Present passive: is/are + past participle. We use passive when the ACTION matters more than WHO does it. Essential in financial and legal English. "Profits are paid to the Treasury." "The estate is managed independently."',
      exercises: [
        { sentence:'Crown Estate profits ___ directly to the Treasury every year.',       answer:'are paid',    wrong:['pay','paid','have paid'],          explain:'Present passive: are + past participle. The profits receive the action — they are paid to the Treasury.' },
        { sentence:'The Crown Estate ___ by a board of independent commissioners.',        answer:'is managed',  wrong:['manages','managed','has managed'],  explain:'Present passive: is + past participle. The estate receives the action of management.' },
        { sentence:'Sections of the seabed ___ to energy companies for wind farms.',       answer:'are leased',  wrong:['lease','leased','have leased'],     explain:'Present passive: are + past participle. Current ongoing arrangement.' },
        { sentence:'The Sovereign Grant ___ as a percentage of Crown Estate profits.',     answer:'is calculated',wrong:['calculates','calculated','has calculated'],explain:'Present passive: is + past participle. A formula applied to the profits.' },
      ],
    },
 
    grammar2: {
      topic: 'Passive Voice — past passive',
      rule:  'Past passive: was/were + past participle. For completed actions in the past where the result matters more than the actor. "The deal was made in 1760." "The grant was raised to 25%." Extremely common in financial reports, legal history and official documents.',
      exercises: [
        { sentence:'The deal between George III and Parliament ___ in 1760.',               answer:'was made',    wrong:['makes','is made','has been made'],  explain:'Past passive: was + past participle. A completed historical event.' },
        { sentence:'The Sovereign Grant ___ to 25% to fund the Buckingham Palace renovation.',answer:'was raised', wrong:['raised','is raised','has raised'],  explain:'Past passive: was + past participle. A specific past decision.' },
        { sentence:'The total value of the Crown Estate ___ at £15.6 billion in 2023.',    answer:'was estimated',wrong:['estimated','is estimating','has estimated'],explain:'Past passive: was + past participle. Standard in financial reporting for valuations.' },
        { sentence:'George III ___ a fixed annual payment in exchange for the Crown lands.',answer:'was given',   wrong:['gave','gives','is given'],           explain:'Past passive: was + past participle. The King received the action.' },
      ],
    },
 
    sentences: [
      { words:['are','profits','paid','Crown','Estate','to','the','Treasury'], answer:'Crown Estate profits are paid to the Treasury', hint:'💷 Where do the profits go? (passive voice)' },
      { words:['belong','not','does','estate','the','King','to','the'],        answer:'the estate does not belong to the King',       hint:'👑 What is the key misconception about ownership?' },
      { words:['the','seabed','most','Crown','Estate','of','owns','the'],      answer:'the Crown Estate owns most of the seabed',    hint:'🌊 What surprising asset does the Crown Estate control?' },
      { words:['is','The','12%','Sovereign','Grant','profits','of'],           answer:'The Sovereign Grant is 12% of profits',       hint:'📊 What percentage does the King receive?' },
    ],
 
    word_builder: [
      { word:'sovereign', definition:'A king or queen — the supreme ruler' },
      { word:'treasury',  definition:'The government department for money and taxes' },
      { word:'revenue',   definition:'Income from taxes, rents or sales' },
      { word:'surplus',   definition:'What is left over after all costs are paid' },
      { word:'exempt',    definition:'Not required to pay a tax that others must pay' },
      { word:'portfolio', definition:'A collection of investments or properties' },
    ],
 
    true_false: [
      { statement:'The Crown Estate belongs PERSONALLY to King Charles III.',                          correct:false, reveal:'❌ FALSE! It belongs to the Crown — the institution — not the King personally. He cannot sell it or spend the profits.' },
      { statement:'Crown Estate profits go DIRECTLY to the Treasury — not to the King.',              correct:true,  reveal:'✅ TRUE! All profits go to the Treasury. The King receives a percentage back as the Sovereign Grant.' },
      { statement:'The standard Sovereign Grant rate is 12% of Crown Estate profits.',                correct:true,  reveal:'✅ TRUE! Normally 12%, temporarily raised to 25% for the Buckingham Palace renovation.' },
      { statement:'The Crown Estate owns almost HALF the seabed around England and Wales.',           correct:true,  reveal:'✅ TRUE! This is why offshore wind has made the Crown Estate so much more profitable.' },
      { statement:'REVENUE means the income earned BEFORE expenses are deducted.',                    correct:true,  reveal:'✅ TRUE! Revenue = total income. Profit = revenue minus expenses. Critical distinction in financial English.' },
      { statement:'EXEMPT means you must pay a HIGHER rate of tax than others.',                      correct:false, reveal:'❌ FALSE! Exempt means you do NOT have to pay a tax that applies to others. The opposite of exempt is liable.' },
      { statement:'The PASSIVE VOICE is commonly used in financial and legal English.',               correct:true,  reveal:'✅ TRUE! "Profits are paid", "the grant was raised", "the estate is managed" — passive focuses on WHAT happened, not WHO did it.' },
      { statement:'George III CREATED the Crown Estate in 1760 from nothing.',                        correct:false, reveal:'❌ FALSE! He surrendered existing Crown lands to Parliament in exchange for a guaranteed income. He gave it up — he didn\'t create it.' },
    ],
  },

   'saudi-machine-deal-tax': {
    id:    'saudi-machine-deal-tax',
    title: 'The Saudi Machine Deal',
    level: 'Tax English',
    track: 'tax',
    emoji: '🏭',
    badge: 'Cross-Border Deal Expert',
 
    vocab: [
      { word:'customs duty',            definition:'A tax charged by a country on goods imported from abroad', example:'Saudi Arabia charged 5% ___ on the machine when it arrived at Jeddah port.', distractors:['withholding tax','VAT','commissioning'] },
      { word:'permanent establishment', definition:'A fixed presence in a country that triggers local corporate tax liability', example:'After 12 months on-site, the engineer\'s presence could create a ___ in Saudi Arabia.', distractors:['PE threshold','contract splitting','title'] },
      { word:'withholding tax',         definition:'Tax deducted at source by the payer on payments to a non-resident', example:'Al-Salam deducted ___ before paying MaschinenbauTech\'s commissioning fee.', distractors:['customs duty','VAT','zero-rated'] },
      { word:'contract splitting',      definition:'Separating a deal into a goods contract and a services contract', example:'Their lawyer recommended ___ to separate the goods supply from the installation services.', distractors:['Incoterms','commissioning','title'] },
      { word:'VAT',                     definition:'Value Added Tax — a consumption tax charged at each stage of the supply chain', example:'Saudi Arabia introduced ___ in 2018, raising it to 15% in 2020.', distractors:['customs duty','withholding tax','PE threshold'] },
      { word:'commissioning',           definition:'The process of testing and verifying that an installed machine works correctly', example:'The ___ phase took 4 months longer than planned — pushing the engineer\'s total stay to 11 months.', distractors:['permanent establishment','contract splitting','title'] },
      { word:'Incoterms',               definition:'International rules defining when risk and costs transfer from seller to buyer', example:'Under DDP ___, MaschinenbauTech was responsible for all customs duties and delivery costs.', distractors:['customs duty','VAT','withholding tax'] },
      { word:'zero-rated',             definition:'VAT category where the rate is 0% — seller still recovers input VAT', example:'German exports are ___ — MaschinenbauTech charges 0% VAT on the sale.', distractors:['exempt','zero-charged','VAT-free'] },
      { word:'PE threshold',            definition:'The time period after which foreign activity becomes a permanent establishment', example:'The Saudi-German treaty sets the construction/installation ___ at 12 months.', distractors:['PE limit','customs threshold','VAT threshold'] },
      { word:'title',                   definition:'Legal ownership of goods — when it passes determines tax and liability', example:'The contract specified that ___ passed to the Saudi buyer when goods cleared customs.', distractors:['risk','Incoterms','invoice'] },
    ],
 
    grammar: {
      topic: 'Passive Voice — cross-border deal English',
      rule:  'In business, legal and tax English, passive voice focuses on WHAT happened rather than WHO did it. Essential for deal documentation, risk analysis and client advice. Present: is/are + past participle. Past: was/were + past participle. Future: will be + past participle.',
      exercises: [
        { sentence:'The machine ___ from Hamburg to Jeddah last month.', answer:'was shipped', wrong:['shipped','is shipping','has shipped'], explain:'Past passive: was + past participle. Focus on what happened to the machine.' },
        { sentence:'German exports ___ at 0% — no VAT charged to the buyer.',  answer:'are zero-rated', wrong:['zero-rate','were zero-rating','will zero-rate'], explain:'Present passive for a general legal rule about how exports are treated.' },
        { sentence:'Withholding tax ___ by the payer before transferring funds.', answer:'is deducted', wrong:['deducts','deducted','was deducting'], explain:'Present passive: standard ongoing procedure. The tax receives the action of deduction.' },
        { sentence:'If the engineer stays 12+ months, a PE ___ in Saudi Arabia.', answer:'will be created', wrong:['creates','created','is creating'], explain:'Future passive in a first conditional — describing what will happen IF a condition is met.' },
      ],
    },
 
    sentences: [
      { words:['is','withholding','deducted','tax','by','the','payer'], answer:'withholding tax is deducted by the payer', hint:'💶 Who deducts WHT — and how?' },
      { words:['are','exports','zero-rated','German','VAT','for'], answer:'German exports are zero-rated for VAT', hint:'🇩🇪 How does Germany treat export sales for VAT?' },
      { words:['the','months','threshold','PE','is','twelve'], answer:'the PE threshold is twelve months', hint:'⏱️ When does a permanent establishment get triggered?' },
      { words:['must','grossed','service','fee','the','be','up'], answer:'the service fee must be grossed up', hint:'💰 What should MaschinenbauTech do with their fees to account for WHT?' },
    ],
 
    word_builder: [
      { word:'incoterms',    definition:'International rules for who pays freight and customs' },
      { word:'commissioning',definition:'Testing that an installed machine works correctly' },
      { word:'threshold',    definition:'The limit at which a new rule or tax obligation kicks in' },
      { word:'withholding',  definition:'Keeping back part of a payment as tax' },
      { word:'splitting',    definition:'Dividing a contract into separate parts for different tax treatment' },
      { word:'zero-rated',   definition:'VAT at 0% — the seller still recovers input tax' },
    ],
 
    true_false: [
      { statement:'German exports are subject to German VAT at 19%.',                                correct:false, reveal:'❌ FALSE! Exports are zero-rated — 0% German VAT. The VAT question moves to the destination country (Saudi Arabia).' },
      { statement:'Under DDP Incoterms, the SELLER pays all customs duties.',                        correct:true,  reveal:'✅ TRUE! DDP = Delivered Duty Paid. Maximum seller responsibility — the seller absorbs all import costs.' },
      { statement:'Commissioning time does NOT count toward the PE threshold.',                      correct:false, reveal:'❌ FALSE! Every day on-site counts — installation, testing, commissioning, all of it. The clock measures total presence.' },
      { statement:'Withholding tax is deducted by the PAYER before making the payment.',             correct:true,  reveal:'✅ TRUE! The Saudi customer holds back the tax and pays it to the Saudi authority. The supplier receives the net amount.' },
      { statement:'Contract splitting is automatically illegal under international tax law.',         correct:false, reveal:'❌ FALSE! Contract splitting is legitimate when it reflects genuine commercial reality. Only artificial splits are challenged.' },
      { statement:'Zero-rated means the seller charges 0% VAT AND loses the right to reclaim input VAT.', correct:false, reveal:'❌ FALSE! Zero-rated means 0% output VAT but full input VAT recovery — unlike "exempt" which denies input VAT recovery.' },
      { statement:'The engineer meeting potential Saudi clients while on-site creates an agency PE risk.', correct:true, reveal:'✅ TRUE! Actively soliciting business can create an agency PE — completely independent of the installation time threshold.' },
      { statement:'To NET €300,000 after 5% withholding tax, the invoice should be €315,789.',       correct:true,  reveal:'✅ TRUE! Gross-up formula: net amount / (1 - WHT rate) = €300,000 / 0.95 = €315,789.' },
    ],
  },
'peptides-intermediate': {
 
  id:    'peptides-intermediate',
  title: 'Why Is Everyone Injecting Peptides?',
  level: 'Intermediate',
  track: 'intermediate',
  emoji: '💉',
  badge: 'Biohacker',
 
  // ── VOCAB ──────────────────────────────────────────────────
  vocab: [
    {
      word:        'synthetic',
      definition:  'Made artificially in a lab, not occurring naturally',
      example:     'Many peptides are ___ versions of molecules that already exist in your body.',
      distractors: ['unapproved', 'anecdotal', 'sterile'],
    },
    {
      word:        'unapproved',
      definition:  'Not officially authorised or permitted by a regulator',
      example:     'These are ___ drugs — the FDA has not tested or licensed them for human use.',
      distractors: ['synthetic', 'dosing', 'anecdotal'],
    },
    {
      word:        'anecdotal',
      definition:  'Based on personal stories, not scientific evidence',
      example:     'A lot of what\'s out there about these peptides is ___ — one person\'s experience, not a clinical trial.',
      distractors: ['unapproved', 'synthetic', 'gray market'],
    },
    {
      word:        'gray market',
      definition:  'A trade in goods that is legal but not officially regulated',
      example:     'People are turning to the ___ to buy peptides sold "for research use only".',
      distractors: ['sterility', 'dosing', 'advisory panel'],
    },
    {
      word:        'dosing',
      definition:  'The amount of a drug taken and how often it is taken',
      example:     'We don\'t know much about their safety, effectiveness or ___.',
      distractors: ['sterility', 'synthetic', 'unapproved'],
    },
    {
      word:        'cobbling together',
      definition:  'Putting something together in an improvised, unofficial way',
      example:     'People are ___ their own stack of three or four peptides from different online vendors.',
      distractors: ['dosing', 'anecdotal', 'gray market'],
    },
    {
      word:        'sterility',
      definition:  'The condition of being completely free from bacteria and germs',
      example:     'If peptides came from licensed manufacturers, they would be monitored for ___.',
      distractors: ['synthetic', 'dosing', 'advisory panel'],
    },
    {
      word:        'advisory panel',
      definition:  'A group of experts brought together to give official recommendations',
      example:     'The FDA is going to have an ___ meeting in July to discuss these peptides.',
      distractors: ['gray market', 'sterility', 'unapproved'],
    },
  ],
 
  // ── GRAMMAR 1: Reported Speech ─────────────────────────────
  grammar: {
    topic: 'Reported Speech — backshifting',
    rule:  'When we report what someone said, we shift tenses back: present simple → past simple, will → would, can → could, have to → had to. Pronouns also change.',
    exercises: [
      {
        sentence: 'The reporter said that they ___ unapproved drugs.',
        answer:   'were',
        wrong:    ['are', 'have been', 'will be'],
        explain:  '"are" → "were". Present simple always shifts to past simple in reported speech.',
      },
      {
        sentence: 'She said they ___ know if the peptides were safe.',
        answer:   "didn't",
        wrong:    ["don't", "haven't", "won't"],
        explain:  '"don\'t" → "didn\'t". The auxiliary verb also backshifts.',
      },
      {
        sentence: 'He said you ___ trust your supplier because it was unregulated.',
        answer:   'had to',
        wrong:    ['have to', 'must', 'should'],
        explain:  '"have to" → "had to" in reported speech. "Must" usually also becomes "had to" for obligation.',
      },
      {
        sentence: 'The journalist reported that the FDA ___ have an advisory panel meet.',
        answer:   'would',
        wrong:    ['will', 'shall', 'can'],
        explain:  '"will" → "would". One of the most important backshifts to learn.',
      },
    ],
  },
 
  // ── GRAMMAR 2: Modal Verbs of Speculation ─────────────────
  grammar2: {
    topic: 'Modal Verbs — expressing uncertainty (might / could / may)',
    rule:  'Use might, could, or may when something is possible but not certain. Use must when almost certain. Use can\'t when almost certainly not true. These are called epistemic modals — they describe what we KNOW.',
    exercises: [
      {
        sentence: 'MT-2 ___ increase the risk of melanoma — some studies suggest this.',
        answer:   'might',
        wrong:    ['must', 'will', 'can\'t'],
        explain:  '"Might" = possible but not certain. Perfect when the evidence is limited. "Must" would be too strong here.',
      },
      {
        sentence: 'The FDA ___ decide to restrict ALL peptides — but that seems unlikely.',
        answer:   'could',
        wrong:    ['will', 'must', 'should'],
        explain:  '"Could" = it\'s a theoretical possibility. Good when you want to acknowledge an option without committing to it.',
      },
      {
        sentence: 'This product ___ contain three different peptides — the labelling is unclear.',
        answer:   'may',
        wrong:    ['must', 'will', 'can'],
        explain:  '"May" = formal/neutral possibility. Very common in official language, reports and journalism. Similar to "might".',
      },
      {
        sentence: 'If the peptide is completely untested, there ___ be long-term effects we don\'t know about.',
        answer:   'could',
        wrong:    ['must', 'would', 'should'],
        explain:  '"Could be" = acknowledging a real unknown possibility. When we genuinely don\'t know, "could" is more honest than "must" or "will".',
      },
    ],
  },
 
  // ── SENTENCE BUILDER ──────────────────────────────────────
  sentences: [
    {
      words:  ['lot', 'evidence', 'A', 'is', 'anecdotal', 'about', 'peptides', 'of', 'the'],
      answer: 'A lot of the evidence about peptides is anecdotal',
      hint:   '🧪 How reliable is the evidence for unapproved peptides?',
    },
    {
      words:  ['we', 'safety', 'their', 'don\'t', 'know', 'about', 'much'],
      answer: 'we don\'t know much about their safety',
      hint:   '⚠️ What\'s the key problem with unapproved peptides?',
    },
    {
      words:  ['supplier', 'trust', 'your', 'to', 'have', 'You'],
      answer: 'You have to trust your supplier',
      hint:   '🏪 What does buying from the gray market require?',
    },
    {
      words:  ['advisory', 'have', 'panel', 'The', 'FDA', 'an', 'will', 'meeting'],
      answer: 'The FDA will have an advisory panel meeting',
      hint:   '🏛️ What is the FDA planning for July?',
    },
  ],
 
  // ── WORD BUILDER ──────────────────────────────────────────
  word_builder: [
    { word:'synthetic',   definition:'Made in a laboratory, not natural' },
    { word:'anecdotal',   definition:'Based on personal stories, not studies' },
    { word:'sterility',   definition:'Completely free from bacteria and germs' },
    { word:'unapproved',  definition:'Not licensed by an official authority' },
    { word:'advisory',    definition:'Giving recommendations but not deciding' },
  ],
 
  // ── TRUE / FALSE ──────────────────────────────────────────
  true_false: [
    {
      statement: 'Some peptides ARE used in FDA-approved medications like Ozempic.',
      correct:   true,
      reveal:    '✅ TRUE! GLP-1 drugs like Ozempic are based on a peptide that naturally exists in the body — just modified to be more effective. Not all peptides are unregulated.',
    },
    {
      statement: 'Buying unapproved peptides online is completely illegal under US law.',
      correct:   false,
      reveal:    '❌ FALSE! The grey market is legally ambiguous, not illegal. These peptides are sold "for research use only" — which is technically legal. The issue is that people are using them as drugs.',
    },
    {
      statement: 'MT-2 is used for tanning and may increase the risk of melanoma.',
      correct:   true,
      reveal:    '✅ TRUE! The video specifically warns that MT-2 can cause moles to grow larger, new moles to appear, and studies suggest a possible melanoma risk.',
    },
    {
      statement: '"ANECDOTAL" evidence comes from controlled clinical trials.',
      correct:   false,
      reveal:    '❌ FALSE! Anecdotal evidence comes from personal stories and individual experiences — NOT from controlled studies. It\'s the lowest form of scientific evidence.',
    },
    {
      statement: 'The FDA held an advisory panel to discuss peptides in January 2023.',
      correct:   false,
      reveal:    '❌ FALSE! The video says the FDA IS GOING TO have a panel meet in July (future tense). The 2023 date refers to when the FDA restricted certain peptides — not a panel meeting.',
    },
    {
      statement: '"GRAY MARKET" means a trade that is illegal and underground.',
      correct:   false,
      reveal:    '❌ FALSE! Gray (or grey) market sits between the legal market and the illegal black market. The products aren\'t banned — they\'re just being used outside the approved framework.',
    },
    {
      statement: 'People sometimes inject vials containing three different peptides mixed together.',
      correct:   true,
      reveal:    '✅ TRUE! The video says: "there might be three different peptides combined into one vial that you\'re buying on the internet." You may not know exactly what you\'re injecting.',
    },
    {
      statement: '"STERILITY" refers to the quality of being free from bacteria and germs.',
      correct:   true,
      reveal:    '✅ TRUE! Sterility is critical for anything injected into the body. One argument for regulated peptides is that licensed manufacturers are monitored for sterility.',
    },
  ],
 
},

   'phantom-parent-tax': {
 
  id:    'phantom-parent-tax',
  title: 'The Phantom Parent',
  level: 'Tax English',
  track: 'tax',
  emoji: '👻',
  badge: 'Phantom Parent',
 
  // ── VOCAB ──────────────────────────────────────────────────
  vocab: [
    {
      word:        'withholding tax',
      definition:  'Tax deducted by the payer at source before a payment reaches the recipient',
      example:     'Germany applied ___ of 25% to the dividend before transferring the net amount to Luxembourg.',
      distractors: ['beneficial owner', 'retention', 'deviation'],
    },
    {
      word:        'substance',
      definition:  'Evidence that a company has genuine economic activity — real staff, real decisions, real premises',
      example:     'LuxHolding could not demonstrate adequate ___ in Luxembourg because its directors all worked in Frankfurt.',
      distractors: ['plaintiff', 'deviation', 'directive'],
    },
    {
      word:        'beneficial owner',
      definition:  'The person or entity that genuinely receives and controls a payment — not merely a formal intermediary',
      example:     'The BZSt argued that LuxHolding was not the ___ of the dividend because it immediately passed funds upward.',
      distractors: ['plaintiff', 'shell company', 'substance'],
    },
    {
      word:        'shell company',
      definition:  'A company with no genuine business activity — exists on paper only, typically to hold assets or channel funds',
      example:     'A company with no employees, no dedicated office, and no real activity is typically described as a ___.',
      distractors: ['directive', 'plaintiff', 'substance'],
    },
    {
      word:        'abusive',
      definition:  'Describes an arrangement set up primarily to obtain a tax benefit that was not intended by the law',
      example:     'The BZSt concluded the structure was ___ under Section 50d paragraph 3 because it existed solely to route dividend income.',
      distractors: ['revoked', 'deviation', 'retention'],
    },
    {
      word:        'directive',
      definition:  'An EU law that member states must incorporate into national legislation — sets the goal but leaves method to each country',
      example:     'The EU Parent-Subsidiary ___ should exempt dividends between EU parent and subsidiary from withholding tax.',
      distractors: ['deviation', 'substance', 'withholding tax'],
    },
    {
      word:        'deviation',
      definition:  'A departure from the normal rule — applying conditions or restrictions beyond what a directive normally requires',
      example:     'LuxHolding argued that Section 50d paragraph 3 was an unlawful ___ from the Directive\'s clear exemption.',
      distractors: ['directive', 'abusive', 'refund'],
    },
    {
      word:        'plaintiff',
      definition:  'The party that brings a legal case — the one claiming that something wrong was done to them',
      example:     'Once LuxHolding commenced proceedings at the Finanzgericht, it became the formal ___ in the case.',
      distractors: ['beneficial owner', 'shell company', 'substance'],
    },
    {
      word:        'retention',
      definition:  'The act of keeping back money — in tax, withholding tax is a form of retention before payment reaches the recipient',
      example:     'The total ___ by Germany on the €9.2m dividend was approximately €2.5m including the solidarity surcharge.',
      distractors: ['refund', 'deviation', 'substance'],
    },
    {
      word:        'revoked',
      definition:  'Officially cancelled or taken back — a refund approval can be revoked if the authority later decides it was wrong',
      example:     'A refund that has already been granted can be ___ if the BZSt subsequently discovers the structure is abusive.',
      distractors: ['abusive', 'retention', 'beneficial owner'],
    },
    {
      word:        'refund',
      definition:  'Money returned after tax has been overpaid or incorrectly withheld — the taxpayer applies to reclaim it',
      example:     'Hartmann deducted withholding tax under domestic law, intending to apply for a ___ under the Directive.',
      distractors: ['retention', 'withholding tax', 'deviation'],
    },
    {
      word:        'reimburse',
      definition:  'To pay back money that was spent or withheld — used when correcting an earlier deduction or error',
      example:     'If the court rules in LuxHolding\'s favour, Germany will be required to ___ the full €2.3m plus interest.',
      distractors: ['revoke', 'withhold', 'retain'],
    },
  ],
 
  // ── GRAMMAR 1: Passive Voice ────────────────────────────────
  grammar: {
    topic: 'Passive Voice in tax and legal writing',
    rule:  'In legal and tax English, the passive voice (is/are/was/were + past participle) focuses on what happened rather than who did it. Essential for describing how rules operate, what was decided, and what was withheld. "The refund was denied." "Tax is deducted at source."',
    exercises: [
      {
        sentence: 'The withholding tax ___ from the dividend before LuxHolding received the net amount.',
        answer:   'was deducted',
        wrong:    ['deducted', 'is deducting', 'has been deducting'],
        explain:  'Past passive: was + past participle. The dividend received the action — it was deducted from.',
      },
      {
        sentence: 'The refund application ___ by the BZSt under Section 50d paragraph 3.',
        answer:   'was denied',
        wrong:    ['denied', 'has denied', 'is denying'],
        explain:  'Past passive for a completed official decision. "The BZSt denied it" → "It was denied" — the refund is the subject.',
      },
      {
        sentence: 'LuxHolding S.à r.l. ___ in Luxembourg as a holding company for the German group.',
        answer:   'was incorporated',
        wrong:    ['incorporated', 'has incorporated', 'is incorporating'],
        explain:  'Past passive for a completed historical act. The company received the action of incorporation.',
      },
      {
        sentence: 'Under the Parent-Subsidiary Directive, dividends ___ from withholding tax between EU parent and subsidiary.',
        answer:   'are exempted',
        wrong:    ['exempt', 'were exempting', 'have exempted'],
        explain:  'Present passive for a general ongoing legal rule. "The Directive exempts" → "dividends are exempted by the Directive".',
      },
      {
        sentence: 'A refund previously granted ___ if the authority subsequently discovers the structure to be abusive.',
        answer:   'can be revoked',
        wrong:    ['can revoke', 'could revoke', 'revokes'],
        explain:  'Modal passive: can + be + past participle. The refund is the subject receiving the possibility of revocation.',
      },
      {
        sentence: 'Post-hoc substance improvements generally ___ as evidence of what existed at the time of the transaction.',
        answer:   'are not accepted',
        wrong:    ['do not accept', 'have not accepted', 'were not accepting'],
        explain:  'Present passive negative for an ongoing legal principle. "Courts do not accept" → "improvements are not accepted".',
      },
    ],
  },
 
  // ── GRAMMAR 2: Third Conditional ───────────────────────────
  grammar2: {
    topic: 'Third Conditional — imagining different past outcomes',
    rule:  'Third conditional: If + past perfect → would have + past participle. Used in legal and advisory contexts to analyse what would have happened if facts had been different. "If LuxHolding had had substance, the refund would have been granted."',
    exercises: [
      {
        sentence: 'If LuxHolding ___ local directors in Luxembourg, the BZSt ___ the refund.',
        answer:   'had appointed / would have granted',
        wrong:    ['appointed / would grant', 'had appointed / would grant', 'appointed / would have granted'],
        explain:  'Third conditional: If + past perfect (had appointed), would have + past participle (would have granted). Imagining a different past.',
      },
      {
        sentence: 'If the board ___ in Luxembourg, the substance argument ___ much stronger.',
        answer:   'had met / would have been',
        wrong:    ['met / would be', 'had met / would be', 'met / would have been'],
        explain:  'Third conditional throughout. Both clauses refer to a past that did not happen — would have been is the correct result form.',
      },
      {
        sentence: 'If the directors ___ in Frankfurt, management and control ___ to be in Germany.',
        answer:   'hadn\'t been based / wouldn\'t have appeared',
        wrong:    ['weren\'t based / wouldn\'t appear', 'hadn\'t been based / wouldn\'t appear', 'weren\'t based / wouldn\'t have appeared'],
        explain:  'Negative third conditional. "Hadn\'t been based" is past perfect negative. "Wouldn\'t have appeared" is the conditional perfect result.',
      },
      {
        sentence: 'If LuxHolding ___ genuine substance from the start, this litigation ___ necessary.',
        answer:   'had established / would never have been',
        wrong:    ['established / would never be', 'had established / would never be', 'established / would never have been'],
        explain:  'Third conditional. The premise is clear: the substance was not established — hence the litigation. Both clauses reflect that alternative past.',
      },
    ],
  },
 
  // ── SENTENCE BUILDER ──────────────────────────────────────
  sentences: [
    {
      words:  ['denied', 'was', 'the', 'refund', 'by', 'BZSt', 'the'],
      answer: 'the refund was denied by the BZSt',
      hint:   '💼 How did Germany respond to LuxHolding\'s application?',
    },
    {
      words:  ['genuine', 'no', 'LuxHolding', 'had', 'substance', 'Luxembourg', 'in'],
      answer: 'LuxHolding had no genuine substance in Luxembourg',
      hint:   '🏗️ What was the core problem with the structure?',
    },
    {
      words:  ['the', 'beneficial', 'was', 'not', 'LuxHolding', 'owner'],
      answer: 'LuxHolding was not the beneficial owner',
      hint:   '⚖️ What legal argument did the BZSt make?',
    },
    {
      words:  ['tax', 'was', 'deducted', 'source', 'at', 'withholding'],
      answer: 'withholding tax was deducted at source',
      hint:   '💶 How was the tax applied to the dividend?',
    },
    {
      words:  ['the', 'anti-abuse', 'proportionate', 'must', 'be', 'provision'],
      answer: 'the anti-abuse provision must be proportionate',
      hint:   '📜 What constraint does EU law place on Germany\'s Section 50d?',
    },
  ],
 
  // ── WORD BUILDER ──────────────────────────────────────────
  word_builder: [
    { word:'withholding',  definition:'Keeping back part of a payment as tax before it reaches the recipient' },
    { word:'beneficial',   definition:'Genuinely receiving and controlling something — not just formally holding it' },
    { word:'plaintiff',    definition:'The party that brings a legal case' },
    { word:'deviation',    definition:'A departure from the normal rule' },
    { word:'subsidiary',   definition:'A company owned or controlled by a larger parent company' },
    { word:'incorporated', definition:'Formally registered as a legal company' },
  ],
 
  // ── TRUE / FALSE ──────────────────────────────────────────
  true_false: [
    {
      statement: 'LuxHolding\'s three directors all lived and worked in Luxembourg.',
      correct:   false,
      reveal:    '❌ FALSE! All three directors were German nationals living and working in Frankfurt. The board met in Frankfurt too. This is one of the clearest substance failures in the case.',
    },
    {
      statement: 'The EU Parent-Subsidiary Directive says dividends between EU parent and subsidiary should be exempt from withholding tax.',
      correct:   true,
      reveal:    '✅ TRUE! This is LuxHolding\'s strongest legal card. The Directive\'s primary rule is unambiguous — no withholding tax where a parent holds 10%+ of an EU subsidiary.',
    },
    {
      statement: 'Germany\'s anti-abuse rule in Section 50d paragraph 3 is automatically incompatible with EU law.',
      correct:   false,
      reveal:    '❌ FALSE! The ECJ accepts anti-abuse rules. The Directive itself (Article 1(2)) permits them. The question is whether Section 50d is proportionate — it must not go further than necessary to prevent abuse.',
    },
    {
      statement: 'A refund initially denied can be reconsidered if new evidence relates to the facts at the time of the original transaction.',
      correct:   true,
      reveal:    '✅ TRUE! The court can consider evidence about what genuinely existed at the time the dividend was paid. Post-dispute improvements are different — those don\'t help.',
    },
    {
      statement: 'Adding substance after the dividend was paid fixes the problem retroactively.',
      correct:   false,
      reveal:    '❌ FALSE! Retrospective substance is not generally accepted. The tax analysis looks at the facts at the time the payment was made — Year 3 when the dividend was paid, not Year 4 when improvements were made.',
    },
    {
      statement: '"PLAINTIFF" means the party that defends itself against a legal claim.',
      correct:   false,
      reveal:    '❌ FALSE! The plaintiff BRINGS the case. The party defending itself is the defendant. LuxHolding is the plaintiff because it is the one challenging the BZSt\'s refusal.',
    },
    {
      statement: '"SUBSTANCE" in tax law refers to genuine economic activity — real staff, real premises, real decision-making.',
      correct:   true,
      reveal:    '✅ TRUE! Substance is the evidence that a company really operates where it says it does. Without it, a holding company looks like a "letterbox" — present only on paper.',
    },
    {
      statement: 'LuxHolding\'s shared serviced office — used by 40 other holding companies — was strong evidence of genuine substance.',
      correct:   false,
      reveal:    '❌ FALSE! A shared serviced address with dozens of other companies is a classic red flag — strong evidence of MISSING substance, not genuine presence.',
    },
    {
      statement: 'The "beneficial owner" test asks whether a company genuinely controls the funds it receives, not just formally holds them.',
      correct:   true,
      reveal:    '✅ TRUE! Beneficial ownership is about real economic control. If LuxHolding immediately passed dividends upward with no discretion, the BZSt argues it was merely a conduit — not a genuine owner.',
    },
    {
      statement: 'A "deviation" from an EU Directive is always unlawful.',
      correct:   false,
      reveal:    '❌ FALSE! Deviations are permitted if they are proportionate and serve a legitimate purpose (like preventing abuse). The question is whether Germany\'s deviation goes further than necessary — not whether deviation itself is always wrong.',
    },
  ],
 
},

   'weekly-drop-issue-006': {
  title: 'The Weekly Drop - Issue 006 - Harry Kane: From Nowhere to Bayern',
  level: 'All Levels',
  vocab: [
    {
      word: 'loan spell',
      definition: 'A temporary period when a footballer plays for a different club to gain experience',
      example: 'Kane spent a difficult ___ at Norwich City, where injury disrupted his season.',
      distractors: ['transfer', 'hat-trick', 'penalty spot']
    },
    {
      word: 'perseverance',
      definition: 'Continuing to try despite difficulties, setbacks, or failure',
      example: 'His ___ through four loan clubs is what eventually brought him to the top.',
      distractors: ['defending', 'ambition', 'reputation']
    },
    {
      word: 'transfer',
      definition: 'The permanent move of a footballer from one club to another, usually for a fee',
      example: 'Kane\'s ___ from Tottenham to Bayern Munich cost around €100 million.',
      distractors: ['loan spell', 'contract', 'release']
    },
    {
      word: 'top scorer',
      definition: 'The player who has scored the most goals in a competition or season',
      example: 'He won the Bundesliga ___ award in both of his first two seasons in Germany.',
      distractors: ['armband', 'captain', 'hat-trick']
    },
    {
      word: 'penalty spot',
      definition: 'The marked point 11 metres from the goal from which a penalty kick is taken',
      example: 'Kane had scored all 23 of his Bundesliga penalties — he was ice-cool from the ___.',
      distractors: ['loan spell', 'transfer', 'top scorer']
    },
    {
      word: 'hat-trick',
      definition: 'Three goals scored by the same player in a single match',
      example: 'Kane scored his eleventh ___ for Bayern in all competitions against Dinamo Zagreb.',
      distractors: ['penalty spot', 'armband', 'resilience']
    },
    {
      word: 'armband',
      definition: 'The captain\'s band worn on the upper arm; to wear the armband means to be captain',
      example: 'Kane has worn the ___ for England since 2018, under three different managers.',
      distractors: ['transfer', 'hat-trick', 'top scorer']
    },
    {
      word: 'resilience',
      definition: 'The ability to recover quickly from setbacks — injuries, rejection, failure',
      example: 'Coaches point to Kane as a model of ___, having bounced back from every setback.',
      distractors: ['hair', 'ambition', 'loyalty']
    },
  ],
  grammar: {
    topic: 'Past simple — regular and irregular verbs',
    rule: 'The past simple is used for finished actions in the past. Regular verbs add -ed (joined, scored, signed). Irregular verbs change completely (broke, became, went, scored). The past simple does not change for different subjects (I joined / he joined / they joined).',
    exercises: [
      {
        sentence: 'Kane ___ the Tottenham academy at the age of nine in 2004.',
        answer: 'joined',
        wrong: ['joins', 'has joined'],
        explain: 'Regular past simple: join → joined. The action is finished and in the past.'
      },
      {
        sentence: 'He ___ a bone in his foot during his second appearance for Norwich.',
        answer: 'broke',
        wrong: ['breaked', 'has broken'],
        explain: 'Irregular past simple: break → broke. Never "breaked" — this is a common mistake.'
      },
      {
        sentence: 'In 2014/15, he ___ the first Spurs player to score 30 goals since Gary Lineker.',
        answer: 'became',
        wrong: ['becomes', 'becomed'],
        explain: 'Irregular past simple: become → became. "Becomed" does not exist in English.'
      },
      {
        sentence: 'Kane ___ six goals at the 2018 World Cup, winning the Golden Boot.',
        answer: 'scored',
        wrong: ['score', 'was scoring'],
        explain: 'Regular past simple: score → scored. We use simple past (not was scoring) for a completed total.'
      },
      {
        sentence: 'After his loan spell at Leicester, Kane ___ back to Tottenham determined to fight for his place.',
        answer: 'went',
        wrong: ['goed', 'was gone'],
        explain: 'Irregular past simple: go → went. "Goed" is a very common learner error — go is irregular.'
      },
    ]
  },
      // ── SENTENCE BUILDER ──────────────────────────────────────
  sentences: [
     {
      words:  ['grew', 'London', 'in', 'Kane', 'Harry', 'east', 'in', 'up', 'Walthamstow'],
      answer: 'Harry Kane grew up in Walthamstow in east London',
      hint:   '👦🏻 Where did Harry Kane live as a child?',
    },
      {
      words:  ['Golden', 'World', 'with', 'the', 'Kane', 'won', 'Cup', 'Boot', 'goals', '2018', 'six'],
      answer: 'Kane won the 2018 World Cup Golden Boot with six goals.',
      hint:   '🥅 What did Harry win in 2018, and why?',
    },
     {
      words:  ['the', 'missed', 'never', 'penalty', 'Kane', 'had', 'a', 'Bundesliga', 'in'],
      answer: 'Kane had never missed a penalty in the Bundesliga',
      hint:   '🎯 Harry Kane had a great record for something until very recently.',
    },
     {
      words:  ['million', 'cost', 'transfer', 'Munich', 'hundred', 'to', 'euros', 'His', 'Bayern', 'one', 'around'],
      answer: 'His transfer to Bayern Munich cost around one hundred million euros.',
      hint:   '💰 What was the price of one Harry Kane to Germany?',
    },
     {
      words:  ['play', 'Kane', 'Hotspur', 'used', 'Harry', 'to', 'for', 'Tottenham'],
      answer: 'Harry Kane used to play for Tottenham Hotspur.',
      hint:   '🐓 Where was Harry before Bayern Munich?',
    },
    
  ],
  word_builder: [
    { word:'persevere',   definition:'To continue even in difficult circumstances' },
    { word:'resilient',   definition:'Able to recover easily and quickly from unpleasant or damaging events' },
    { word:'score',       definition:'To gain a goal or a point' },
    { word:'transfer',    definition:'To move from one place to another' },
  ],

 true_false: [
    {
      statement: 'Harry Kane had four loan spells before joining Tottenham\'s first team.',
      correct:   true,
      reveal:    '✅ TRUE! Leyton Orient, Millwall, Norwich City and Leicester City.',
    },
    {
      statement: 'Kane has a near 100% penalty scoring record in the Bundesliga.',
      correct:   true,
      reveal:    '✅ TRUE! He only recently missed after scoring all 23 of his Bundesliga penalties.',
    },
    {
      statement: 'Kane won the Bundesliga top scorer award in both his first two seasons.',
      correct:   true,
      reveal:    '❌ FALSE! He is the first player in Bundesliga history to achieve this.',
    },
    {
      statement: 'Kane has been England captain since 2022.',
      correct:   false,
      reveal:    '❌ FALSE! He has been England captain since 2018.',
    },
   ],
   },

     'shepherds-pie-intermediate': {
 
    // ── IDENTITY ─────────────────────────────────────────────
    id:    'shepherds-pie-intermediate',
    title: "How to Make an Authentic Shepherd's Pie",
    level: 'Intermediate',
    track: 'intermediate',
    emoji: '🥧',
    badge: 'Master Chef',
 
    // ── VOCAB ────────────────────────────────────────────────
    vocab: [
      {
        word:        'mince',
        definition:  'Meat that has been finely chopped or ground into small pieces',
        example:     'For a proper Shepherd\'s Pie, you need lamb ___ — not beef.',
        distractors: ['sear', 'double cream', 'mash'],
      },
      {
        word:        'sear',
        definition:  'To cook the surface of meat at high heat to brown it and develop flavour',
        example:     'The chef will ___ the lamb first to give it a caramelised colour.',
        distractors: ['mince', 'mash', 'boil'],
      },
      {
        word:        'caramelise',
        definition:  'To heat food until the natural sugars turn brown and develop a richer flavour',
        example:     'Cook the onions slowly until they ___ and turn golden and sweet.',
        distractors: ['mince', 'sear', 'mash'],
      },
      {
        word:        'mash',
        definition:  'To crush cooked food, especially potatoes, into a soft, smooth mixture',
        example:     'It\'s best to ___ the potatoes by hand rather than using an electric mixer.',
        distractors: ['sear', 'caramelise', 'layer'],
      },
      {
        word:        'double cream',
        definition:  'Very thick, rich cream with a high fat content, used in cooking and baking',
        example:     'Add a splash of ___ to the mashed potato for extra richness.',
        distractors: ['mince', 'tomato paste', 'egg yolk'],
      },
      {
        word:        'authentic',
        definition:  'Genuine and true to the original — not a copy or a simplified version',
        example:     'If you want an ___ Shepherd\'s Pie, use lamb mince, not beef.',
        distractors: ['traditional', 'popular', 'simple'],
      },
      {
        word:        'rigmarole',
        definition:  'A long and unnecessarily complicated process or procedure',
        example:     'The younger generation can\'t be fussed to go through the ___ of buying ingredients and preparing everything.',
        distractors: ['tradition', 'challenge', 'process'],
      },
      {
        word:        'consensus',
        definition:  'A general agreement among a group of people',
        example:     'There is a ___ that Shepherd\'s Pie has roots in both Britain and Ireland.',
        distractors: ['tradition', 'compromise', 'argument'],
      },
    ],
 
    // ── GRAMMAR 1: Passive Voice ─────────────────────────────
    grammar: {
      topic: 'Passive Voice — recipe and instructional English',
      rule:  'In recipe English, we use passive voice because the food (not the cook) is the subject. Form: is / are + past participle. "The potatoes are peeled." "The lamb is seared." This makes instructions sound objective and professional.',
      exercises: [
        {
          sentence: 'The potatoes ___ before the mash is prepared.',
          answer:   'are peeled and boiled',
          wrong:    ['peeled and boiled', 'peel and boil', 'is peeled and boiled'],
          explain:  'Present passive: are + past participle. The potatoes receive the action — they don\'t peel themselves! "Are peeled and boiled" — plural subject.'
        },
        {
          sentence: 'The lamb ___ at high heat to develop flavour and colour.',
          answer:   'is seared',
          wrong:    ['sears', 'was searing', 'has seared'],
          explain:  'Present passive: is + past participle. The lamb receives the action of searing. Recipe present passive describes a standard step.'
        },
        {
          sentence: 'The pie ___ in two layers — first the sauce, then the mash.',
          answer:   'is made',
          wrong:    ['makes', 'is making', 'has been making'],
          explain:  'Present passive: is + past participle. The pie is the subject receiving the action of being assembled.'
        },
        {
          sentence: 'The dish ___ at 180°C for approximately 15 minutes.',
          answer:   'is baked',
          wrong:    ['bakes', 'was baking', 'has baked'],
          explain:  'Present passive for a recipe instruction. "Is baked" — the dish receives the action of baking. Very standard in recipe writing.'
        },
      ],
    },
 
    // ── GRAMMAR 2: Second Conditional ────────────────────────
    grammar2: {
      topic: 'Second Conditional — warnings, advice and hypotheticals',
      rule:  'Second conditional: If + past simple → would + infinitive. Used for hypothetical situations, warnings and advice. "If you added too much milk, the mash would split." Formal English prefers "were" (not "was") in the if clause for hypotheticals.',
      exercises: [
        {
          sentence: 'If you ___ too much milk, the mash ___ watery.',
          answer:   'added / would become',
          wrong:    ['add / will become', 'had added / would have become', 'added / becomes'],
          explain:  'Second conditional: if + past simple (added) → would + infinitive (would become). A hypothetical warning — not a guaranteed fact.'
        },
        {
          sentence: 'If Shepherd\'s Pie ___ made with beef, it ___ a Cottage Pie.',
          answer:   'were / would be',
          wrong:    ['is / will be', 'was / would have been', 'had been / would be'],
          explain:  'Second conditional: "were" (formal subjunctive) + would + infinitive. Hypothetical — the pie is being discussed as a lamb dish, not a beef one.'
        },
        {
          sentence: 'If the chef ___ an electric mixer, the mash ___ too lumpy.',
          answer:   'used / would be',
          wrong:    ['had used / would have been', 'uses / will be', 'was using / were'],
          explain:  'Second conditional: if + past simple (used) → would + infinitive (would be). Advice/warning about a method the chef recommends against.'
        },
        {
          sentence: 'If you ___ lamb, you ___ making the authentic version.',
          answer:   'chose / would be',
          wrong:    ['choose / will be', 'had chosen / would have been', 'chose / are'],
          explain:  'Second conditional: if + past simple (chose) → would + infinitive (would be). Confirming the correct choice in a hypothetical frame.'
        },
      ],
    },
 
    // ── SENTENCE BUILDER ────────────────────────────────────
    sentences: [
      {
        words:  ['lamb','traditional','If','want','you','mince','use','it','super','to','be'],
        answer: 'If you want it to be super traditional use lamb mince',
        hint:   '🐑 The chef\'s clear recommendation about which meat to use'
      },
      {
        words:  ['leaves','electric','An','too','them','often','mixer','lumpy'],
        answer: 'An electric mixer often leaves them too lumpy',
        hint:   '🥔 Why the chef prefers to mash by hand'
      },
      {
        words:  ['were','accepted','cheap','Potatoes','as','widely','food','a','filling'],
        answer: 'Potatoes were widely accepted as a cheap filling food',
        hint:   '🌍 How potatoes became important in European cooking'
      },
      {
        words:  ['the','sauce','mash','is','The','over','spread'],
        answer: 'The mash is spread over the sauce',
        hint:   '🥧 How the two layers of Shepherd\'s Pie are assembled'
      },
      {
        words:  ['it','been','think','a','in','I','consensus','there','is','both','that','has'],
        answer: 'I think there is a consensus that it has been in both',
        hint:   '🇬🇧🇮🇪 The chef\'s view on whether it\'s British or Irish'
      },
    ],
 
    // ── WORD BUILDER ────────────────────────────────────────
    word_builder: [
      { word:'authentic',   definition:'Genuine and true to the original tradition' },
      { word:'caramelise',  definition:'To heat food until sugars turn brown and sweet' },
      { word:'consensus',   definition:'A general agreement among a group of people' },
      { word:'rigmarole',   definition:'An unnecessarily long and complicated process' },
      { word:'mince',       definition:'Finely ground or chopped meat' },
      { word:'sear',        definition:'To cook meat quickly at high heat to brown the surface' },
    ],
 
    // ── TRUE / FALSE ─────────────────────────────────────────
    true_false: [
      {
        statement: 'Shepherd\'s Pie should technically be made with lamb, because a shepherd looks after sheep.',
        correct:   true,
        reveal:    '✅ TRUE! The word "shepherd" = someone who looks after sheep. So Shepherd\'s Pie = lamb. If you use beef, it\'s technically called Cottage Pie.'
      },
      {
        statement: 'Cottage Pie and Shepherd\'s Pie are the same dish with the same ingredients.',
        correct:   false,
        reveal:    '❌ FALSE! The key difference is the meat. Shepherd\'s Pie = lamb. Cottage Pie = beef. Same mashed potato top, different filling.'
      },
      {
        statement: 'Potatoes were used in European cooking long before the 18th century.',
        correct:   false,
        reveal:    '❌ FALSE! Potatoes came from the Americas and were NOT widely accepted in Europe as a cheap filling food until the 18th century.'
      },
      {
        statement: 'The first written record of "cottage pie" dates from 1791.',
        correct:   true,
        reveal:    '✅ TRUE! It appears in the diary of English Parson James Woodforde in 1791 — and it was made with beef, not lamb.'
      },
      {
        statement: 'An electric mixer is the preferred tool for making the best mashed potato.',
        correct:   false,
        reveal:    '❌ FALSE! The chef clearly says it\'s best to mash by hand. An electric mixer often leaves the mash too lumpy.'
      },
      {
        statement: 'In the Irish version of the recipe, Guinness is sometimes added.',
        correct:   true,
        reveal:    '✅ TRUE! One speaker says: "In the Irish recipe, a lot of the time they put Guinness in there." This is one way the Irish version is said to differ from the British one.'
      },
      {
        statement: '"Caramelise" and "sear" mean exactly the same thing.',
        correct:   false,
        reveal:    '❌ FALSE! "Sear" means cooking at high heat to brown the surface. "Caramelise" specifically refers to sugars turning brown and developing a sweeter flavour. They overlap but are not the same.'
      },
      {
        statement: 'The chef says cheese is traditionally used as a topping on Shepherd\'s Pie.',
        correct:   false,
        reveal:    '❌ FALSE! The chef says cheese is NOT traditionally used. Egg yolk is acceptable, but cheese is not part of the classic recipe.'
      },
    ],
 
  },
   'merger-machine-tax': {
 
    // ── IDENTITY ─────────────────────────────────────────────
    id:    'merger-machine-tax',
    title: 'The Merger Machine',
    level: 'Tax English',
    track: 'tax',
    emoji: '🏦',
    badge: 'Deal Maker',
 
    // ── VOCAB ────────────────────────────────────────────────
    vocab: [
      {
        word:        'due diligence',
        definition:  'The investigation a buyer does before a deal — checking finances, tax, legal issues, and any hidden risks',
        example:     'TechCorp\'s ___ team uncovered €18m of unrecognised deferred tax liabilities in RivalSoft\'s accounts.',
        distractors: ['tax covenant', 'completion accounts', 'earn-out'],
      },
      {
        word:        'indemnity',
        definition:  'A promise by the seller to pay the buyer if a specific problem arises after the deal closes',
        example:     'TechCorp demanded an ___ from FounderCo covering any pre-completion tax liability that arose after the deal closed.',
        distractors: ['warranty', 'tax covenant', 'earn-out'],
      },
      {
        word:        'tax covenant',
        definition:  'A contractual promise about tax — often that the seller will cover any tax liabilities from before the sale',
        example:     'The ___ in the SPA required FounderCo to cover any tax liability of RivalSoft that arose before completion.',
        distractors: ['indemnity', 'warranty', 'deferred tax'],
      },
      {
        word:        'goodwill',
        definition:  'The amount paid for a business above the value of its identifiable assets — often includes brand, customers, and reputation',
        example:     'TechCorp paid €480m for RivalSoft. The premium above asset value sits on the balance sheet as ___.',
        distractors: ['deferred tax', 'uplift', 'step-up'],
      },
      {
        word:        'deferred tax',
        definition:  'Tax that is owed but not yet paid — it appears on the balance sheet as a liability',
        example:     'The accountants found €18m of ___ liabilities that had not been fully recognised in RivalSoft\'s accounts.',
        distractors: ['goodwill', 'indemnity', 'earn-out'],
      },
      {
        word:        'earn-out',
        definition:  'A payment to the seller that depends on future performance — if profits hit a target, the seller gets more money',
        example:     'FounderCo negotiated a €40m ___ payable in year three if EBITDA hit €60m.',
        distractors: ['indemnity', 'tax covenant', 'completion accounts'],
      },
      {
        word:        'step-up',
        definition:  'An increase in the tax value of an asset when it changes ownership — reduces future taxable gains',
        example:     'In an asset deal, TechCorp could have got a ___ in the tax base of RivalSoft\'s IT assets — but a share deal does not allow this.',
        distractors: ['uplift', 'goodwill', 'hive-down'],
      },
      {
        word:        'hive-down',
        definition:  'Moving assets from a parent company into a subsidiary before a sale — often used to structure a deal more efficiently',
        example:     'The tax advisors proposed a ___ of RivalSoft\'s main business into a new subsidiary before TechCorp acquired it.',
        distractors: ['carve-out', 'step-up', 'earn-out'],
      },
      {
        word:        'completion accounts',
        definition:  'The final accounts prepared on the day a deal closes — they show the exact financial position at completion',
        example:     '___ prepared at midnight on the closing date confirmed the exact cash, debt and working capital position of RivalSoft.',
        distractors: ['due diligence', 'tax covenant', 'warranty'],
      },
      {
        word:        'warranty',
        definition:  'A statement made by the seller that something is true — if it is wrong, the buyer can claim compensation',
        example:     'FounderCo gave TechCorp a ___ that RivalSoft\'s tax returns were accurate and there were no open investigations.',
        distractors: ['indemnity', 'tax covenant', 'earn-out'],
      },
      {
        word:        'carve-out',
        definition:  'A part of a business that is excluded or separated from a transaction',
        example:     'The parties agreed a ___ of RivalSoft\'s legacy hardware division, which would not be included in the deal.',
        distractors: ['hive-down', 'step-up', 'earn-out'],
      },
      {
        word:        'uplift',
        definition:  'An increase in value — tax uplift means the taxable base of an asset is increased, reducing future tax',
        example:     'TechCorp\'s model assumed a tax ___ on RivalSoft\'s IP assets — but the share deal structure made this unavailable.',
        distractors: ['step-up', 'goodwill', 'deferred tax'],
      },
    ],
 
    // ── GRAMMAR 1: Passive Voice ──────────────────────────────
    // M&A and tax documents rely heavily on passive voice
    grammar: {
      topic: 'Passive Voice in deal and tax documentation',
      rule:  'In deal documentation and tax advice, passive voice focuses on what happened — not who did it. Form: is/are/was/were + past participle. "The price was agreed." "Tax is deducted." "Goodwill is recorded." Very common in SPAs, due diligence reports and tax opinions.',
      exercises: [
        {
          sentence: 'The €18m deferred tax liability ___ in RivalSoft\'s accounts before due diligence.',
          answer:   'had not been recognised',
          wrong:    ['was not recognising', 'did not recognise', 'has not recognised'],
          explain:  'Past perfect passive: had not been + past participle. The liability existed before the investigation — it just wasn\'t shown.',
        },
        {
          sentence: 'TechCorp\'s goodwill of €480m ___ on the balance sheet as a non-deductible intangible.',
          answer:   'will be recorded',
          wrong:    ['records', 'is recording', 'was recording'],
          explain:  'Future passive: will be + past participle. This is what will happen after the deal closes.',
        },
        {
          sentence: 'The tax covenant ___ for at least four years to cover the German assessment period.',
          answer:   'should be extended',
          wrong:    ['should extend', 'must extending', 'is extending'],
          explain:  'Modal passive: should be + past participle. Advice — the covenant ought to receive the action of being extended.',
        },
        {
          sentence: 'Under § 8c KStG, loss carry-forwards ___ when more than 50% of shares change hands.',
          answer:   'can be cancelled',
          wrong:    ['can cancel', 'are cancelling', 'have cancelled'],
          explain:  'Modal passive for a general legal rule: can be + past participle. The losses receive the action — they can be cancelled by the rule.',
        },
        {
          sentence: 'The earn-out payment ___ as employment income if the founder remains an employee.',
          answer:   'may be recharacterised',
          wrong:    ['may recharacterise', 'is recharacterising', 'could have recharacterised'],
          explain:  'Modal passive: may be + past participle. The payment is the subject — it might receive the action of recharacterisation.',
        },
      ],
    },
 
    // ── GRAMMAR 2: Third Conditional ─────────────────────────
    grammar2: {
      topic: 'Third Conditional — deal analysis and hypothetical advice',
      rule:  'Third conditional: If + past perfect → would have + past participle. In M&A, used constantly to analyse what would have been different if the structure had been different. "If TechCorp had chosen an asset deal, it would have obtained a tax step-up."',
      exercises: [
        {
          sentence: 'If TechCorp ___ an asset deal, it ___ a step-up in the tax base of RivalSoft\'s assets.',
          answer:   'had chosen / would have obtained',
          wrong:    ['chose / would obtain', 'had chosen / would obtain', 'chose / would have obtained'],
          explain:  'Third conditional: If + past perfect (had chosen) → would have + past participle (would have obtained). The deal was a share deal — this imagines the alternative.',
        },
        {
          sentence: 'If the founder ___ any post-completion role, the earn-out recharacterisation risk ___ much lower.',
          answer:   'had not accepted / would have been',
          wrong:    ['didn\'t accept / would be', 'had not accepted / would be', 'didn\'t accept / would have been'],
          explain:  'Third conditional negative: If + past perfect negative → would have + past participle. Imagining a different set of facts.',
        },
        {
          sentence: 'If TechCorp ___ the deferred tax liabilities, it ___ €18m more than the business was worth.',
          answer:   'hadn\'t discovered / would have paid',
          wrong:    ['didn\'t discover / would pay', 'hadn\'t discovered / would pay', 'didn\'t discover / would have paid'],
          explain:  'Third conditional: the discovery was the key value-protecting action. Without it, TechCorp would have overpaid.',
        },
        {
          sentence: 'If FounderCo ___ a longer covenant, TechCorp ___ better protection against year-four tax assessments.',
          answer:   'had agreed / would have had',
          wrong:    ['agreed / would have', 'had agreed / would have', 'agreed / would have had'],
          explain:  'Third conditional for a negotiation counterfactual. FounderCo refused the longer covenant — this imagines the outcome if they had agreed.',
        },
      ],
    },
 
    // ── SENTENCE BUILDER ────────────────────────────────────
    sentences: [
      {
        words:  ['deal', 'asset', 'a', 'step-up', 'allows', 'in', 'tax', 'the', 'base', 'buyer', 'an', 'the'],
        answer: 'an asset deal allows the buyer a step-up in the tax base',
        hint:   '🏗️ Why might TechCorp prefer an asset deal to a share deal?',
      },
      {
        words:      ['founder', 'the', 'stays', 'if', 'earn-out', 'employed', 'the', 'be', 'recharacterised', 'may'],
        answer:     'if the founder stays employed the earn-out may be recharacterised',
        altAnswers: ['the earn-out may be recharacterised if the founder stays employed'],
        hint:       '⚠️ The key earn-out tax risk — what triggers it?',
      },
      {
        words:  ['period', 'the', 'years', 'German', 'is', 'assessment', 'four', 'standard'],
        answer: 'the standard German assessment period is four years',
        hint:   '📅 Why TechCorp needs more than a three-year indemnity',
      },
      {
        words:  ['company', 'indemnity', 'future', 'us', 'any', 'gave', 'losses', 'cover', 'an', 'the', 'to'],
        answer: 'the company gave us an indemnity to cover any future losses',
        hint:   '⚖️ Start with the group of people who are providing the protection',
      },
    ],
 
    // ── WORD BUILDER ────────────────────────────────────────
    word_builder: [
      { word:'indemnity',   definition:'A promise to pay if a specific loss arises' },
      { word:'covenant',    definition:'A contractual promise — often about tax obligations' },
      { word:'diligence',   definition:'Careful investigation before making a commitment' },
      { word:'goodwill',    definition:'The premium paid above the value of identifiable assets' },
      { word:'completion',  definition:'The moment a deal formally closes and ownership transfers' },
      { word:'warranty',    definition:'A factual statement that gives rise to a claim if untrue' },
    ],
 
    // ── TRUE / FALSE ─────────────────────────────────────────
    true_false: [
      {
        statement: 'In a share deal, the buyer can obtain a step-up in the tax base of the target\'s assets.',
        correct:   false,
        reveal:    '❌ FALSE! A step-up in basis is only available in an asset deal. In a share deal, the buyer inherits the existing tax base — no reset. This is one of the biggest tax disadvantages of share deals for buyers.',
      },
      {
        statement: 'Goodwill on an asset purchase in Germany can be amortised for tax over 15 years.',
        correct:   true,
        reveal:    '✅ TRUE! Goodwill arising on an asset deal IS tax-deductible in Germany — amortised over 15 years. This is exactly why buyers often prefer asset deals, and why sellers resist them.',
      },
      {
        statement: 'A tax indemnity and a tax warranty give the buyer exactly the same level of protection.',
        correct:   false,
        reveal:    '❌ FALSE! An indemnity is pound-for-pound — if the liability arises, the seller pays, full stop. A warranty requires the buyer to PROVE loss. Indemnities are much stronger protection, especially for known tax risks.',
      },
      {
        statement: 'If an earn-out payment is linked to a founder\'s continued employment, it may be taxed at income tax rates rather than capital gains rates.',
        correct:   true,
        reveal:    '✅ TRUE! This is a classic M&A tax trap. German tax authorities look at economic reality — if the payment is really for services, it gets taxed as employment income (up to 45%), not as a capital gain (flat 25%).',
      },
      {
        statement: 'Under § 8c KStG, German loss carry-forwards are always fully preserved when shares change hands.',
        correct:   false,
        reveal:    '❌ FALSE! § 8c KStG can cancel loss carry-forwards when more than 50% of shares change hands. There ARE exceptions (the hidden reserves clause, the restructuring clause) — but losses are absolutely not automatically preserved.',
      },
      {
        statement: 'Completion accounts determine the final purchase price by showing exact cash, debt and working capital at closing.',
        correct:   true,
        reveal:    '✅ TRUE! This is exactly what completion accounts do. They can lead to price adjustments up or down versus the agreed headline price — so they are always heavily negotiated.',
      },
      {
        statement: '"Earn-out" means TechCorp gets money back if RivalSoft misses its targets.',
        correct:   false,
        reveal:    '❌ FALSE! An earn-out is additional money paid TO THE SELLER if targets are hit — it\'s not a refund mechanism for the buyer. It bridges the gap between what buyer and seller think the business is currently worth.',
      },
      {
        statement: 'A tax covenant in an SPA is different from a warranty — it operates on an indemnity basis.',
        correct:   true,
        reveal:    '✅ TRUE! A tax covenant is effectively a specific tax indemnity — if a pre-completion tax liability arises, the seller pays pound-for-pound, without the buyer needing to prove consequential loss. Much stronger than a general warranty.',
      },
    ],
 
  },

   'weekly-drop-issue-007': {
  id:    'weekly-drop-issue-007',
  title: "The Weekly Drop - Issue 007 - The €10M Gift: One Man vs Munich's Housing Crisis",
  level: 'All Levels',
  track: 'weekly-drop',
  emoji: '🏠',
  badge: 'Good Neighbour',

  vocab: [
    { word:'housing crisis',       definition:'A situation where there are not enough affordable homes for people who need them.',          example:'Germany faces a serious ___ with a shortage of around 1.4 million homes.',           distractors:['donation','plot','non-profit'] },
    { word:'donation',             definition:'Something given freely without expecting payment in return.',                               example:'Otto\'s ___ of his land to the foundation was worth around €10 million.',             distractors:['housing crisis','soaring','plot'] },
    { word:'affordable housing',   definition:'Homes with rents or prices low enough for people on modest incomes to afford.',            example:'The foundation will build around 20 units of ___ on the donated land.',              distractors:['non-profit','multi-generational','soaring'] },
    { word:'non-profit',           definition:'An organisation that does not aim to make money for owners or shareholders.',              example:'The ___ foundation will reinvest any surplus back into creating more homes.',          distractors:['affordable housing','plot','social responsibility'] },
    { word:'social responsibility',definition:'The duty to act in a way that benefits society, not just yourself.',                       example:'His decision is a powerful example of ___ in the property market.',                   distractors:['donation','soaring','non-profit'] },
    { word:'soaring',              definition:'Rising very fast and steeply — used for prices, demand or costs.',                        example:'___ rents mean young families can no longer afford to live in Munich.',               distractors:['housing crisis','multi-generational','plot'] },
    { word:'multi-generational',   definition:'Involving or designed for people of different ages living or working together.',           example:'The project promotes ___ living — young adults, families and older residents together.',distractors:['affordable housing','soaring','non-profit'] },
    { word:'plot',                 definition:'A piece of land, especially one intended for building on.',                                example:'Otto\'s 3,000 m² ___ in Munich is estimated to be worth around €10 million.',         distractors:['donation','housing crisis','social responsibility'] },
    { word:'priced out',           definition:'When prices rise so high that someone can no longer afford to live somewhere.',            example:'Young families are being ___ of Munich by soaring rents.',                           distractors:['soaring','plot','non-profit'] },
  ],

  grammar: {
    topic: 'Passive Voice — present and past passive in news English',
    rule:  'Present passive: is/are + past participle. Past passive: was/were + past participle. In news and report writing, passive focuses on what happened rather than who did it. "The land was donated." "Homes are planned." Very common in journalism and social policy writing.',
    exercises: [
      { sentence:'The 3,000 m² plot ___ to a non-profit foundation by Otto Gugger.',  answer:'was donated',    wrong:['donated','is donating','has donated'],           explain:'Past passive: was + past participle. The plot received the action — it was donated.' },
      { sentence:'Around 20 affordable homes ___ on the site over the coming years.',  answer:'are planned',    wrong:['plan','were planning','have planned'],           explain:'Present passive for an ongoing arrangement: are + past participle.' },
      { sentence:'Young families ___ of Munich by soaring rents every year.',          answer:'are being priced out', wrong:['price out','were priced out','have priced out'], explain:'Present continuous passive: are being + past participle. An ongoing current process.' },
      { sentence:'Germany ___ short of around 1.4 million homes.',                    answer:'is estimated to be', wrong:['estimates','was estimating','has estimated'], explain:'Passive with infinitive: is estimated to be — very common in journalism for reported figures.' },
    ],
  },

  grammar2: {
    topic: 'Collocations — verbs that go with nouns in housing/economics news',
    rule:  'In economics and news English, certain verbs collocate (go together) with certain nouns. "Prices REACH a level." "Costs DRIVE a shortage." "A decision STANDS AS an example." Learning these verb+noun pairs makes your English sound natural and professional.',
    exercises: [
      { sentence:'Rents for small apartments can ___ €1,500 per month in Munich.',         answer:'reach',  wrong:['arrive at','come to','touch'],    explain:'"Reach" is the standard collocation with prices and levels. Not "arrive" or "come to" in formal written English.' },
      { sentence:'Rising construction costs have ___ Germany\'s housing shortage.',        answer:'driven', wrong:['caused','made','done'],            explain:'"Drive" is the journalistic verb for forces that produce crises and trends. More powerful than "cause" alone.' },
      { sentence:'His contribution ___ a powerful example of social responsibility.',      answer:'stands as', wrong:['is like','looks like','seems'], explain:'"Stand as" means to serve as an example or symbol. Fixed phrase — very common in opinion and analysis writing.' },
      { sentence:'The foundation will ___ an impact on the community\'s future.',          answer:'make',   wrong:['do','take','give'],               explain:'"Make an impact" is the standard collocation. "Make a difference" also works. Never "do an impact".' },
    ],
  },

  sentences: [
    { words:['plot','donated','Otto','his','foundation','to','a','non-profit'],           answer:'Otto donated his plot to a non-profit foundation',          hint:'🏠 What did Otto Gugger do with his land?' },
    { words:['housing','a','human','basic','serve','should','need','as'],                 answer:'housing should serve as a basic human need',                hint:'💬 What does Otto believe about housing?' },
    { words:['out','young','priced','being','of','Munich','are','families'],              answer:'young families are being priced out of Munich',             hint:'📈 What is happening to families because of soaring rents?' },
    { words:['million','Germany','short','1.4','homes','is','of'],                        answer:'Germany is short of 1.4 million homes',                     hint:'🏗️ What is the scale of Germany\'s housing shortage?' },
  ],

  word_builder: [
    { word:'donation',      definition:'Giving something freely without expecting payment' },
    { word:'affordable',    definition:'Cheap enough for people on modest incomes' },
    { word:'generational',  definition:'Relating to people of a particular age group' },
    { word:'soaring',       definition:'Rising very fast and steeply' },
    { word:'non-profit',    definition:'Not aiming to make money for owners' },
    { word:'responsibility',definition:'A duty to act well toward others' },
  ],

  true_false: [
    { statement:'Otto Gugger sold his land to a property developer for €10 million.',                              correct:false, reveal:'❌ FALSE! He DONATED it — gave it away freely. He received nothing financially. That is what makes the story remarkable.' },
    { statement:'The foundation "Daheim im Viertel" means roughly "At Home in the Neighbourhood" in German.',      correct:true,  reveal:'✅ TRUE! "Daheim" = at home, "im Viertel" = in the neighbourhood. A name that perfectly captures the community spirit of the project.' },
    { statement:'Germany currently has a shortage of around 1.4 million homes.',                                   correct:true,  reveal:'✅ TRUE! Rising construction costs and insufficient building have made Germany\'s housing crisis worse year by year.' },
    { statement:'"Soaring" means falling quickly.',                                                                correct:false, reveal:'❌ FALSE! "Soaring" means rising very fast and steeply — like a bird going UP. "Plummeting" is the opposite and means falling sharply.' },
    { statement:'The project plans to include multi-generational living — people of all ages together.',            correct:true,  reveal:'✅ TRUE! "Multi-generational" means different generations — young adults, families and older people — sharing communal spaces.' },
    { statement:'"Priced out" means you negotiated a lower price than the asking price.',                          correct:false, reveal:'❌ FALSE! "Priced out" means prices rose so HIGH that you can NO LONGER afford something. The opposite of a good deal.' },
    { statement:'A non-profit organisation distributes its profits to shareholders.',                               correct:false, reveal:'❌ FALSE! Non-profit means any surplus is reinvested into the mission — not paid to shareholders or owners. That is the whole point.' },
    { statement:'"Stand as" means to serve as an example or symbol of something.',                                 correct:true,  reveal:'✅ TRUE! "His decision stands as a powerful example of social responsibility." A very useful phrase for formal writing and analysis.' },
  ],
},

   'worldcup2026-intermediate': {
  id:    'worldcup2026-intermediate',
  title: 'World Cup 2026: Bigger, Bolder, Better?',
  level: 'Intermediate',
  track: 'intermediate',
  emoji: '⚽',
  badge: 'World Cup Expert',

  vocab: [
    { word:'expand',         definition:'To make something larger or wider in size, scope, or number',                   example:'FIFA voted to ___ the tournament from 32 to 48 teams.',                            distractors:['reduce','format','govern'] },
    { word:'format',         definition:'The way something is organised or arranged — its structure',                    example:'Under the new ___, there will be 104 matches at this World Cup.',                    distractors:['expand','knockout','decider'] },
    { word:'knockout phase', definition:'The part of a tournament where losing a match means elimination',               example:'The top teams move into a new 32-team ___ ___.',                                    distractors:['group stage','final round','league phase'] },
    { word:'compact',        definition:'Small and efficient — taking up less space than expected',                      example:'That is a huge change from the ___ 2022 tournament in Qatar.',                      distractors:['expanded','crowded','organised'] },
    { word:'host cities',      definition:'A city officially chosen to hold a major event',                               example:'The games will be played across 16 ___ ___ in three countries.',                    distractors:['final venue','stadium city','home ground'] },
    { word:'governing body', definition:'The official organisation responsible for controlling a sport or activity',     example:'Football\'s ___ ___ voted to expand the tournament.',                               distractors:['host country','advisory panel','home nation'] },
    { word:'realistically',  definition:'In a practical way that is actually possible, not just theoretical',           example:'A fan could ___ attend two or three matches in a single day in Qatar.',              distractors:['theoretically','officially','approximately'] },
    { word:'decider',        definition:'The final match or event that determines who wins overall',                     example:'By the time we get to the ___ at MetLife Stadium, the champions will have played eight matches.', distractors:['final stage','knockout','decider round'] },
  ],

  grammar: {
    topic: 'Passive Voice — present, past and future passive',
    rule:  'Present passive: is/are + past participle. Past passive: was/were + past participle. Future passive: will be + past participle. Use passive when what happened matters more than who did it — essential in news, sports journalism and official announcements.',
    exercises: [
      { sentence:'The tournament ___ from 32 to 48 teams in 2026.',         answer:'was expanded',    wrong:['expanded','are expanded','expands'],           explain:'Past passive: was + past participle. The tournament received the action.' },
      { sentence:'48 teams ___ into 12 groups of four.',                    answer:'will be split',   wrong:['split','are splitting','will split'],                explain:'Future passive: will be + past participle. The tournament hasn\'t happened yet.' },
      { sentence:'The final ___ at MetLife Stadium on July the 19th.',      answer:'will be played',  wrong:['plays','is played','will play'],                     explain:'Future passive for a scheduled event. The final receives the action of being played.' },
      { sentence:'Qatar 2022 ___ as a very compact, geographically small tournament.', answer:'is remembered', wrong:['remembered','was remembering','has remembered'], explain:'Present passive for a general ongoing truth or reputation.' },
    ],
  },

  grammar2: {
    topic: 'Future Perfect — will have + past participle',
    rule:  'Future perfect: will have + past participle. We use it for an action that will be COMPLETED before a specific future point. "By the time the final is played, the champions will have played eight matches." Very useful for sports commentary and results.',
    exercises: [
      { sentence:'By July 19th, the champions ___ eight matches.',                    answer:'will have played',   wrong:['will play','played','have played'],             explain:'Future perfect: will have + past participle. Completed before a future point.' },
      { sentence:'By the end of the group stage, each team ___ at least three games.',answer:'will have played',   wrong:['will play','plays','has played'],               explain:'Future perfect. Three games = completed before the end of the group stage.' },
      { sentence:'By the time you read this, FIFA ___ the host cities already.',      answer:'will have announced',wrong:['will announce','announced','has announced'],     explain:'Future perfect for something completed before a future reading moment.' },
      { sentence:'Argentina ___ seven matches by the time they won Qatar 2022.',             answer:'had played',         wrong:['will have played','played','have played'],      explain:'Past perfect (not future perfect) — this refers to a completed past event before another past event.' },
    ],
  },

  sentences: [
    { words:['voted','FIFA','the','expand','to','tournament'], answer:'FIFA voted to expand the tournament', hint:'🏛️ What decision did FIFA make?' },
    { words:['matches','104','will','there','be'], answer:'there will be 104 matches', hint:'📊 How many games in total?' },
    { words:['eight','will','played','champions','have','The','matches'], answer:'The champions will have played eight matches', hint:'🏆 How many matches does the winner need to play?' },
    { words:['three','in','hosted','is','The','countries','tournament'], answer:'The tournament is hosted in three countries', hint:'🌎 Where is the 2026 World Cup?' },
  ],

  word_builder: [
    { word:'knockout',   definition:'Losing means you are eliminated — you are out' },
    { word:'compact',    definition:'Small and neatly packed — very close together' },
    { word:'governing',  definition:'Controlling and managing officially' },
    { word:'decider',    definition:'The match that determines the final winner' },
    { word:'expand',     definition:'To make larger or wider' },
    { word:'format',     definition:'The structure or layout of something' },
  ],

  true_false: [
    { statement:'The World Cup 2026 will feature 48 teams — 16 more than in 2022.',              correct:true,  reveal:'✅ TRUE! FIFA expanded from 32 to 48 teams. That is exactly 16 extra countries.' },
    { statement:'There will be FEWER matches at World Cup 2026 than at Qatar 2022.',              correct:false, reveal:'❌ FALSE! There will be 104 matches — 40 MORE than Qatar 2022. More teams = more games.' },
    { statement:'The 2026 World Cup is co-hosted by three countries: USA, Mexico and Canada.',    correct:true,  reveal:'✅ TRUE! 16 host cities spread across three countries — a first for the World Cup.' },
    { statement:'In Qatar 2022, a fan could realistically watch three matches in one day.',        correct:true,  reveal:'✅ TRUE! Qatar is tiny — all stadiums were very close together. That unique situation is gone in 2026.' },
    { statement:'The 48 teams will be divided into 8 groups of six.',                            correct:false, reveal:'❌ FALSE! It is 12 groups of four. 48 ÷ 4 = 12. The top two from each group plus the eight best third-place teams advance.' },
    { statement:'The World Cup 2026 final will be held at MetLife Stadium.',                     correct:true,  reveal:'✅ TRUE! MetLife Stadium in New York / New Jersey — on July 19th.' },
    { statement:'Spain are the bookmakers\' favourites to win the 2026 World Cup.',              correct:true,  reveal:'✅ TRUE! Spain are listed at 5/1 — the shortest odds, making them the favourite ahead of France at 6/1.' },
    { statement:'The 2026 World Cup champions will play SEVEN matches — the same as in 2022.',   correct:false, reveal:'❌ FALSE! They will play EIGHT — one more than before, because of the new round of 32. Argentina won Qatar 2022 playing seven.' },
  ],
},

   'worldcup2026-beginner': {
 
  id:    'worldcup2026-beginner',
  title: 'World Cup 2026: The Biggest Ever!',
  level: 'Beginner',
  track: 'beginner',
  emoji: '⚽',
  badge: 'Football Fan',
 
  vocab: [
    { word:'team',      definition:'A group of players who play together',                            example:'England is a very good ___ with excellent players.',                    distractors:['match','stadium','trophy'] },
    { word:'match',     definition:'A game between two teams',                                        example:'Spain plays France in a very important ___ tonight.',                  distractors:['team','score','final'] },
    { word:'stadium',   definition:'A large sports ground with seats for people to watch',            example:'The fans go to the ___ to watch the game.',                            distractors:['team','platform','match'] },
    { word:'final',     definition:'The last and most important match in a competition',              example:'Spain and France play in the World Cup ___ on July 19th.',             distractors:['match','score','team'] },
    { word:'favourite', definition:'The team or person that people think will win',                   example:'Spain is the ___ to win the 2026 World Cup.',                          distractors:['score','host','team'] },
    { word:'score',     definition:'The number of goals each team has in a match',                   example:'The ___ is 2-1 to England at half time.',                              distractors:['match','final','trophy'] },
    { word:'host',      definition:'A country or city that organises a big event',                   example:'The USA, Mexico and Canada ___ the World Cup in 2026.',                distractors:['score','team','trophy'] },
    { word:'trophy',    definition:'A prize — usually a cup or medal — for the winner',              example:'The winning team lifts the World Cup ___.',                            distractors:['score','final','match'] },
  ],
 
  grammar: {
    topic: 'There is / There are',
    rule:  'Use THERE IS for one thing: "There IS one final." Use THERE ARE for more than one: "There ARE 48 teams." For sports teams, use ARE (they are a group of people): "Spain ARE the favourites."',
    exercises: [
      { sentence:'___ 48 teams in the World Cup.',             answer:'There are',   wrong:['There is','They are','It are'],         explain:'"48 teams" is plural — more than one — so we use THERE ARE.' },
      { sentence:'The final ___ at MetLife Stadium.',          answer:'is',          wrong:['are','have','is being'],                explain:'The final = one thing → IS. "The final IS at MetLife Stadium."' },
      { sentence:'Spain ___ the favourites to win.',           answer:'are',         wrong:['is','has','were'],                      explain:'Spain = a team = a group of people → ARE. "Spain ARE the favourites."' },
      { sentence:'___ only one trophy — the World Cup.',       answer:'There is',    wrong:['There are','They is','It have'],        explain:'One trophy = singular → THERE IS.' },
      { sentence:'The World Cup ___ in three countries.',      answer:'is',          wrong:['are','have','is being'],                explain:'The World Cup = one event → IS. Even though three countries are involved.' },
    ],
  },
 
  grammar2: {
    topic: 'Prepositions with dates and places: IN / ON / AT',
    rule:  'Use ON with dates and days: "The final IS ON July 19th." Use IN with countries and cities: "The tournament is IN the USA." Use AT with specific venues: "The final is AT MetLife Stadium."',
    exercises: [
      { sentence:'The final is ___ July 19th.',                answer:'on',          wrong:['in','at','by'],                        explain:'Specific date → ON. "The final is ON July 19th."' },
      { sentence:'The World Cup is ___ the USA, Mexico and Canada.', answer:'in',   wrong:['on','at','from'],                      explain:'Countries → IN. "The tournament is IN three countries."' },
      { sentence:'The final is ___ MetLife Stadium.',          answer:'at',          wrong:['in','on','from'],                      explain:'Specific venue → AT. "The final is AT MetLife Stadium."' },
      { sentence:'Argentina won ___ 2022.',                    answer:'in',          wrong:['on','at','by'],                        explain:'Year → IN. "Argentina won IN 2022."' },
    ],
  },
 
  sentences: [
    { words:['48','are','World','There','teams','Cup','the','in'],                      answer:'There are 48 teams in the World Cup',                  hint:'⚽ How many teams? Use "there are".' },
    { words:['in','countries','is','played','tournament','three','The'],                answer:'The tournament is played in three countries',          hint:'🌎 Where is the World Cup?' },
    { words:['final','is','The','July','on','19th'],                                   answer:'The final is on July 19th',                           hint:'📅 When is the final? Use "is on" + date.' },
    { words:['favourites','are','to','Spain','win','the'],                             answer:'Spain are the favourites to win',                     hint:'🏆 Who do people think will win?' },
  ],
 
  word_builder: [
    { word:'trophy',    definition:'A prize for the winner' },
    { word:'stadium',   definition:'A large sports ground with seats' },
    { word:'favourite', definition:'The team people think will win' },
    { word:'match',     definition:'A game between two teams' },
    { word:'final',     definition:'The last and most important match' },
  ],
 
  true_false: [
    { statement:'There are 48 teams in the 2026 World Cup.',                                    correct:true,  reveal:'✅ TRUE! In 2022, there were 32 teams. Now there are 48 — that is 16 more countries!' },
    { statement:'The World Cup 2026 is only in the USA.',                                      correct:false, reveal:'❌ FALSE! Three countries are hosts: the USA, Mexico AND Canada. 16 cities across three countries!' },
    { statement:'Spain are the favourites to win the 2026 World Cup.',                          correct:true,  reveal:'✅ TRUE! Spain are the number one favourites. Their odds are 5/1.' },
    { statement:'There are 200 matches in the 2026 World Cup.',                                correct:false, reveal:'❌ FALSE! There are 104 matches — not 200. In 2022, there were only 64 matches.' },
    { statement:'The World Cup final is on July 19th.',                                        correct:true,  reveal:'✅ TRUE! The final is on July 19th, 2026, at MetLife Stadium in New York.' },
    { statement:'Argentina won the World Cup in 2022.',                                        correct:true,  reveal:'✅ TRUE! Argentina beat France in the 2022 final in Qatar. Messi finally won his World Cup trophy!' },
    { statement:'Kylian Mbappé is the favourite to score the most goals.',                     correct:true,  reveal:'✅ TRUE! Mbappé is the favourite top scorer at 6/1. Better odds than Ronaldo at 22/1.' },
    { statement:'The World Cup trophy weighs 6 kilograms.',                                    correct:true,  reveal:'✅ TRUE! The World Cup trophy is solid gold and weighs 6 kilograms. Very heavy to lift!' },
  ],
 
},

   'worldcup2026-kids': {
  id:    'worldcup2026-kids',
  title: 'World Cup 2026: The Biggest Ever!',
  level: 'Kids',
  track: 'kids',
  emoji: '⚽',
  badge: 'Football Kid',

  vocab: [
    { word:'team',      definition:'A group of players who play together',                   example:'Brazil is a very good ___ with amazing players.',           distractors:['match','stadium','trophy'] },
    { word:'match',     definition:'A game between two teams',                               example:'Spain plays France in a big ___ tonight.',                  distractors:['team','score','final'] },
    { word:'stadium',   definition:'A big sports building with lots of seats for fans',      example:'The fans go to the ___ to watch the game.',                 distractors:['team','platform','match'] },
    { word:'final',     definition:'The last and most important match in a competition',     example:'The World Cup ___ is on July 19th in New York.',             distractors:['match','score','team'] },
    { word:'favourites', definition:'The team or person that people think will win',          example:'Spain are the ___ to win the 2026 World Cup.',             distractors:['score','host','team'] },
    { word:'host',      definition:'A country or city that organises a big event',           example:'The USA, Mexico and Canada ___ the World Cup in 2026.',     distractors:['score','team','trophy'] },
    { word:'trophy',    definition:'A golden prize — the cup the winner holds up!',         example:'The winning team lifts the World Cup ___.',                  distractors:['score','final','match'] },
    { word:'goal',      definition:'When the ball goes in the net — 1 point!',              example:'Messi scored a brilliant ___ in the final.',                 distractors:['match','team','fan'] },
  ],

  grammar: {
    topic: 'There is / There are',
    rule:  'Use THERE IS for one thing: "There IS one final." Use THERE ARE for more than one: "There ARE 48 teams." For teams and countries, use ARE: "Spain ARE the favourites."',
    exercises: [
      { sentence:'___ 48 teams in the World Cup.',          answer:'There are',  wrong:['There is','They are','It is'],    explain:'"48 teams" is more than one, so we use THERE ARE.' },
      { sentence:'The final ___ at MetLife Stadium.',       answer:'is',         wrong:['are','have','am'],                explain:'The final = one event, so we use IS.' },
      { sentence:'Spain ___ the favourites to win.',       answer:'are',        wrong:['is','has','was'],                 explain:'Spain = a team = a group of people, so we use ARE.' },
      { sentence:'___ only one golden trophy.',             answer:'There is',   wrong:['There are','They are','It are'],  explain:'One trophy = THERE IS.' },
    ],
  },

  grammar2: {
    topic: 'Prepositions: IN / ON / AT with dates and places',
    rule:  'ON + dates and days: "The final is ON July 19th." IN + countries and cities: "The tournament is IN the USA." AT + venues: "The final is AT MetLife Stadium."',
    exercises: [
      { sentence:'The final is ___ July 19th.',                    answer:'on',  wrong:['in','at','by'],    explain:'Date → ON. "The final is ON July 19th."' },
      { sentence:'The World Cup is ___ the USA, Mexico and Canada.',answer:'in',  wrong:['on','at','from'],  explain:'Countries → IN. "The tournament is IN three countries."' },
      { sentence:'The final is ___ MetLife Stadium.',              answer:'at',  wrong:['in','on','for'],   explain:'Specific venue → AT. "The final is AT MetLife Stadium."' },
      { sentence:'Argentina won ___ 2022.',                        answer:'in',  wrong:['on','at','by'],    explain:'Year → IN. "Argentina won IN 2022."' },
    ],
  },

  sentences: [
    { words:['are','48','There','in','teams','Cup','World','the'],    answer:'There are 48 teams in the World Cup',   hint:'⚽ Use "There are" — it\'s more than one!' },
    { words:['are','favourites','Spain','the','to','win'],           answer:'Spain are the favourites to win',      hint:'💃🏽 Spain ARE — they are a group!' },
    { words:['final','is','New','in','The','York'],                   answer:'The final is in New York',              hint:'🗽 The final IS in...' },
    { words:['won','Cup','2022','in','World','Argentina','the'],      answer:'Argentina won the World Cup in 2022',   hint:'🥇 Argentina WON...' },
  ],

  word_builder: [
    { word:'trophy',    definition:'The golden prize for the winner' },
    { word:'stadium',   definition:'A big sports building with seats' },
    { word:'favourite', definition:'The team people think will win' },
    { word:'match',     definition:'A game between two teams' },
    { word:'final',     definition:'The last, most important match' },
    { word:'goal',      definition:'When the ball goes in the net' },
  ],

  true_false: [
    { statement:'There are 48 teams in the 2026 World Cup.',                    correct:true,  reveal:'✅ TRUE! 48 teams! That is 16 more than 2022. More football! ⚽' },
    { statement:'The 2026 World Cup is only in the USA.',                       correct:false, reveal:'❌ FALSE! THREE countries: USA 🗽, Mexico 🌮🌶️ and Canada 🍁!' },
    { statement:'Argentina won the World Cup in 2022.',                         correct:true,  reveal:'✅ TRUE! Messi lifted the golden trophy! 🥇🏆' },
    { statement:'The World Cup final is in London.',                            correct:false, reveal:'❌ FALSE! The final is in NEW YORK 🗽 at MetLife Stadium!' },
    { statement:'Brazil has won the World Cup 5 times.',                        correct:true,  reveal:'✅ TRUE! Brazil 🌅🌴 are the most successful team EVER! ⚽⚽⚽⚽⚽' },
    { statement:'There are 200 matches in the 2026 World Cup.',                correct:false, reveal:'❌ FALSE! There are 104 matches — not 200!' },
    { statement:'Japan fans clean up the stadium after every match.',           correct:true,  reveal:'✅ TRUE! Japan fans 🥢🍜 are famous for cleaning up. Amazing!' },
    { statement:'The World Cup final is on July 19th.',                        correct:true,  reveal:'✅ TRUE! July 19th, 2026 — mark it in your calendar! 📅' },
  ],
},

'weekly-drop-issue-008': {
  id:    'weekly-drop-issue-008',
  title: "The Weekly Drop - Issue 008 - The £1.7bn Bid: Frasers vs Hugo Boss",
  level: 'All Levels',
  track: 'weekly-drop',
  emoji: '👔',
  badge: 'Deal Watcher',

  vocab: [
    { word:'takeover',             definition:'When one company buys enough shares to gain control of another company, usually offering a price above market value.', example:'Frasers launched a formal ___ bid for Hugo Boss.',                       distractors:['premium','regulators','shareholder'] },
    { word:'shareholder',          definition:'A person or company that owns shares (a percentage) in a business.',                                                  example:'Frasers is Hugo Boss\'s largest ___, with over 26%.',                    distractors:['takeover','regulators','brand equity'] },
    { word:'premium',              definition:'An amount paid above the normal or current market price.',                                                            example:'The offer included a 4.3% ___ over the closing price.',                 distractors:['shareholder','conflict of interest','regulators'] },
    { word:'bid',                  definition:'A formal offer to buy shares or a company at a specific price.',                                                       example:'Frasers\' ___ values Hugo Boss at around €1.98bn.',                      distractors:['premium','supervisory board','brand equity'] },
    { word:'regulators',           definition:'Government bodies that supervise and approve business activity, including mergers and acquisitions.',                 example:'The deal must be cleared by ___ before it can close.',                  distractors:['shareholder','takeover','conflict of interest'] },
    { word:'supervisory board',    definition:'In German company law, the board that monitors and oversees management — separate from the management board.',        example:'Michael Murray sits on Hugo Boss\'s ___.',                                distractors:['regulators','brand equity','bid'] },
    { word:'conflict of interest', definition:'A situation where a person\'s personal or professional interests could unfairly influence their decisions.',          example:'Murray\'s dual role created a ___, so he was excluded from the talks.', distractors:['premium','supervisory board','takeover'] },
    { word:'brand equity',         definition:'The commercial value of a brand based on consumer perception, recognition and trust — not just its financial assets.', example:'Hugo Boss has strong ___ built up over decades.',                        distractors:['bid','shareholder','regulators'] },
  ],

  true_false: [
    { statement:'Frasers Group owns Sports Direct.',                                                                  correct:true,  reveal:'True! Frasers Group is Mike Ashley\'s retail empire, which owns Sports Direct, Game, and is now bidding for Hugo Boss.' },
    { statement:'Frasers is offering €38 per share for the Hugo Boss shares it does not yet own.',                     correct:true,  reveal:'True! Frasers already owns just over 26% and is offering €38/share for the remaining ~74%.' },
    { statement:'Hugo Boss immediately accepted the takeover offer from Frasers.',                                     correct:false, reveal:'False — Hugo Boss said it was only "reviewing the proposal." Shares jumped to nearly €40, suggesting investors expected a higher bid.' },
    { statement:'Frasers\' CEO Michael Murray took part in the board discussion about the takeover bid.',              correct:false, reveal:'False! Because Murray sits on Hugo Boss\'s supervisory board, he had a conflict of interest and was excluded from the discussion.' },
    { statement:'Hugo Boss share prices fell after Frasers announced its bid.',                                        correct:false, reveal:'False — they rose almost 10% to €39.90, signalling investors expected a higher offer or a bidding war.' },
  ],

  fix_mistakes: [
    { sentence:'Frasers Group, which already owns a <u>MAJORITY</u> stake of 26% in Hugo Boss, launched a full takeover bid to acquire the rest.', hint:'Is 26% more than half, or less than half?', opts:['majority → CONTROLLING','majority → MINORITY','majority → MINIMUM'], correct:1, fb:'MINORITY — owning 26% is less than half, so it\'s a minority stake, not a majority.' },
    { sentence:'The offer represented a <u>DISCOUNT</u> of 4.3% to Hugo Boss\'s closing price on Wednesday.', hint:'Frasers wanted shareholders to accept — so they offered MORE than the market price.', opts:['discount → REBATE','discount → PRIZE','discount → PREMIUM'], correct:2, fb:'PREMIUM — Frasers offered MORE than the market price to persuade shareholders to sell.' },
    { sentence:'Frasers said the deal was subject to approval from <u>COMPETITORS</u> before it could close.', hint:'Who actually approves big takeover deals — rival companies, or government bodies?', opts:['competitors → REGULATORS','competitors → SHAREHOLDERS','competitors → SHOPPERS'], correct:0, fb:'REGULATORS — government bodies, not rival companies, approve major takeover deals.' },
    { sentence:'The company said it wanted to increase its investment in Hugo Boss to create value for its <u>EMPLOYEES</u>.', hint:'Who actually owns shares in a company — workers, or the people who hold stock?', opts:['employees → UNEMPLOYED','employees → REGULATORS','employees → SHAREHOLDERS'], correct:2, fb:'SHAREHOLDERS — "creating value for shareholders" is the standard phrase; employees are workers, not owners.' },
  ],

  gap_fill: [
    { before:'Frasers already held just over 26% of Hugo Boss ahead of the bid, making it the company\'s ', blank:'largest',              after:' shareholder.',                                              options:['main','largest','majority','primary'] },
    { before:'Hugo Boss shares were trading almost 10% ',                                                  blank:'up',                   after:' on Thursday morning following the announcement.',          options:['high','up','risen','above'] },
    { before:'Frasers said it remained ',                                                                  blank:'supportive',           after:' of the current Hugo Boss management team and their strategy.', options:['positive','confident','supportive','in favour of'] },
    { before:'The rise in Hugo Boss\'s share price suggested investors expected a higher offer to ',       blank:'come',                  after:' from either Frasers or a rival bidder.',                    options:['come','appear','emerge','arrive'] },
    { before:'Because Murray sat on Hugo Boss\'s supervisory board, he faced a ',                          blank:'conflict of interest', after:' and was excluded from the bid discussions.',                 options:['problem of loyalty','conflict of interest','personal issue','legal barrier'] },
    { before:'Frasers suggested it was not looking to ',                                                   blank:'rock the boat',        after:' — and would keep the existing management in place.',        options:['move the ship','keep afloat','kick the bucket','rock the boat'] },
  ],

  idioms_wild: [
    { phrase:'rock the boat',       meaning:'To cause trouble or disturb a stable situation, often by making controversial changes.' },
    { phrase:'in someone\'s sights', meaning:'When something or someone is being clearly targeted or aimed for.' },
    { phrase:'rife',                meaning:'Widespread and very common, often used for rumours or something negative.' },
  ],
},


'china-ai-classrooms-advanced': {
  id:    'china-ai-classrooms-advanced',
  title: 'AI in the Classroom: Smart Schools or Surveillance?',
  level: 'Advanced',
  track: 'advanced',
  emoji: '🧠',
  badge: 'AI Classroom Analyst',

  vocab: [
    { word:'surveillance',   definition:'The close watching of someone\u2019s behaviour, often without them having much say in it', example:'A network of cameras with facial recognition helps police monitor citizens through ___.', distractors:['consent','algorithm','glimpse'] },
    { word:'susceptible to', definition:'Easily affected or influenced by something, often in a negative way', example:'EEG is very ___ artifacts, so if you are fidgety, the signal is affected.', distractors:['alarmed by','consented to','glimpsed by'] },
    { word:'alarmed',        definition:'Made to feel worried or frightened that something might be wrong', example:'These gadgets have ___ Chinese netizens, who are raising privacy concerns online.', distractors:['anatomized','consented','surveilled'] },
    { word:'consent',        definition:'Permission for something to happen, given freely and willingly', example:'Schools say it wasn\u2019t hard getting parental ___ to enrol kids in the programme.', distractors:['surveillance','algorithm','artifact'] },
    { word:'algorithms',      definition:'A set of rules a computer follows to process data or solve a problem', example:'The programme is supposed to boost grades while also feeding powerful ___.', distractors:['consent','glimpse','surveillance'] },
    { word:'artifact',       definition:'An unwanted error or distortion in a signal or measurement, not a true reading', example:'EEG is susceptible to ___ — if the electrodes don\u2019t have good contact, it affects the signal.', distractors:['algorithm','consent','glimpse'] },
    { word:'anatomize',      definition:'To examine something in extremely fine, separated-out detail, piece by piece', example:'If you\u2019re trying to assess an individual student in a classroom, you really can\u2019t ___ it.', distractors:['surveil','consent to','alarm'] },
    { word:'glimpse',        definition:'A brief or partial view of something, suggesting more than it fully reveals', example:'Some schools offer a ___ of what the future of high-tech education might look like.', distractors:['artifact','algorithm','consent'] },
  ],

 
  grammar: {
    topic: 'Modal Verbs of Speculation — might / could / may',
    rule:  'Use might, could, or may when something is possible but not certain. Use must when almost certain.',
    exercises: [
      { sentence:'EEG data ___ be distorted if a student is fidgety.', answer:'might', wrong:['must','will',"can't"], explain:'"Might" = possible but not certain — fits limited evidence.' },
      { sentence:'The FDA-style panel ___ recommend stricter rules — but that\u2019s not guaranteed.', answer:'could', wrong:['will','must','should'], explain:'"Could" = a theoretical possibility, not a certainty.' },
      { sentence:'This device ___ contain sensors that aren\u2019t clearly explained to parents.', answer:'may', wrong:['must','will','can'], explain:'"May" = formal/neutral possibility, common in journalism.' },
      { sentence:'If the system is untested, there ___ be long-term effects we don\u2019t know about.', answer:'could', wrong:['must','would','should'], explain:'"Could be" = acknowledging a genuine unknown.' },
    ],
  },

  sentences: [
    { words:['three','has','headband','electrodes','The'], answer:'The headband has three electrodes', hint:'🧠 How many sensors does the device use?' },
    { words:['parents','sent','is','to','data','The'], answer:'The data is sent to parents', hint:'📲 Who receives the concentration reports?' },
    { words:['susceptible','EEG','artifacts','to','is'], answer:'EEG is susceptible to artifacts', hint:'🔬 What does the neuroscientist warn about?' },
    { words:['200','could','million','affected','students','be'], answer:'200 million students could be affected', hint:'🌏 What is the scale of this story?' },
  ],

  word_builder: [
    { word:'surveillance', definition:'Close watching of behaviour, often without consent' },
    { word:'consent',      definition:'Permission given freely for something to happen' },
    { word:'algorithm',    definition:'A set of computer rules for processing data' },
    { word:'alarmed',      definition:'Made to feel worried that something is wrong' },
    { word:'glimpse',      definition:'A brief, partial view of something bigger' },
  ],

  true_false: [
    { statement:'The headbands measure concentration using sensors on the wrists.', correct:false, reveal:'❌ FALSE! Three electrodes — two behind the ears and one on the forehead.' },
    { statement:'The data is sent only to the teacher, never to parents.', correct:false, reveal:'❌ FALSE! It goes to the teacher AND to parents, including a parents\u2019 chat group.' },
    { statement:'A neuroscientist says EEG is a new technology with still fairly little research behind it.', correct:true, reveal:'✅ TRUE! Theodore Zanto (UCSF) says this explicitly.' },
    { statement:'Fidgeting or poor electrode contact can distort the EEG signal.', correct:true, reveal:'✅ TRUE! That distortion is called an "artifact".' },
    { statement:'Every student interviewed said they loved the headbands.', correct:false, reveal:'❌ FALSE! One student said his parents punish him for low scores.' },
    { statement:'The expert says it is easy to isolate one student\u2019s data in a busy classroom.', correct:false, reveal:'❌ FALSE! He says you really can\u2019t "anatomize" it cleanly.' },
    { statement:'Roughly 200 million students could potentially be affected by this push.', correct:true, reveal:'✅ TRUE! That\u2019s the scale mentioned in the video.' },
  ],
},

   'e-invoice-era-tax': {

    // ── IDENTITY ─────────────────────────────────────────────
    id:    'e-invoice-era-tax',
    title: 'The E-Invoice Era',
    level: 'Tax English',
    track: 'tax',
    emoji: '🧾',
    badge: 'Compliance Pro',

    // ── VOCAB ────────────────────────────────────────────────
    vocab: [
      { word:'e-invoice',           definition:'A structured electronic invoice — not a PDF or scan, but a machine-readable file that systems can process automatically', example:'A normal PDF does not count as an ___ — it must be a structured format like XML.', distractors:['structured format','transition period','VAT compliance'] },
      { word:'XRechnung',           definition:'The German standard for electronic invoices in B2B and B2G transactions — a structured XML format', example:'___ is pure XML — there is no PDF layer, so a human cannot read it without special software.', distractors:['ZUGFeRD','EN 16931','sending obligation'] },
      { word:'ZUGFeRD',             definition:'A hybrid German e-invoice format — it embeds machine-readable XML data inside a normal PDF', example:'___ lets a human read the PDF while a computer reads the embedded XML.', distractors:['XRechnung','receiving obligation','Wachstumschancengesetz'] },
      { word:'structured format',   definition:'A file format that computers can read and process automatically — like XML, unlike a scanned image or PDF', example:'A PDF is not a ___ — even a beautiful one is just an image to a machine.', distractors:['transition period','EN 16931','VAT compliance'] },
      { word:'EN 16931',            definition:'The European standard that defines the rules for electronic invoices — all valid e-invoices in Germany must comply with this', example:'Both XRechnung and ZUGFeRD comply with ___.', distractors:['Wachstumschancengesetz','sending obligation','receiving obligation'] },
      { word:'receiving obligation',definition:'The legal requirement to be able to receive e-invoices — applies to all German B2B companies from January 2025', example:'The ___ began on 1 January 2025 — even for small companies.', distractors:['sending obligation','transition period','VAT compliance'] },
      { word:'sending obligation',  definition:'The legal requirement to send e-invoices — phases in from 2027 for large companies and 2028 for smaller ones', example:'Large companies must meet the ___ from 2027.', distractors:['receiving obligation','EN 16931','structured format'] },
      { word:'transition period',   definition:'The window of time while old and new systems run in parallel — paper or PDF invoices may still be accepted under certain conditions', example:'During the ___, paper invoices may still be accepted if the recipient agrees.', distractors:['receiving obligation','XRechnung','VAT compliance'] },
      { word:'Wachstumschancengesetz', definition:'The German Growth Opportunities Act (2024) — the law that introduced the mandatory B2B e-invoicing framework in Germany', example:'The ___ amended the German VAT Act to introduce the e-invoicing mandate.', distractors:['EN 16931','ZUGFeRD','transition period'] },
      { word:'VAT compliance',      definition:'Making sure invoices follow the rules for VAT — including the right format, the right data fields, and the right deadlines', example:'Getting the e-invoice format wrong is also a ___ failure.', distractors:['structured format','sending obligation','e-invoice'] },
    ],

    // ── GRAMMAR 1: Modal verbs of obligation ───────────────────
    grammar: {
      topic: 'Modal verbs of obligation — must / have to / don\'t have to',
      rule:  'MUST / HAVE TO express a legal or strong obligation. MUST often signals a rule imposed by the speaker or a strict legal requirement; HAVE TO is more neutral and very common for external rules like laws. DON\'T HAVE TO means there is no obligation — it is optional, not forbidden.',
      exercises: [
        {
          sentence: 'All German B2B companies ___ be able to receive e-invoices from 2025.',
          answer:   'have to',
          wrong:    ['can', 'might', 'should'],
          explain:  'A legal requirement imposed by law → HAVE TO (or MUST). "Can" suggests ability, not obligation.',
        },
        {
          sentence: 'Small companies ___ send e-invoices until 2028 — they only need to receive them for now.',
          answer:   'don\'t have to',
          wrong:    ['mustn\'t', 'can\'t', 'shouldn\'t'],
          explain:  '"Don\'t have to" = no obligation yet. "Mustn\'t" would mean it is forbidden — which is wrong here.',
        },
        {
          sentence: 'A valid e-invoice ___ follow the EN 16931 standard — there is no way around this.',
          answer:   'must',
          wrong:    ['could', 'may', 'might'],
          explain:  '"Must" for a strict legal requirement with no exceptions — stronger than "should".',
        },
        {
          sentence: 'During the transition period, a supplier ___ send paper invoices if the customer agrees.',
          answer:   'can still',
          wrong:    ['must still', 'has to still', 'mustn\'t'],
          explain:  '"Can" expresses permission/possibility, not obligation — paper is allowed under conditions, not required.',
        },
      ],
    },

    // ── GRAMMAR 2: First Conditional ──────────────────────────
    grammar2: {
      topic: 'First Conditional — predicting compliance outcomes',
      rule:  'First conditional: If + present simple → will + infinitive. Used to predict what will happen if a real, likely condition is met. Very common in compliance advice: "If a company sends a PDF, it will not meet the requirement."',
      exercises: [
        {
          sentence: 'If a company ___ only PDFs, it ___ the e-invoicing requirement.',
          answer:   'sends / will not meet',
          wrong:    ['sends / would not meet', 'will send / will not meet', 'sent / will not meet'],
          explain:  'First conditional: if + present simple (sends), will + infinitive (will not meet). A real likely outcome.',
        },
        {
          sentence: 'If a business ___ over €800,000 turnover, it ___ to send e-invoices from 2027.',
          answer:   'has / will need',
          wrong:    ['had / will need', 'has / would need', 'will have / will need'],
          explain:  'First conditional: if + present simple (has), will + infinitive (will need). Describes a real rule with a clear trigger.',
        },
        {
          sentence: 'If the software already ___ ZUGFeRD, the client ___ to switch it on.',
          answer:   'supports / will just need',
          wrong:    ['supported / will just need', 'will support / will just need', 'supports / would just need'],
          explain:  'First conditional for a likely, practical outcome — the client simply needs to enable an existing feature.',
        },
        {
          sentence: 'If a freelancer ___ to receive an e-invoice, their accounting system ___ it correctly.',
          answer:   'needs / will have to process',
          wrong:    ['needed / will have to process', 'needs / would have to process', 'will need / will have to process'],
          explain:  'First conditional describing the practical consequence of the receiving obligation.',
        },
      ],
    },

    // ── SENTENCE BUILDER ──────────────────────────────────────
    sentences: [
      {
        words:  ['receive', 'must', 'companies', 'be', 'to', 'able', 'e-invoices', 'All'],
        answer: 'All companies must be able to receive e-invoices',
        hint:   '📬 What does the receiving obligation require?',
      },
      {
        words:  ['not', 'A', 'a', 'PDF', 'structured', 'is', 'format'],
        answer: 'A PDF is not a structured format',
        hint:   '🧾 Why doesn\'t a nice PDF count as an e-invoice?',
      },
      {
        words:  ['embeds', 'XML', 'a', 'PDF', 'inside', 'ZUGFeRD'],
        answer: 'ZUGFeRD embeds XML inside a PDF',
        hint:   '💻 What makes ZUGFeRD a hybrid format?',
      },
      {
        words:  ['from', 'send', 'must', 'companies', 'e-invoices', 'Large', '2027'],
        answer: 'Large companies must send e-invoices from 2027',
        hint:   '📅 What is the sending deadline for big companies?',
      },
    ],

    // ── WORD BUILDER ────────────────────────────────────────
    word_builder: [
      { word:'structured',  definition:'A format computers can read automatically' },
      { word:'receiving',   definition:'Being able to accept and process e-invoices' },
      { word:'transition',  definition:'A window where old and new rules overlap' },
      { word:'compliance',  definition:'Following the rules correctly' },
      { word:'mandate',     definition:'An official legal requirement' },
      { word:'structured',  definition:'A format computers can read automatically' },
    ],

    // ── TRUE / FALSE ─────────────────────────────────────────
    true_false: [
      { statement:'All German B2B companies, including small ones, must be able to receive e-invoices from 1 January 2025.', correct:true,  reveal:'✅ TRUE! The receiving obligation applies regardless of company size — small businesses are not exempt.' },
      { statement:'A well-formatted PDF with all the right VAT data counts as a valid e-invoice.',                            correct:false, reveal:'❌ FALSE! A PDF is not a structured format — even a perfect one cannot be processed automatically by a machine.' },
      { statement:'ZUGFeRD is pure XML with no PDF layer at all.',                                                            correct:false, reveal:'❌ FALSE! That describes XRechnung. ZUGFeRD is the hybrid format — a readable PDF with XML embedded inside it.' },
      { statement:'Companies with turnover above €800,000 must start sending e-invoices from 2027.',                         correct:true,  reveal:'✅ TRUE! Smaller companies get an extra year — until 2028 — but larger ones must comply from 2027.' },
      { statement:'The Wachstumschancengesetz is the law behind Germany\'s e-invoicing mandate.',                             correct:true,  reveal:'✅ TRUE! This 2024 law amended the German VAT Act to introduce the new e-invoicing rules.' },
    ],

  },

   'weekly-drop-issue-009': {
  id:    'weekly-drop-issue-009',
  title: "The Weekly Drop - Issue 009 - The Mega-Merger: SpaceX, Tesla and Elon Musk's Empire",
  level: 'All Levels',
  track: 'weekly-drop',
  emoji: '🚀',
  badge: 'Mega-Deal Maker',

  vocab: [
  { word:'merger',             definition:'When two companies combine to form one single company.',                        example:'Investors are speculating about a possible ___ between SpaceX and Tesla.',       distractors:['lawsuit','bailout','dividend'] },
  { word:'speculation',        definition:'Discussion or guessing about something that has not been confirmed.',           example:"There is a lot of ___ in the markets about Musk's next move.",                   distractors:['confirmation','regulation','taxation'] },
  { word:'conglomerate',       definition:'A large company made up of several different businesses, often in unrelated industries.', example:'Merging SpaceX and Tesla would create a powerful ___.',                          distractors:['subsidiary','monopoly','franchise'] },
  { word:'synergies',          definition:'The extra benefits created when two things work together.',                     example:"Analysts say there are real ___ between SpaceX's rockets and Tesla's batteries.", distractors:['penalties','liabilities','disputes'] },
  { word:'stake',              definition:'A share or percentage of ownership in a company.',                              example:'Tesla already holds a ___ in SpaceX.',                                            distractors:['lease','patent','license'] },
  { word:'valuation',          definition:'The estimated total worth of a company.',                                       example:"SpaceX's ___ passed $1 trillion after its IPO.",                                  distractors:['turnover','overhead','payroll'] },
  { word:'cash flow positive', definition:'When a company brings in more cash than it spends.',                            example:'Unlike SpaceX, Tesla has been ___ for years.',                                    distractors:['debt-free','tax-exempt','asset-backed'] },
  { word:'diluted',            definition:"When a shareholder's percentage of ownership decreases because a company issues new shares.", example:'Tesla investors worry their shares could be ___ if the merger goes ahead.',       distractors:['frozen','audited','insured'] },
],

  true_false: [
    { statement:'SpaceX recently became a publicly traded company through an IPO.',                                  correct:true,  reveal:'True! SpaceX went public with an IPO that raised over $85 billion — now valued at more than $1 trillion.' },
    { statement:'SpaceX is now worth less money than Tesla.',                                                        correct:false, reveal:'False! SpaceX is worth over $1 trillion — over a trillion dollars more than Tesla.' },
    { statement:"Tesla's stock price has gone up significantly this year.",                                          correct:false, reveal:'False — Tesla stock is down around 10% this year, partly because self-driving and robotics ambitions have stalled.' },
    { statement:'SpaceX President Gwynne Shotwell completely ruled out a merger with Tesla.',                        correct:false, reveal:'False! She said a merger "could actually make Elon\'s life a little easier," without ruling it out.' },
    { statement:'SpaceX and Tesla currently have no business relationship at all.',                                  correct:false, reveal:'False! SpaceX is one of Tesla\'s largest customers — buying Megapack batteries and Cybertrucks, and co-building a $55bn chip factory.' },
  ],

  fix_mistakes: [
    { sentence:'"SpaceX posted a <u>profit</u> of $4.9 billion last year, mainly due to the enormous costs of its AI expansion."', hint:'If costs were enormous, the company almost certainly lost money. What\'s the opposite of "profit"?', opts:['profit → REVENUE','profit → BUDGET','profit → LOSS'], correct:2, fb:'LOSS — SpaceX posted a $4.9bn loss, driven by heavy AI investment.' },
    { sentence:'"Tesla, on the other hand, has been <u>cash flow negative</u> for years and sits on a $45 billion cash reserve."', hint:'A $45bn reserve built up over years means more money coming in than going out.', opts:['cash flow negative → DEBT FREE','cash flow negative → CASH FLOW POSITIVE','cash flow negative → OVERVALUED'], correct:1, fb:'CASH FLOW POSITIVE — bringing in more cash than you spend.' },
    { sentence:'"A merger would allow Musk to <u>reduce</u> his control of more of the AI ecosystem, according to analyst Dan Ives."', hint:'Why would a CEO want LESS control over a valuable, fast-growing area?', opts:['reduce → INCREASE','reduce → SELL OFF','reduce → IGNORE'], correct:0, fb:'INCREASE — Ives argued the merger would let Musk consolidate and expand his grip on AI.' },
    { sentence:'"Tesla\'s move from Texas to Delaware has made it significantly <u>easier</u> for shareholders to pursue lawsuits."', hint:'Check the direction of the move, and whether legal challenges got easier or harder.', opts:['easier → SIMPLER','easier → MOST CHALLENGING','easier → MORE CHALLENGING'], correct:2, fb:'Moving FROM Delaware TO Texas made it MORE CHALLENGING for shareholders to sue.' },
  ],

  word_match: [
    { term:'IPO',                 def:"A company's first sale of shares to the public" },
    { term:'shareholder lawsuit', def:'Legal action brought by investors against a company' },
    { term:'governance',          def:'The system of rules and oversight that controls a company' },
    { term:'lock-up period',      def:'A set time after an IPO when insiders cannot sell shares' },
    { term:'robotaxi',            def:'A self-driving vehicle that operates as a taxi service' },
    { term:'compensation package',def:'The total pay and benefits awarded to an executive' },
  ],

  beat_clock: [
    { level:'h1', label:'🟢 Beginner',    q:'SpaceX recently had its IPO on a:', opts:['Friday','Monday','Weekend'], correct:0 },
    { level:'h1', label:'🟢 Beginner',    q:'"Speculation" means:', opts:['Confirmed fact','Guessing or discussion','A type of contract'], correct:1 },
    { level:'h1', label:'🟢 Beginner',    q:'SpaceX President is named:', opts:['Gwynne Shotwell','Dan Ives','Ross Gerber'], correct:0 },
    { level:'h2', label:'🟡 A2',          q:'A "stake" in a company means:', opts:['A type of meeting','A legal penalty','A share of ownership'], correct:2 },
    { level:'h2', label:'🟡 A2',          q:"Tesla's cash reserve is approximately:", opts:['$4.9 billion','$506 million','$45 billion'], correct:2 },
    { level:'h2', label:'🟡 A2',          q:'"Synergies" between two companies means:', opts:['Combined benefits working together','Legal disputes','Separate, unrelated operations'], correct:0 },
    { level:'h3', label:'🔴 Upper Int',   q:'A "conglomerate" is best described as:', opts:['One company in a single industry','A government regulator','A large firm spanning several different businesses'], correct:2 },
    { level:'h3', label:'🔴 Upper Int',   q:'If a shareholder\'s stake is "diluted," their ownership percentage:', opts:['Increases','Stays exactly the same','Decreases'], correct:2 },
    { level:'h4', label:'🏆 Advanced',    q:'"Cash flow positive" means a company:', opts:['Has filed for bankruptcy','Brings in more cash than it spends','Has no employees'], correct:1 },
    { level:'h4', label:'🏆 Advanced',    q:'In the article, Ross Gerber calls Tesla:', opts:['"The crown jewel"','"The second child we don\'t want to talk about"','"A safe long-term bet"'], correct:1 },
  ],
},

   'gut-genug-beginner': {
  id:    'gut-genug-beginner',
  title: 'Du bist gut genug — You Are Good Enough!',
  level: 'Beginner',
  track: 'beginner',
  emoji: '🎵',
  badge: 'Gut Genug Star',

  vocab: [
    { word:'popular',   definition:'Liked by many people',                                          example:'The song is very ___ — millions of people listen to it.',          distractors:['famous','common','expensive'] },
    { word:'share',     definition:'To send something to other people online',                       example:'People ___ the video on TikTok and Instagram every day.',           distractors:['watch','upload','find'] },
    { word:'melody',    definition:'The main tune of a song — the part you sing',                    example:'The ___ is simple and beautiful — easy to sing along to.',          distractors:['lyrics','chorus','bridge'] },
    { word:'mishear',   definition:'To hear words incorrectly and understand the wrong thing',       example:'Many people ___ the words and think it says "Doobie Scoot Canoe."', distractors:['misread','misuse','mistranslate'] },
    { word:'comment',   definition:'A message you write online about something',                     example:'Heidi Klum wrote a ___ about the song on Instagram.',               distractors:['post','story','review'] },
    { word:'pressure',  definition:'The feeling that you must be perfect or do something difficult', example:'Shirin David sings about the ___ to look perfect all the time.',   distractors:['stress','anger','sadness'] },
    { word:'algorithm', definition:'The rules an app uses to decide what to show you',               example:'The ___ shows the song to more people when they like it.',          distractors:['database','programme','playlist'] },
    { word:'message',   definition:'The main idea or meaning of a song, film or book',              example:'The ___ of the song is: you are good enough.',                     distractors:['title','theme','story'] },
  ],

  grammar: {
    topic: 'Present simple — facts and routines',
    rule:  'Use present simple for facts that are always true and things that happen regularly. He/she/it + verb + -s. "The song IS popular." "She SINGS about pressure." "The algorithm SHOWS it to more people."',
    exercises: [
      { sentence:'"Gut genug" ___ "good enough" in English.',          answer:'means',  wrong:['mean','is meaning','meant'],   explain:'"Mean" is a state verb — it does not use -ing. Singular subject "Gut genug" = it → means.' },
      { sentence:'Millions of people ___ the song on social media.',   answer:'share',  wrong:['shares','is sharing','shared'], explain:'"Millions of people" = they → base form, no -s. Regular present simple for habits.' },
      { sentence:'The algorithm ___ the song to more and more people.',answer:'shows',  wrong:['show','is showing','showed'],   explain:'"The algorithm" = it → add -s. Present simple for how apps always work.' },
      { sentence:'Shirin David ___ about the pressure to be perfect.', answer:'sings',  wrong:['sing','is singing','sang'],    explain:'"Shirin David" = she → add -s. Present simple for facts about the song.' },
    ],
  },

  grammar2: {
    topic: 'Past simple — regular and irregular verbs',
    rule:  'Past simple for finished actions in the past. Regular: add -ED. Irregular: must learn. make → made, become → became, write → wrote.',
    exercises: [
      { sentence:'Three artists ___ the song together.',              answer:'made',   wrong:['make','maked','have made'],     explain:'Irregular: make → MADE. The song was finished in the past.' },
      { sentence:'Heidi Klum ___ a comment online about the song.',   answer:'wrote',  wrong:['write','writed','has written'], explain:'Irregular: write → WROTE. She wrote it once in the past.' },
      { sentence:'The song ___ very popular all over the world.',     answer:'became', wrong:['become','becomed','has become'],explain:'Irregular: become → BECAME. A change that happened in the past.' },
      { sentence:'Many English speakers ___ the German words.',       answer:'misheard',wrong:['mishear','misheared','have misheard'], explain:'"Mishear" is irregular (like "hear"): hear → heard → misheard.' },
    ],
  },

  sentences: [
    { words:['say','The','words','enough','you','are','good','song'], answer:'The song words say you are good enough',          hint:'🎵 What is the message of the song?' },
    { words:['speak','love','even','who','German','don\'t','people','it'], answer:'people love it even who don\'t speak German', hint:'🌍 Who enjoys the song around the world?' },
    { words:['Doobie','Canoe','Scoot','think','people','it','says','Many'], answer:'Many people think it says Doobie Scoot Canoe', hint:'😂 What do English speakers mishear?' },
    { words:['like','algorithm','shows','people','more','When','it','to','they','the'], answer:'When they like it the algorithm shows it to more people', hint:'📱 How does the song reach new people?' },
  ],

  word_builder: [
    { word:'popular',   definition:'Liked by many people' },
    { word:'melody',    definition:'The main tune of a song' },
    { word:'pressure',  definition:'The feeling that you must be perfect' },
    { word:'algorithm', definition:'The rules an app uses to show you things' },
    { word:'mishear',   definition:'To hear something incorrectly' },
    { word:'comment',   definition:'A message written online' },
  ],

  true_false: [
    { statement:'"Gut genug" was made by one solo artist.',                                   correct:false, reveal:'❌ FALSE! Three artists made it together: KitschKrieg, Blumengarten and Shirin David. A collaboration!' },
    { statement:'"Gut genug" means "good enough" in English.',                                correct:true,  reveal:'✅ TRUE! "Gut" = good. "Genug" = enough. Four simple words with a powerful message.' },
    { statement:'Many English speakers correctly understand all the German words.',            correct:false, reveal:'❌ FALSE! Many mishear "Du bist gut genug" and think it says "Doobie Scoot Canoe" — which is very funny!' },
    { statement:'Heidi Klum is one of the three artists who made the song.',                  correct:false, reveal:'❌ FALSE! She is a German TV star. She only wrote a comment about the song online.' },
    { statement:'The algorithm helps the song reach more people when they like and share it.',correct:true,  reveal:'✅ TRUE! The more people interact with it, the more TikTok and Instagram show it to new people.' },
    { statement:'Shirin David sings about the pressure to look perfect.',                     correct:true,  reveal:'✅ TRUE! Her part of the song is about the difficult feeling that you must always be perfect.' },
    { statement:'The message of the song is "you are not good enough."',                     correct:false, reveal:'❌ FALSE! The message is the OPPOSITE — "Du bist gut genug" means "You ARE good enough." A positive message!' },
    { statement:'The song is only popular in Germany because it is in German.',              correct:false, reveal:'❌ FALSE! It is popular all over the world — even people who do not speak German love it!' },
  ],
},

   'gut-genug-intermediate': {
  id:    'gut-genug-intermediate',
  title: 'Du bist gut genug — You Are Good Enough! (Intermediate)',
  level: 'Intermediate',
  track: 'intermediate',
  emoji: '🎵',
  badge: 'Viral English Expert',

  vocab: [
    { word:'go viral',    definition:'To spread very quickly across the internet, reaching millions of people',              example:'The song didn\'t need radio to ___ ___ — TikTok did it in days.',           distractors:['get famous','go global','trend up'] },
    { word:'transcends',   definition:'To go beyond the usual limits of something',                                           example:'The melody ___ language — people feel it without understanding the words.', distractors:['translate','replace','include'] },
    { word:'traction',    definition:'The process of gaining popularity or making progress',                                 example:'The song has been gaining ___ globally, even outside German-speaking countries.', distractors:['attention','streams','fans'] },
    { word:'resonates',    definition:'To have a strong, meaningful personal impact on someone',                              example:'The message of self-acceptance really ___ with listeners worldwide.',          distractors:['relate','respond','react'] },
    { word:'mishear',     definition:'To hear words incorrectly, understanding the wrong thing',                             example:'Many English speakers ___ "Du bist gut genug" as "Doobie Scoot Canoe."',    distractors:['misread','misquote','misuse'] },
    { word:'algorithm',   definition:'The rules a platform uses to decide what content to show users',                      example:'The ___ tracks how users respond and pushes popular content further.',        distractors:['database','playlist','feed'] },
    { word:'reassurance', definition:'Something that removes doubt or worry and makes someone feel better',                  example:'The chorus offers ___ — a reminder that you don\'t need to be perfect.',    distractors:['validation','confidence','comfort'] },
    { word:'engagement',  definition:'How users interact with content — likes, comments, shares, watch time',               example:'High ___ signals to the platform to push the content to more feeds.',         distractors:['views','followers','reach'] },
  ],

  grammar: {
    topic: 'Present simple vs past simple — facts, processes and events',
    rule:  'Present simple: facts that are always true, and how systems work in general. "The algorithm TRACKS engagement." Past simple: completed events. "Heidi Klum COMMENTED on the song." Present perfect: past action with current relevance. "The song HAS BEEN gaining traction."',
    exercises: [
      { sentence:'The hook ___ in your head from the very first listen.',                       answer:'sticks',           wrong:['stuck','is sticking','has stuck'],    explain:'"Stick in your head" — present simple for a general fact about how the song works.' },
      { sentence:'When users share a video, the algorithm ___ it to more people.',              answer:'pushes',           wrong:['pushed','is pushing','had pushed'],   explain:'Present simple for how a system always works — not a specific past event.' },
      { sentence:'Heidi Klum\'s comment ___ immediate debate and confusion online.',            answer:'caused',           wrong:['causes','is causing','has caused'],   explain:'Past simple — a completed event in the past.' },
      { sentence:'The song ___ global traction since it went viral in early 2026.',            answer:'has been gaining', wrong:['gained','gains','was gaining'],       explain:'Present perfect continuous — started in the past, still happening now.' },
    ],
  },

  grammar2: {
    topic: 'Contrast connectors — despite / even though / without',
    rule:  'DESPITE + noun or gerund (-ing). EVEN THOUGH + subject + verb (full clause). WITHOUT + noun or gerund. Common mistake: "Despite they don\'t understand" ❌ → "Despite not understanding" ✅ or "Even though they don\'t understand" ✅.',
    exercises: [
      { sentence:'___ not understanding the words, millions of people love and share the song.',answer:'Despite',     wrong:['Even though','Although','Without'],   explain:'"Despite" + gerund (not understanding). No subject needed after "despite".' },
      { sentence:'___ many listeners don\'t speak German, the message comes across immediately.',answer:'Even though', wrong:['Despite','Without','However'],         explain:'"Even though" + full clause (subject + verb). Introduces a surprising contrast.' },
      { sentence:'The song crossed language barriers ___ anyone translating it.',              answer:'without',     wrong:['despite','even though','although'],    explain:'"Without" + gerund — no translation was needed or done.' },
      { sentence:'___ the Heidi Klum controversy, the song\'s popularity continued to grow.', answer:'Despite',     wrong:['Even though','Without','Although'],    explain:'"Despite" + noun phrase. The controversy didn\'t stop the growth.' },
    ],
  },

  sentences: [
    { words:['viral','go','to','need', 'didn\'t','radio','song','The'],       answer:'The song didn\'t need radio to go viral',            hint:'📱 How did the song spread without traditional media?' },
    { words:['attention','language','to','pays','algorithm','no','The'],           answer:'The algorithm pays no attention to language',         hint:'🤖 What does the algorithm actually track?' },
    { words:['Klum','wrote','comment','a','Heidi','only','his','loved','part','that','she'], answer:'Heidi Klum wrote a comment that she loved only his part', hint:'💬 What was Heidi Klum\'s controversial reaction?' },
    { words:['barriers','language','transcends','The','melody'],                   answer:'The melody transcends language barriers',             hint:'🌍 Why do people love it without understanding it?' },
  ],

  word_builder: [
    { word:'viral',       definition:'Spreading extremely fast online' },
    { word:'transcend',   definition:'To go beyond the usual limits' },
    { word:'traction',    definition:'Growing popularity or momentum' },
    { word:'algorithm',   definition:'The rules that decide what you see online' },
    { word:'resonate',    definition:'To connect deeply with someone' },
    { word:'engagement',  definition:'How users interact with content' },
  ],

  true_false: [
    { statement:'"Gut genug" is a collaboration between a Berlin producer collective, an indie duo, and a rapper.',       correct:true,  reveal:'✅ TRUE! KitschKrieg (producers), Blumengarten (indie duo) and Shirin David (rapper). Three different acts.' },
    { statement:'The song went viral mainly because an American DJ remixed it and put it on Spotify.',                   correct:false, reveal:'❌ FALSE! The article says nothing about a remix. It spread organically — users used the sound in their own videos, and the algorithm amplified it.' },
    { statement:'Social media algorithms spread content based on engagement, not the language of the song.',              correct:true,  reveal:'✅ TRUE! Platforms track watch time, likes, shares, and comments — not whether the song is in German, English or Swahili.' },
    { statement:'Heidi Klum praised both Blumengarten and Shirin David equally in her comment.',                         correct:false, reveal:'❌ FALSE! She said "I love only his part" — which sparked debate. Many saw it as a dig at Shirin David.' },
    { statement:'Shirin David\'s verse directly addresses the pressure to look perfect and appear successful.',           correct:true,  reveal:'✅ TRUE! Her verse mentions constant judgment and the struggle to stay confident — connected to the world of Germany\'s Next Top Model.' },
    { statement:'The article says songs in foreign languages never succeeded globally before social media.',              correct:false, reveal:'❌ FALSE! The article says they "rarely" broke out globally — not "never". Important difference! K-pop existed before the algorithm era.' },
    { statement:'The word "mishear" means to deliberately change the lyrics when you sing along.',                       correct:false, reveal:'❌ FALSE! "Mishear" means to accidentally hear the wrong words. "Mis-" = doing something wrongly. You mishear — you don\'t choose to.' },
    { statement:'"Gain traction" means to start making progress and becoming more widely known.',                        correct:true,  reveal:'✅ TRUE! "Gain traction" describes a gradual build-up of momentum. "The idea is gaining traction" = more people are paying attention to it.' },
  ],
},

   /* ═══════════════════════════════════════════════════════════════
   ADD TO lesson-data-registry.js
   Key: 'airbnb-problem-tax'
═══════════════════════════════════════════════════════════════ */

  'airbnb-problem-tax': {

    id:    'airbnb-problem-tax',
    title: 'The Airbnb Problem',
    level: 'Tax English',
    track: 'tax',
    emoji: '🏖️',
    badge: 'Rental Income Expert',

    // ── VOCAB ────────────────────────────────────────────────
    vocab: [
      {
        word:        'rental income',
        definition:  'Money you earn from renting out a property — even for just a few nights. In most countries, this is taxable income.',
        example:     'You must declare all ___ to the tax office, even from short Airbnb stays.',
        distractors: ['source country', 'platform reporting', 'DAC7'],
      },
      {
        word:        'source country',
        definition:  'The country where the money is earned — e.g. if you rent out a flat in Italy, Italy is the ___, even if you live in Germany.',
        example:     'Italy is the ___ because the rented property is located there.',
        distractors: ['residence country', 'tax treaty', 'double taxation'],
      },
      {
        word:        'residence country',
        definition:  'The country where you live and pay your main taxes. You may owe tax here on your worldwide income, including rental income from abroad.',
        example:     'Germany is Henrik\'s ___ — so Germany taxes his worldwide income.',
        distractors: ['source country', 'letting allowance', 'DAC7'],
      },
      {
        word:        'double taxation',
        definition:  'When the same income is taxed twice — once in the source country and once in the residence country. Tax treaties exist to prevent this.',
        example:     'A ___ agreement stops Marco paying full tax in both Italy and Germany.',
        distractors: ['platform reporting', 'short-term rental', 'letting allowance'],
      },
      {
        word:        'tax treaty',
        definition:  'An agreement between two countries that decides which country has the right to tax which income — so the same money is not taxed twice.',
        example:     'The German-Italian ___ gives Italy the primary right to tax rental income.',
        distractors: ['centre of vital interests', 'source country', 'DAC7'],
      },
      {
        word:        'platform reporting',
        definition:  'Since 2023, platforms like Airbnb and Booking.com must automatically share host earnings data with EU tax authorities.',
        example:     '___ means Airbnb sends your income data directly to the tax office — you cannot hide it.',
        distractors: ['tax treaty', 'letting allowance', 'principal residence'],
      },
      {
        word:        'letting allowance',
        definition:  'A tax-free amount you can earn from renting before you owe income tax. In the UK, the Rent-a-Room Scheme allows up to £1,000 per year tax-free.',
        example:     'Sarah earned £920 — under the UK ___ — so she owes no tax.',
        distractors: ['rental income', 'double taxation', 'short-term rental'],
      },
      {
        word:        'short-term rental',
        definition:  'Renting out a property for a limited period — typically less than 30 days at a time. Tax rules for these are often stricter.',
        example:     'Airbnb and Booking.com are the main platforms for ___ accommodation.',
        distractors: ['letting allowance', 'residence country', 'principal residence'],
      },
      {
        word:        'principal residence',
        definition:  'Your main home — the place where you actually live. Renting this out is treated differently from renting a second property.',
        example:     'Sarah rents a room in her own home, which is her ___ — this qualifies for the UK letting allowance.',
        distractors: ['source country', 'platform reporting', 'rental income'],
      },
      {
        word:        'DAC7',
        definition:  'An EU directive that came into force in January 2023, requiring digital platforms to report seller and host income to tax authorities across the EU.',
        example:     'Since ___ came into force, Booking.com must report every host\'s earnings to the EU tax authorities.',
        distractors: ['tax treaty', 'short-term rental', 'letting allowance'],
      },
    ],

    // ── GRAMMAR 1: Passive Voice ──────────────────────────────
    grammar: {
      topic: 'Passive Voice in tax advice and compliance English',
      rule:  'Passive voice (is/are/was/were + past participle) focuses on what happened, not who did it. Essential in tax advice: "Tax is deducted at source." "The income must be declared." "Earnings are reported automatically." Very common in legal and compliance contexts.',
      exercises: [
        {
          sentence: 'Since 2023, host earnings ___ automatically to EU tax authorities by platforms like Airbnb.',
          answer:   'are reported',
          wrong:    ['report', 'reported', 'have reported'],
          explain:  'Present passive: are + past participle. The earnings receive the action of reporting — Airbnb is not mentioned as the subject.',
        },
        {
          sentence: 'If you rent out an apartment on Airbnb, the income ___ first in the country where the property is located.',
          answer:   'is taxed',
          wrong:    ['taxes', 'taxed', 'has taxed'],
          explain:  'Present passive: is + past participle. A general ongoing legal rule — the income receives the action of taxation.',
        },
        {
          sentence: 'Under DAC7, Booking.com ___ to collect and share host earnings data.',
          answer:   'is required',
          wrong:    ['requires', 'required', 'was requiring'],
          explain:  'Present passive for an ongoing legal obligation: is required. The platform receives the obligation.',
        },
        {
          sentence: 'A credit for Italian tax paid ___ by Germany under the bilateral treaty.',
          answer:   'is given',
          wrong:    ['gives', 'was giving', 'has given'],
          explain:  'Present passive: is + past participle. Germany gives it — but the focus is on the credit (what is received), not Germany.',
        },
      ],
    },

    // ── GRAMMAR 2: First Conditional ─────────────────────────
    grammar2: {
      topic: 'First Conditional — predicting tax outcomes for clients',
      rule:  'First conditional: If + present simple → will + infinitive. Used to advise clients about real, likely outcomes. "If you rent your flat, you will need to declare the income." Very common in professional tax advice.',
      exercises: [
        {
          sentence: 'If a host ___ their earnings, the tax office ___ them automatically via DAC7.',
          answer:   'doesn\'t declare / will receive',
          wrong:    ['didn\'t declare / wouldn\'t received', 'doesn\'t declared / would receive', 'won\'t declare / has received'],
          explain:  'First conditional: if + present simple (doesn\'t declare) → will + infinitive (will receive). A real, likely outcome.',
        },
        {
          sentence: 'If Marco ___ tax in Italy, Germany ___ him a credit for the amount paid.',
          answer:   'pays / will give',
          wrong:    ['paid / would given', 'pays / would give', 'will pay / will give'],
          explain:  'First conditional for a real scenario. If + present simple (pays) → will + infinitive (will give).',
        },
        {
          sentence: 'If Sarah ___ under £1,000 from renting her room, she ___ to file a tax return.',
          answer:   'earns / won\'t need',
          wrong:    ['would earn / wouldn\'t need', 'earns / wouldn\'t need', 'will earn / won\'t need'],
          explain:  'First conditional: if + present simple (earns) → won\'t + infinitive. A real, favourable outcome under the UK scheme.',
        },
        {
          sentence: 'If Henrik ___ to declare the Swedish rental income, Germany ___ him interest and penalties.',
          answer:   'fails / will charge',
          wrong:    ['failures / would charge', "failed / wouldn't charge", 'will fail / will charge'],
          explain:  'First conditional for a warning: if + present simple (fails) → will + infinitive (will charge).',
        },
      ],
    },

    // ── SENTENCE BUILDER ────────────────────────────────────
    sentences: [
      {
        words:  ['source', 'the', 'tax', 'Italy', 'is', 'and', 'country', 'right', 'has', 'the', 'first', 'to'],
        answer: 'Italy is the source country and has the first right to tax',
        hint:   '🇮🇹 Which country gets to tax rental income from a flat in Rome?',
      },
      {
        words:  ['share', 'DAC7', 'platforms', 'host', 'automatically', 'requires', 'to', 'data', 'earnings'],
        answer: 'DAC7 requires platforms to automatically share host earnings data',
        hint:   '📱 What does the EU directive require Airbnb and Booking.com to do?',
      },
      {
        words:  ['worldwide', 'Germany', 'residents', 'income', 'taxes', 'their', 'on'],
        answer: 'Germany taxes residents on their worldwide income',
        hint:   '🌍 Why does Germany want to know about Henrik\'s Swedish cabin?',
      },
      {
        words:  ['prevents', 'the', 'same', 'taxed', 'treaty', 'the', 'income', 'being', 'twice', 'tax'],
        answer: 'the tax treaty prevents the same income being taxed twice',
        hint:   '🤝 What is the main purpose of a double taxation agreement?',
      },
    ],

    // ── WORD BUILDER ────────────────────────────────────────
    word_builder: [
      { word:'principal',   definition:'Your main home — the place where you actually live' },
      { word:'residence',   definition:'The country where you live and pay your main taxes' },
      { word:'declaration', definition:'A formal report to the tax office of income earned' },
      { word:'platform reporting',   definition:'Automatically sharing host data with tax authorities' },
      { word:'allowance',   definition:'A tax-free amount before you owe income tax' },
      { word:'treaty',      definition:'An agreement between two countries on taxing rights' },
    ],

    // ── TRUE / FALSE ─────────────────────────────────────────
    true_false: [
      {
        statement: 'Since January 2023, Airbnb is required to report host earnings to EU tax authorities under DAC7.',
        correct:   true,
        reveal:    '✅ TRUE! DAC7 came into force on 1 January 2023. Platforms must collect and share host data automatically — the "Airbnb doesn\'t report" myth is dead.',
      },
      {
        statement: 'If you rent your Italian flat while living in Germany, only Germany can tax the income.',
        correct:   false,
        reveal:    '❌ FALSE! Italy (the source country) has the first right to tax rental income from an Italian property. Germany may also tax it as worldwide income — but the treaty prevents real double taxation.',
      },
      {
        statement: 'The UK Rent-a-Room Scheme allows up to £1,000 of gross rental income from your own home, tax-free.',
        correct:   true,
        reveal:    '✅ TRUE! And you don\'t even need to file a return if you earn under this amount from renting a room in your principal residence.',
      },
      {
        statement: 'A tax treaty makes all cross-border rental income completely tax-free.',
        correct:   false,
        reveal:    '❌ FALSE! A tax treaty prevents DOUBLE taxation — not all taxation. You still owe tax somewhere; the treaty just prevents paying the full rate in two countries.',
      },
      {
        statement: 'German tax residents must declare rental income from properties abroad, not just in Germany.',
        correct:   true,
        reveal:    '✅ TRUE! Germany taxes worldwide income. Whether the cabin is in Sweden or the flat is in France — Germany wants to know. A treaty credit prevents you paying full tax twice.',
      },
      {
        statement: '"Short-term rental" usually means a tenancy of less than 30 days at a time.',
        correct:   true,
        reveal:    '✅ TRUE! Airbnb-style lets (a few nights, a few weeks) are typically defined as short-term. They often face stricter rules than long-term lets in many EU countries.',
      },
      {
        statement: 'Platform reporting means the host must manually upload their earnings to the tax office each year.',
        correct:   false,
        reveal:    '❌ FALSE! Platform reporting means the PLATFORM (Airbnb, Booking.com etc.) sends the data automatically. Hosts have no control over it — it happens whether they like it or not.',
      },
      {
        statement: '"Source country" means the country where you live and pay your main taxes.',
        correct:   false,
        reveal:    '❌ FALSE! That\'s the RESIDENCE country. The source country is where the INCOME is earned — i.e. where the property is. Two different things!',
      },
    ],

  },

   'weekly-drop-issue-010': {
    id:    'weekly-drop-issue-010',
    title: 'The Weekly Drop — Issue 010 — The Pizza Wars: Why Pizza Hut Got Sold',
    level: 'All Levels',
    track: 'weekly-drop',
    emoji: '🍕',
    badge: 'Pizza War Pro',

    vocab: [
      { word:'iconic',          definition:'Very famous and widely recognised — considered a symbol of something',                    example:'Pizza Hut is one of the most ___ restaurant brands in the world.',               distractors:['popular','profitable','global'] },
      { word:'spun off',        definition:'When a company separates one part of its business into a new, independent company',       example:'PepsiCo ___ its restaurant brands, which became Yum! Brands in 1997.',             distractors:['bought out','merged','franchised'] },
      { word:'private equity',  definition:'Investment firms that buy companies to make them more profitable',                        example:'___ firm LongRange Capital is paying $1.5 billion for Pizza Hut\'s international operations.', distractors:['central bank','hedge fund','stock exchange'] },
      { word:'divest',          definition:'When a company sells off a part of its business',                                        example:'Yum! Brands decided to ___ Pizza Hut and focus on KFC and Taco Bell.',              distractors:['acquire','franchise','rebrand'] },
      { word:'stagnate',        definition:'To stop growing — sales become flat',                                                    example:'The dine-in pizza market began to ___ as delivery services took over.',             distractors:['collapse','recover','expand'] },
      { word:'nimble',          definition:'Quick to adapt to changing conditions',                                                  example:'In China, Pizza Hut was ___ enough to adapt its menu for local tastes.',           distractors:['dominant','cautious','corporate'] },
      { word:'diluted',          definition:'To weaken something by spreading it thinner',                                            example:'Delivery apps ___ Pizza Hut\'s dominance by giving customers more choices.',        distractors:['boosted','challenged','replaced'] },
      { word:'administration',  definition:'UK legal process to rescue or wind down an insolvent company',                           example:'Many Pizza Hut UK franchise sites went into ___ during the COVID-19 pandemic.',   distractors:['liquidation','privatisation','regulation'] },
    ],

    grammar: {
      topic: 'Past simple — regular and irregular verbs',
      rule:  'Past simple for finished actions. Regular: add -ED (decided, stagnated). Irregular: must learn (sell → sold, buy → bought, become → became, spin → spun). The form does not change for different subjects.',
      exercises: [
        { sentence:'PepsiCo ___ Pizza Hut for $320 million in 1977.',                  answer:'bought',  wrong:['buyed','buy','has bought'],      explain:'Irregular: buy → bought. Never "buyed" — this is a very common mistake.' },
        { sentence:'In 1997, PepsiCo ___ its restaurant brands into a new company.',   answer:'spun off',wrong:['spinned off','spin off','has spun off'], explain:'Irregular: spin → spun. "Spinned" does not exist.' },
        { sentence:'Domino\'s ___ its delivery model to beat Pizza Hut in the US.',    answer:'used',    wrong:['use','was using','has used'],     explain:'Regular past simple: use → used. Completed strategy in the past.' },
        { sentence:'Pizza Hut ___ the biggest pizza chain on the planet in the 2000s.',answer:'became',  wrong:['becomed','become','was become'],  explain:'Irregular: become → became. Never "becomed".' },
      ],
    },

    grammar2: {
      topic: 'Passive Voice — present and past passive in business news',
      rule:  'Present passive: is/are + past participle. Past passive: was/were + past participle. In business news, passive focuses on what happened rather than who did it. "Pizza Hut was sold." "The deal is structured as two separate payments."',
      exercises: [
        { sentence:'Pizza Hut ___ by Yum! Brands for $2.7 billion in 2026.',           answer:'was sold',    wrong:['sold','is sold','has sold'],            explain:'Past passive: was + past participle. The deal is complete — use past.' },
        { sentence:'The international operations ___ to LongRange Capital.',           answer:'are being sold', wrong:['sold','are sold','were sold'],         explain:'Present passive continuous for an ongoing deal being completed now.' },
        { sentence:'Pizza Hut ___ in Wichita, Kansas by two brothers in 1958.',        answer:'was founded',  wrong:['founded','was founding','has founded'], explain:'Past passive for a historical fact: was + past participle.' },
        { sentence:'In China, Pizza Hut\'s menu ___ to suit local customers.',         answer:'has been adapted', wrong:['adapted','was adapting','is adapting'], explain:'Present perfect passive: has been + past participle — result of a past change still relevant now.' },
      ],
    },

    sentences: [
      { words:['bought','1977','PepsiCo','for','in','Pizza','Hut','million','$320'],            answer:'PepsiCo bought Pizza Hut for $320 million in 1977',          hint:'💰 What was the price of Pizza Hut in 1977?' },
      { words:['dine-in','Pizza','Hut','known','was','for','restaurants'],                      answer:'Pizza Hut was known for dine-in restaurants',                hint:'🪑 What was Pizza Hut famous for?' },
      { words:['in','is','the','Pizza','brand','China','casual','Hut','biggest','dining'],      answer:'Pizza Hut is the biggest casual dining brand in China',      hint:'🇨🇳 How big is Pizza Hut in China?' },
      { words:['on','focus','Bell','to','KFC','Yum!','Taco','and','wants'],                     answer:'Yum! wants to focus on KFC and Taco Bell', altAnswers:['Yum! wants to focus on Taco Bell and KFC'],                 hint:'🍗 What does Yum! Brands want to do after the sale?' },
    ],

    word_builder: [
      { word:'divest',    definition:'To sell off part of your business' },
      { word:'stagnate',  definition:'To stop growing — flat sales' },
      { word:'iconic',    definition:'Famous enough to be a symbol of something bigger' },
      { word:'nimble',    definition:'Quick to adapt to change' },
      { word:'dilute',    definition:'To weaken by spreading thinner' },
    ],

    true_false: [
      { statement:'Pizza Hut was founded in the United Kingdom.',                                   correct:false, reveal:'❌ FALSE! Pizza Hut was founded in Wichita, Kansas — in the United States — by two brothers in 1958.' },
      { statement:'Yum! Brands is selling Pizza Hut for a total of $2.7 billion.',                  correct:true,  reveal:'✅ TRUE! $1.5 billion to LongRange Capital (non-China) + $1.2 billion to Yum China = $2.7 billion total.' },
      { statement:'Domino\'s success came mainly from its dine-in restaurant model.',               correct:false, reveal:'❌ FALSE! Domino\'s was built on DELIVERY, not dine-in. That is exactly why it beat Pizza Hut as the market shifted.' },
      { statement:'Pizza Hut is actually doing very well in China.',                                correct:true,  reveal:'✅ TRUE! Pizza Hut is the largest casual dining brand in mainland China with $2.3 billion in annual sales.' },
      { statement:'"Divest" means to buy a new business.',                                          correct:false, reveal:'❌ FALSE! "Divest" is the opposite — it means to SELL OFF a part of your business. Yum! is divesting Pizza Hut.' },
      { statement:'A company that has "stagnated" is growing very quickly.',                        correct:false, reveal:'❌ FALSE! "Stagnate" means to STOP growing. A stagnating market has flat sales and no expansion.' },
      { statement:'In 2025, Yum! Brands first announced it was considering selling Pizza Hut.',     correct:true,  reveal:'✅ TRUE! They revealed the potential sale in November 2025 — after several quarters of declining US same-store sales.' },
      { statement:'"Administration" in the UK is similar to bankruptcy protection in the US.',      correct:true,  reveal:'✅ TRUE! When a company goes into administration in the UK, an administrator takes over to try to rescue it — similar to Chapter 11 bankruptcy protection in the US.' },
    ],
  },

   'the-office-is-back-business': {
  id:    'the-office-is-back-business',
  title: 'The Office Is Back. Whether You Like It or Not.',
  level: 'Intermediate',
  track: 'intermediate',
  emoji: '🏢',
  badge: 'Office Survivor',

  vocab: [
    { word:'mandate',      definition:'An official order or requirement that must be obeyed',                    example:'Management issued a ___ requiring all staff back by Monday.',                    distractors:['guideline','suggestion','request'] },
    { word:'morale',       definition:'The confidence, enthusiasm, and happiness of a group',                   example:'After the announcement, ___ in the team absolutely collapsed.',                  distractors:['attitude','salary','performance'] },
    { word:'hybrid',       definition:'A working model combining office and home days',                         example:'We had a ___ model — two days in, three from home.',                             distractors:['flexible','remote','part-time'] },
    { word:'pushback',     definition:'Resistance or opposition to a plan or decision',                         example:'The memo got enormous ___ — 47 angry replies in the first hour.',                distractors:['feedback','response','complaint'] },
    { word:'retention',    definition:'A company\'s ability to keep its employees from leaving',                example:'If we force people back five days a week, our ___ figures will be a disaster.',   distractors:['recruitment','performance','headcount'] },
    { word:'autonomy',     definition:'The freedom to make your own decisions at work',                         example:'Working from home gave me ___ over my schedule.',                               distractors:['flexibility','freedom','privilege'] },
    { word:'productivity', definition:'The amount of useful work achieved in a given time',                     example:'Studies show remote workers report higher ___ than office workers.',             distractors:['efficiency','output','workload'] },
    { word:'commute',      definition:'The regular journey between home and work',                              example:'I used to spend three hours a day on the ___.',                                 distractors:['journey','travel','trip'] },
  ],

  grammar: {
    topic: 'Reported Speech — backshifting tenses',
    rule:  'When reporting what someone said, tenses shift back: present simple → past simple, will → would, can → could, must/have to → had to.',
    exercises: [
      { sentence:'The CEO said the return to office ___ from Monday 7 July.',                answer:'would take effect',         wrong:['will take effect','takes effect','took effect'],                    explain:'"will take effect" → "would take effect". Standard reported speech backshift.' },
      { sentence:'Priya said there ___ no productivity data in the memo.',                    answer:'was',                      wrong:['is','has been','were'],                                             explain:'"is" → "was". Present simple shifts to past simple.' },
      { sentence:'Tom said the pushback from team leads ___ significant.',                    answer:'had been',                 wrong:['has been','was being','is'],                                        explain:'"has been" → "had been". Present perfect shifts to past perfect.' },
      { sentence:'Fatima said the hybrid schedule ___ the only reason she ___ manage childcare.', answer:'had been / could',    wrong:['was / can','has been / could','had been / can'],                    explain:'Two backshifts in one sentence: "was" → "had been" and "can" → "could".' },
    ],
  },

  grammar2: {
    topic: 'Mixed Conditionals and Inversion',
    rule:  '3rd conditional: If + past perfect → would have + past participle. Mixed conditional: If + past perfect → would + infinitive (ongoing result). Inversion: "Hardly had he walked in when..." — subject and auxiliary swap after negative adverbials.',
    exercises: [
      { sentence:'If the company ___ a hybrid model, people ___ for new jobs by now.',       answer:'hadn\'t scrapped / wouldn\'t be looking', wrong:['didn\'t scrap / won\'t look','hadn\'t scrapped / wouldn\'t look','didn\'t scrap / wouldn\'t be looking'], explain:'Mixed conditional: past perfect cause → present continuous result.' },
      { sentence:'Hardly ___ the memo when his phone ___ with Slack notifications.',          answer:'had he sent / started',  wrong:['he had sent / started','he sent / had started','did he send / started'],              explain:'Inversion after "Hardly": auxiliary moves before subject → "Hardly HAD HE sent".' },
      { sentence:'The employees demanded ___ before the policy was announced.',               answer:'to be consulted',        wrong:['to consult','being consulting','have consulted'],                                        explain:'Passive infinitive after "demand": to be + past participle. They demanded consulting happened TO THEM.' },
      { sentence:'It\'s time companies ___ that flexibility is an expectation, not a perk.', answer:'stopped pretending',     wrong:['stop pretending','to stop pretending','had stopped to pretend'],                        explain:'"It\'s time + subject + past simple" — a present wish/criticism. The past form doesn\'t mean past time.' },
    ],
  },

  sentences: [
    { words:['office','every','level','at','applies','The','policy','to','member','team'], answer:'The policy applies to every team member at every level', hint:'📧 What does the CEO\'s memo say about who must return?' },
    { words:['cannot','on','screen','energy','be','a','The','replicated'], answer:'The energy cannot be replicated on a screen', hint:'💬 What does the CEO say about working together in person?' },
    { words:['already','Marcus','LinkedIn','on','I\'m'], answer:'I\'m already on LinkedIn', hint:'😤 What does Marcus say he is doing?' },
    { words:['final','as','Watch','suggests','this','space','might','not','it','be'], answer:'Watch this space it might not be as final as it suggests', hint:'👀 What does Tom the Team Lead tell the group?' },
  ],

  word_builder: [
    { word:'mandate',     definition:'An official order that must be obeyed' },
    { word:'hybrid',      definition:'Combining office and home working' },
    { word:'pushback',    definition:'Resistance to a plan or decision' },
    { word:'autonomy',    definition:'Freedom to make your own decisions' },
    { word:'retention',   definition:'Keeping employees from leaving' },
    { word:'commute',     definition:'The journey between home and work' },
  ],

  true_false: [
    { statement:'The CEO\'s memo applies to all staff, including senior management.', correct:true,  reveal:'✅ TRUE! "Every team member, at every level." In theory it includes management — though Marcus has his doubts.' },
    { statement:'The memo includes productivity data to support the return-to-office decision.', correct:false, reveal:'❌ FALSE! The memo mentions "energy" and "culture" — zero productivity data. That\'s exactly Priya\'s point.' },
    { statement:'Every employee in the Slack thread is opposed to the policy.', correct:false, reveal:'❌ FALSE! Dave from Sales says he\'s "kind of looking forward to it" — he misses the social side of the office.' },
    { statement:'Fatima says the hybrid schedule was important for her childcare arrangements.', correct:true,  reveal:'✅ TRUE! She says five days in the office "isn\'t possible without major changes at home" because of her two young children.' },
    { statement:'Marcus says he is already looking for a new job on LinkedIn.', correct:true,  reveal:'✅ TRUE! "I\'m already on LinkedIn." A very real reaction companies face after sudden RTO announcements.' },
    { statement:'Research shows that most workers hate offices and prefer working from home full-time.', correct:false, reveal:'❌ FALSE! Research shows most workers don\'t hate offices — they hate MANDATES. Given the choice, most pick a hybrid model.' },
    { statement:'Tom (Team Lead) confirms the policy has been reversed after significant pushback.', correct:false, reveal:'❌ FALSE! Tom says the pushback "has been significant" and the policy "might not be as final as it seems." Cautiously hopeful — but no reversal confirmed.' },
  ],
},

   'hastings-1066-intermediate': {
 
    // ── IDENTITY ─────────────────────────────────────────────
    id:    'hastings-1066-intermediate',
    title: '1066 — The Day England Changed Forever',
    level: 'Intermediate',
    track: 'intermediate',
    emoji: '⚔️',
    badge: 'Conquest English Expert',
 
    // ── VOCAB ────────────────────────────────────────────────
    vocab: [
      {
        word:        'evenly matched',
        definition:  'Two sides that are equally strong, so it is hard to predict the winner',
        example:     'The battle lasted all day — a sign of how ___ the two armies were.',
        distractors: ['heavily armed', 'badly organised', 'newly formed'],
      },
      {
        word:        'withstand',
        definition:  'To resist or survive something difficult, like an attack',
        example:     'The English used their shield wall to ___ repeated assaults.',
        distractors: ['surrender', 'retreat from', 'avoid'],
      },
      {
        word:        'assault',
        definition:  'A violent, forceful attack',
        example:     'The shield wall withstood repeated and bloody ___ throughout the day.',
        distractors: ['agreement', 'retreat', 'ceremony'],
      },
      {
        word:        'infantry',
        definition:  'Soldiers who fight on foot, not on horseback',
        example:     'The English fought entirely on foot, as ___.',
        distractors: ['cavalry', 'archers', 'engineers'],
      },
      {
        word:        'cavalry',
        definition:  'Soldiers who fight on horseback',
        example:     'The Normans had a strong ___ force of over 2,000 knights.',
        distractors: ['infantry', 'navy', 'garrison'],
      },
      {
        word:        'strengthened',
        definition:  'To make something stronger or more powerful',
        example:     'The English defence was ___ by the fearsome Housecarls.',
        distractors: ['replaced', 'delayed', 'designed'],
      },
      {
        word:        'gain the upper hand',
        definition:  'To get an advantage over your opponent',
        example:     'Gradually, the Normans ___ ___ ___ ___ as the day goes on.',
        distractors: ['lose all hope', 'call a truce', 'change sides'],
      },
      {
        word:        'fearsome',
        definition:  'Causing fear; frightening because of great power or appearance',
        example:     'The Housecarls killed with one blow of their ___ battle axes.',
        distractors: ['ancient', 'lightweight', 'borrowed'],
      },
    ],
 
    // ── GRAMMAR 1: Past Simple — regular & irregular ──────────
    grammar: {
      topic: 'Past Simple — regular and irregular verbs',
      rule:  'Regular verbs: add -ED in the past. attack → attacked, defend → defended. Irregular verbs change completely and must be learned: fight → fought, win → won, become → became.',
      exercises: [
        { sentence:'The two armies ___ each other at daybreak with similar numbers.',  answer:'faced',   wrong:['face','was facing','has faced'],     explain:'Regular past simple: face → faced. A completed historical event.' },
        { sentence:'The English ___ all day behind their shield wall.',                answer:'fought',  wrong:['fighted','fight','has fought'],      explain:'Irregular: fight → FOUGHT. Never "fighted".' },
        { sentence:'William ___ King of England on Christmas Day, 1066.',              answer:'became',  wrong:['becomed','become','was become'],     explain:'Irregular: become → BECAME.' },
        { sentence:'The Housecarls ___ a knight or his horse with a single blow.',     answer:'could kill', wrong:['killed','was killing','can kill'], explain:'Past modal "could" + base verb expresses past ability.' },
      ],
    },
 
    // ── GRAMMAR 2: Passive Voice ──────────────────────────────
    grammar2: {
      topic: 'Passive Voice — past passive in historical narrative',
      rule:  'Past passive: was/were + past participle. Used when the action matters more than who did it — very common in history writing. "Harold was killed." "William was crowned."',
      exercises: [
        { sentence:'Harold ___ in the final Norman attack of the day.',        answer:'was killed',     wrong:['killed','has been killed','were killed'], explain:'Past passive: was + past participle. Harold received the action.' },
        { sentence:'William ___ King of England on Christmas Day, 1066.',     answer:'was crowned',    wrong:['crowned','has crowned','were crowned'],   explain:'Past passive for a completed historical ceremony.' },
        { sentence:"A knight ___ with a single blow from a Housecarl's axe.", answer:'could be killed', wrong:['could kill','could killed','could being killed'], explain:'Modal passive: could + be + past participle.' },
        { sentence:'The shield wall ___ to withstand repeated assaults.',     answer:'was used',       wrong:['used','has used','were used'],            explain:'Past passive describing the purpose of English tactics.' },
      ],
    },
 
    // ── SENTENCE BUILDER ──────────────────────────────────────
    sentences: [
      { words:['evenly','two','were','The','matched','armies'],                                          answer:'The two armies were evenly matched',                hint:'⚔️ What made the battle last all day?' },
      { words:['axe','blow','one','horse','could','a','with','kill','knight','a','Housecarl'],            answer:'A Housecarl could kill a knight with one axe blow', hint:'🪓 What made the Housecarls so fearsome?' },
      { words:['Christmas','was','William','on','Day','crowned'],                                         answer:'William was crowned on Christmas Day',               hint:'👑 When did William become king?' },
      { words:['upper','gained','the','Normans','hand','The'],                                            answer:'The Normans gained the upper hand',                  hint:'🐴 What happened gradually during the battle?' },
    ],
 
    // ── WORD BUILDER ──────────────────────────────────────────
    word_builder: [
      { word:'cavalry',   definition:'Soldiers who fight on horseback' },
      { word:'infantry',  definition:'Soldiers who fight on foot' },
      { word:'fearsome',  definition:'Causing fear because of great power' },
      { word:'withstand', definition:'To resist or survive something difficult' },
      { word:'assault',   definition:'A violent, forceful attack' },
    ],
 
    // ── TRUE / FALSE ─────────────────────────────────────────
    true_false: [
      { statement:'The Battle of Hastings took place on the 14th of October, 1066.',                       correct:true,  reveal:'✅ TRUE! One of the most famous dates in English history.' },
      { statement:'The battle was very short, lasting only about an hour.',                                 correct:false, reveal:'❌ FALSE! It lasted ALL DAY — exceptionally long for a medieval battle, showing how evenly matched the armies were.' },
      { statement:'Both armies had roughly the same number of soldiers — around 5,000 to 7,000 each.',     correct:true,  reveal:'✅ TRUE! Confirmed at daybreak — a near-even fight on paper.' },
      { statement:'Only the English army had skilled archers.',                                             correct:false, reveal:'❌ FALSE! It was the NORMANS who had skilled archers — a key English disadvantage.' },
      { statement:'The Norman cavalry force had more than 2,000 knights and esquires.',                     correct:true,  reveal:'✅ TRUE! Over 2,000 mounted knights supported the Norman infantry.' },
      { statement:'The Housecarls were untrained farmers holding basic shields.',                           correct:false, reveal:'❌ FALSE! They were elite, highly trained soldiers — famous for killing a knight in one axe blow.' },
      { statement:'William was crowned King of England on Christmas Day, 1066.',                            correct:true,  reveal:'✅ TRUE! Just over two months after the battle.' },
      { statement:'Harold definitely died from an arrow in the eye — historians all agree on this.',        correct:false, reveal:'❌ FALSE! Accounts differ — he may have been struck by an arrow OR hacked down. Nobody knows for certain.' },
    ],
 
  },

   'crypto-capital-gains-tax': {
  id:    'crypto-capital-gains-tax',
  title: 'The Crypto Capital Gains Trap',
  level: 'Tax English',
  track: 'tax',
  emoji: '📈',
  badge: 'Capital Gains Expert',

  vocab: [
    { word:'capital gain',          definition:'The profit made when you sell an asset for more than you paid for it',                                        example:'She made a €12,000 ___ when she sold her Bitcoin.',                         distractors:['cost basis','taxable event','holding period'] },
    { word:'cost basis',            definition:'The original purchase price of an asset, used to calculate the taxable gain',                                 example:'Without an accurate ___, you cannot calculate how much tax is owed.',        distractors:['capital gain','FIFO','realised gain'] },
    { word:'taxable event',         definition:'Any transaction that triggers a tax obligation — selling, swapping, or spending crypto',                       example:'A crypto-to-crypto swap is a ___ in most countries.',                       distractors:['unrealised gain','holding period','cost basis'] },
    { word:'realised gain',         definition:'A profit that has actually become taxable because the asset has been sold or swapped',                         example:'Once she sold her Ethereum, the profit became a ___ gain.',                 distractors:['unrealised gain','capital gain','CARF'] },
    { word:'unrealised gain',       definition:'A profit that exists only on paper because the asset has not yet been sold',                                   example:'His portfolio is up €40,000 — but it is still an ___ ___.',               distractors:['realised gain','taxable event','FIFO'] },
    { word:'holding period',        definition:'The length of time you owned an asset before selling — can affect the tax rate in many countries',             example:'A ___ of over 12 months often qualifies for a lower tax rate.',            distractors:['capital gain','CARF','cost basis'] },
    { word:'crypto-to-crypto swap', definition:'Exchanging one cryptocurrency directly for another without converting to regular currency first',              example:'A ___ is still a taxable event — even without touching euros.',             distractors:['realised gain','tax-loss harvesting','FIFO'] },
    { word:'tax-loss harvesting',   definition:'Deliberately selling a losing asset to offset taxable gains made elsewhere in your portfolio',                 example:'He sold the failed token as a form of ___ to reduce his tax bill.',         distractors:['capital gain','cost basis','CARF'] },
    { word:'CARF',                  definition:'The OECD Crypto-Asset Reporting Framework — requires exchanges to report user transactions to tax authorities', example:'From 2026, ___ means your crypto exchange sends data straight to the tax office.', distractors:['DAC7','FIFO','taxable event'] },
    { word:'FIFO',                  definition:'"First In, First Out" — an accounting method assuming the first units bought are the first ones sold',         example:'Her broker used ___ to work out the gain on the partial sale.',             distractors:['CARF','cost basis','holding period'] },
  ],

  grammar: {
    topic: 'Passive Voice in tax and financial English',
    rule:  'Present passive: is/are + past participle. Past passive: was/were + past participle. In financial and legal English, passive focuses on what happened rather than who did it. "Tax is deducted." "The gain was realised." "Transactions are reported automatically."',
    exercises: [
      { sentence:'Under CARF, transaction data ___ automatically to tax authorities by exchanges.',    answer:'is reported',     wrong:['reports','reported','has reported'],        explain:'Present passive: is + past participle. The data receives the action of reporting.' },
      { sentence:'The gain ___ at the moment she swapped her Bitcoin for Ethereum.',                  answer:'was realised',    wrong:['realised','is realising','has realised'],   explain:'Past passive: was + past participle. The gain received the action of being realised at a specific past moment.' },
      { sentence:'The cost basis ___ from the original purchase price plus any transaction fees.',    answer:'is calculated',   wrong:['calculates','calculated','was calculating'], explain:'Present passive for an ongoing rule about how something is always done.' },
      { sentence:'If the asset ___ for more than 12 months, a lower tax rate ___ in many countries.', answer:'is held / is applied', wrong:['holds / applies','held / applied','is holding / applying'], explain:'Present passive in both clauses: a general ongoing legal rule — the asset receives the holding, the rate receives the application.' },
    ],
  },

  grammar2: {
    topic: 'First Conditional — predicting tax outcomes',
    rule:  'First conditional: If + present simple → will + infinitive. Used to predict real, likely outcomes. Very common in client advice: "If you swap the Bitcoin, you will trigger a taxable event." Reminds clients of the consequences before they act.',
    exercises: [
      { sentence:'If she ___ her Bitcoin for Ethereum, she ___ a capital gain.',         answer:'swaps / will realise',      wrong:['swapped / would realise','will swap / realises','swaps / would realise'],    explain:'First conditional: if + present simple (swaps) → will + infinitive (will realise). A real likely outcome.' },
      { sentence:'If he ___ the losing token, he ___ offset some of his gains.',         answer:'sells / will be able to',   wrong:['sold / would be able to','sells / would be able to','will sell / is able to'], explain:'First conditional for practical advice: if + present simple (sells) → will + infinitive.' },
      { sentence:'If CARF ___ in force, exchanges ___ transaction data automatically.',  answer:'comes / will report',       wrong:['came / would report','comes / would report','will come / report'],           explain:'First conditional: a real upcoming event (CARF) triggers a certain outcome (reporting).' },
      { sentence:'If a client ___ crypto without tracking their cost basis, they ___ trouble at audit.', answer:'buys / will have', wrong:['bought / would have','buys / would have','will buy / have'], explain:'First conditional for a warning: if + present simple (buys) → will + infinitive (will have). A predictable consequence.' },
    ],
  },

  sentences: [
    { words:['gain','a','sold','when','asset','is','made','it','A','capital','is','above','cost','basis','the'], answer:'A capital gain is made when an asset is sold above the cost basis', hint:'📈 What is a capital gain — and what triggers it?' },
    { words:['swap','taxable','a','is','event','crypto-to-crypto','most','in','A','countries'],                  answer:'A crypto-to-crypto swap is a taxable event in most countries',       hint:'🪙 Why does swapping Bitcoin for Ethereum matter for tax?' },
    { words:['exchanges','CARF','report','automatically','to','transaction','requires','data','authorities','tax'], answer:'CARF requires exchanges to automatically report transaction data to tax authorities', hint:'🔍 What does the OECD\'s new framework require?' },
    { words:['gains','harvesting','offset','losses','tax-loss','uses','to','taxable'],                           answer:'tax-loss harvesting uses losses to offset taxable gains',            hint:'📉 What is the purpose of tax-loss harvesting?' },
  ],

  word_builder: [
    { word:'realised',    definition:'Actually made — the asset has been sold or swapped' },
    { word:'unrealised',  definition:'Existing only on paper — the asset has not been sold yet' },
    { word:'harvesting',  definition:'Collecting something — here, deliberately using a loss' },
    { word:'basis',       definition:'The starting point for a calculation' },
    { word:'disposal',    definition:'Getting rid of an asset — selling, swapping, or gifting it' },
    { word:'threshold',   definition:'The level at which a new rule or tax obligation kicks in' },
  ],

  true_false: [
    { statement:'Swapping Bitcoin for Ethereum directly is NOT a taxable event because no cash was involved.',           correct:false, reveal:'❌ FALSE! In most countries, a crypto-to-crypto swap is treated as a disposal of the first asset — triggering a capital gain or loss. "No cash" does not mean "no tax."' },
    { statement:'A capital gain only becomes taxable once the asset has actually been sold or swapped.',                  correct:true,  reveal:'✅ TRUE! An unrealised gain — profit that only exists "on paper" — is not taxable. It becomes taxable when the asset is disposed of.' },
    { statement:'CARF is an OECD framework that requires crypto exchanges to report user transactions to tax authorities.', correct:true,  reveal:'✅ TRUE! From 2026, CARF (Crypto-Asset Reporting Framework) means exchanges in adopting countries automatically share transaction data — just like DAC7 does for Airbnb hosts.' },
    { statement:'Tax-loss harvesting is illegal when applied to cryptocurrency.',                                         correct:false, reveal:'❌ FALSE! Tax-loss harvesting is a completely legitimate strategy for crypto, just as it is for stocks. Deliberately selling at a loss to offset gains is legal in most jurisdictions.' },
    { statement:'In Germany, private crypto gains held for more than 12 months are generally tax-exempt.',                correct:true,  reveal:'✅ TRUE! Germany has historically treated long-term private crypto gains (over 1 year) as tax-exempt — but clients should always verify the current rules and document their holding dates carefully.' },
    { statement:'"FIFO" stands for "First In, First Out" and determines which units are treated as sold first.',          correct:true,  reveal:'✅ TRUE! FIFO assumes the earliest-purchased units are the first ones sold — which directly affects the cost basis applied and therefore the size of the calculated gain.' },
    { statement:'A longer holding period never affects the tax rate applied to a capital gain.',                          correct:false, reveal:'❌ FALSE! In many countries, holding an asset for longer than a threshold (often 12 months) qualifies the gain for a reduced "long-term" capital gains rate. The holding period absolutely matters.' },
    { statement:'"Cost basis" is the original purchase price used as the starting point to calculate a capital gain.',   correct:true,  reveal:'✅ TRUE! Without an accurate cost basis, you cannot correctly calculate a gain. It\'s the first thing to check with any crypto-holding client.' },
  ],
},

   'weekly-drop-issue-011': {
  id:    'weekly-drop-issue-011',
  title: "The Weekly Drop - Issue 011 - The Telegraph Gets a New Owner: Axel Springer's £575m Deal",
  level: 'All Levels',
  track: 'weekly-drop',
  emoji: '📰',
  badge: 'Headline Hunter',

  vocab: [
    { word:'acquisition',          definition:'The act of buying a company, or part of a company.',                          example:'Axel Springer completed its ___ of the Telegraph in June 2026.',              distractors:['consortium','regulatory clearance','premium'] },
    { word:'consortium',           definition:'A group of companies or investors who join together to make one big deal.',   example:'A ___ led by RedBird Capital offered £500 million, then walked away.',        distractors:['stake','swoop','sacrosanct'] },
    { word:'regulatory clearance', definition:'Official permission from government bodies needed before a deal can go ahead.', example:'The deal needed ___ ___ in the UK, Ireland and Austria.',                     distractors:['consortium','premium','gazump'] },
    { word:'stake',                definition:'A share, or percentage of ownership, in a company.',                          example:'A new UK law caps foreign-state ___s in newspapers at 15%.',                  distractors:['premium','clearance','consortium'] },
    { word:'gazump',               definition:'To beat a buyer to a deal by offering more money at the last moment.',        example:'Axel Springer ___ed DMGT with a last-minute higher offer.',                   distractors:['swoop','divest','acquire'] },
    { word:'swoop',                definition:'To arrive suddenly and take fast, decisive action.',                          example:'Axel Springer ___ed in at the last minute to win the deal.',                  distractors:['gazump','stake','clearance'] },
    { word:'premium',              definition:'An extra amount of money paid above the normal or expected price.',           example:'Axel Springer paid a £75 million ___ to beat its rival.',                     distractors:['stake','consortium','acquisition'] },
    { word:'sacrosanct',           definition:'Too important or valuable to be changed or questioned.',                      example:'Axel Springer called editorial independence ___.',                            distractors:['diluted','nimble','iconic'] },
  ],

  grammar: {
    topic: 'Past Simple — regular and irregular verbs',
    rule:  'Regular verbs: add -ED (offered, passed). Irregular verbs change completely and must be learned: buy → bought, lose → lost. Past simple describes completed events in the story.',
    exercises: [
      { sentence:'Axel Springer ___ the Telegraph on 30 June 2026.',                  answer:'bought',   wrong:['buyed','buy','has bought'],         explain:'Irregular: buy → BOUGHT. Never "buyed".' },
      { sentence:'The Barclay family ___ control of the Telegraph in 2023.',          answer:'lost',      wrong:['losed','lose','has lost'],          explain:'Irregular: lose → LOST. Never "losed".' },
      { sentence:'A consortium led by RedBird Capital ___ £500 million — then walked away.', answer:'offered', wrong:['offer','was offering','has offered'], explain:'Regular past simple: offer → offered. A completed, finished action.' },
      { sentence:'The UK government ___ a new law capping foreign ownership.',        answer:'passed',    wrong:['pass','passed','past'],      explain:'Regular past simple: pass → passed.' },
    ],
  },

  grammar2: {
    topic: 'Passive Voice — past passive in business news',
    rule:  'Past passive: was/were + past participle. Common in news writing when the action matters more than who did it. "The Telegraph was founded in 1855." "The bid was blocked."',
    exercises: [
      { sentence:'The Telegraph ___ in London in 1855.',                              answer:'was founded', wrong:['founded','is founded','has founded'], explain:'Past passive: was + past participle. A completed historical fact.' },
      { sentence:'RedBird IMI\'s own bid ___ over foreign ownership fears.',           answer:'was blocked', wrong:['blocked','is blocked','has blocked'],  explain:'Past passive: was + past participle. The bid received the action.' },
      { sentence:'The Spectator ___ separately, for £100 million.',                   answer:'was sold',    wrong:['sold','is sold','has sold'],           explain:'Past passive for a completed transaction.' },
      { sentence:'Regulatory clearance ___ in the UK, Ireland and Austria.',           answer:'was given',   wrong:['gave','is given','has given'],         explain:'Past passive: was + past participle. Clearance is the subject receiving the action.' },
    ],
  },

  sentences: [
    { words:['bought','Axel','the','Telegraph','Springer'],                    answer:'Axel Springer bought the Telegraph',              hint:'📰 Who bought the paper?' },
    { words:['blocked','was','fears','ownership','over','bid','The'],          answer:'The bid was blocked over ownership fears',        hint:'🚫 What happened to RedBird IMI\'s own bid?' },
    { words:['1855','founded','in','was','The','Telegraph'],                   answer:'The Telegraph was founded in 1855',               hint:'📅 How old is the Telegraph?' },
    { words:['at','law','15%','caps','stakes','new','A'],                          answer:'A new law caps stakes at 15%',                      hint:'⚖️ What does the new UK law do?' },
  ],

  word_builder: [
    { word:'acquisition', definition:'The act of buying a company' },
    { word:'consortium',  definition:'A group of investors working together' },
    { word:'premium',     definition:'Extra money paid above the normal price' },
    { word:'clearance',   definition:'Official permission to proceed' },
    { word:'sacrosanct',  definition:'Too important to be changed or questioned' },
  ],

  true_false: [
    { statement:'Axel Springer paid £575 million to buy the Telegraph.',                         correct:true,  reveal:'True! The £575 million acquisition ended three years without a permanent owner.' },
    { statement:'Axel Springer is a British company.',                                           correct:false, reveal:'False! Axel Springer is German, based in Berlin — it also owns Bild, Die Welt, Politico and Business Insider.' },
    { statement:'The Telegraph had one stable owner for the last three years.',                  correct:false, reveal:'False! It spent three years without a permanent owner while several buyers competed for control.' },
    { statement:'The Spectator magazine was sold in the same deal as the Telegraph.',            correct:false, reveal:'False! The Spectator was sold separately to Sir Paul Marshall\'s OQS Ventures for £100 million.' },
    { statement:'RedBird IMI had to sell the Telegraph because of a new UK law on foreign ownership.', correct:true, reveal:'True! A new UK law banning foreign states from owning newspapers forced the sale.' },
  ],
},

   'deal-breaker-clause-legal': {
  id:    'deal-breaker-clause-legal',
  title: 'The Deal Breaker Clause',
  level: 'Legal English',
  track: 'legal',
  emoji: '🤝',
  badge: 'Deal Closer',

  vocab: [
    { word:'material adverse change (MAC) clause', definition:'A clause allowing a buyer to walk away from — or renegotiate — a deal if the target company suffers a serious, unexpected decline in its business before closing.', example:'TechNova tried to invoke the ___ to walk away from the €40M deal.', distractors:['due diligence','earn-out','break fee'] },
    { word:'due diligence',            definition:'The detailed investigation a buyer carries out into a company\'s finances, contracts, and risks before agreeing to buy it.', example:'TechNova\'s ___ team reviewed Solvix\'s contracts and accounts before signing.', distractors:['closing conditions','indemnity clause','good faith negotiation'] },
    { word:'non-disclosure agreement (NDA)', definition:'A contract that legally binds both sides to keep the deal — and any information shared during negotiations — completely confidential.', example:'A leak to a journalist could be a breach of the ___ signed at the start of talks.', distractors:['tax covenant','warranties and representations','break fee'] },
    { word:'earn-out',                 definition:'A part of the purchase price paid only later, and only if the acquired company hits agreed performance targets after the sale.', example:'Part of Solvix\'s payment depends on an ___ tied to revenue targets.', distractors:['indemnity clause','closing conditions','breach of contract'] },
    { word:'warranties and representations', definition:'Formal promises the seller makes about the true state of the company — if they turn out to be false, the buyer can claim compensation.', example:'If Solvix\'s ___ turn out to be false, TechNova can claim compensation.', distractors:['due diligence','good faith negotiation','break fee'] },
    { word:'indemnity clause',         definition:'A clause where one party agrees to compensate the other for specific losses, separate from a general breach of contract claim.', example:'An ___ covers a specific, named risk found during due diligence.', distractors:['closing conditions','earn-out','MAC clause'] },
    { word:'closing conditions',       definition:'The specific requirements that must be satisfied before a deal can legally complete, even after both sides have signed.', example:'Signing and closing are different moments — ___ must still be met.', distractors:['due diligence','indemnity clause','breach of contract'] },
    { word:'breach of contract',       definition:'Failing to do what a contract legally requires, giving the other party the right to claim damages or another remedy.', example:'A serious NDA leak could trigger a ___ claim.', distractors:['closing conditions','earn-out','good faith negotiation'] },
    { word:'good faith negotiation',   definition:'Negotiating honestly and fairly, without deliberately misleading the other side or trying to sabotage the deal.', example:'Earn-out clauses usually include a ___ obligation on the buyer.', distractors:['due diligence','warranties and representations','MAC clause'] },
    { word:'break fee',                definition:'A pre-agreed payment one party must make to the other if they walk away from a deal without a valid legal reason.', example:'Walking away without grounds still means paying the ___.', distractors:['indemnity clause','earn-out','due diligence'] },
  ],

  grammar: {
    topic: 'Modal verbs of obligation and possibility — must / can / could',
    rule:  'MUST expresses a strict legal requirement with no exception. CAN expresses permission or a real option. COULD expresses a possible — but not certain — outcome. In deal English these are used constantly to describe what parties are required, allowed, or likely to do.',
    exercises: [
      { sentence:'A signed contract ___ still satisfy closing conditions before the deal completes.', answer:'must', wrong:['can','might','should'], explain:'"Must" for a strict legal requirement — closing conditions are not optional.' },
      { sentence:'A buyer ___ walk away using a MAC clause, but only for a genuinely serious event.', answer:'can', wrong:['must','should','will'], explain:'"Can" expresses a real, permitted option — not an obligation.' },
      { sentence:'If TechNova wrongly invokes the MAC clause, Solvix ___ pursue a breach of contract claim.', answer:'could', wrong:['must','can\'t','shouldn\'t'], explain:'"Could" expresses a real possible consequence, not a certainty.' },
      { sentence:'The buyer ___ deliberately sabotage the earn-out targets — that would breach good faith.', answer:'mustn\'t', wrong:['can\'t','shouldn\'t always','doesn\'t have to'], explain:'"Mustn\'t" — a legal prohibition rather than mere advice.' },
    ],
  },

  grammar2: {
    topic: 'Third Conditional — analysing what would have happened',
    rule:  'Third conditional: If + past perfect → would have + past participle. Used constantly in legal analysis to explain what would have happened if the facts had been different. "If TechNova had proven a MAC event, it would have avoided the break fee."',
    exercises: [
      { sentence:'If TechNova ___ real grounds, it ___ the break fee.', answer:'had had / would have avoided', wrong:['had / would avoid','had had / would avoid','had / would have avoided'], explain:'Third conditional: If + past perfect (had had) → would have + past participle (would have avoided).' },
      { sentence:'If Solvix ___ the leak earlier, the NDA breach ___ easier to prove.', answer:'had reported / would have been', wrong:['reported / would be','had reported / would be','reported / would have been'], explain:'Third conditional throughout — both clauses imagine a different past.' },
      { sentence:'If the earn-out ___ tiered, missing the target by 3% ___ zero payment.', answer:'hadn\'t been / wouldn\'t have meant', wrong:['wasn\'t / wouldn\'t mean','hadn\'t been / wouldn\'t mean','wasn\'t / wouldn\'t have meant'], explain:'Negative third conditional — imagining the clause had been structured differently.' },
      { sentence:'If the parties ___ closing conditions, the deal ___ automatically.', answer:'hadn\'t agreed / would never have completed', wrong:['didn\'t agree / would never complete','hadn\'t agreed / would never complete','didn\'t agree / would never have completed'], explain:'Third conditional — closing conditions are never automatic, hence the hypothetical.' },
    ],
  },

  sentences: [
    { words:['a','clause','MAC','get-out-of-jail-free','isn\'t','card','a'], answer:'a MAC clause isn\'t a get-out-of-jail-free card', hint:'⚖️ What the lawyer tells TechNova\'s CFO' },
    { words:['closing','conditions','still','be','must','satisfied'], answer:'closing conditions must still be satisfied', hint:'📝 What happens between signing and closing' },
    { words:['breach','of','could','the','a','NDA','the','trigger','leak'], answer:'the leak could trigger a breach of the NDA', hint:'📰 The risk from the journalist\'s message' },
    { words:['obligation','good','a','faith','includes','the','earn-out'], answer:'the earn-out includes a good faith obligation', hint:'🤝 What protects Solvix\'s founders from sabotage' },
  ],

  word_builder: [
    { word:'diligence',  definition:'Careful investigation before making a commitment' },
    { word:'indemnity',  definition:'A promise to pay for a specific named loss' },
    { word:'warranty',   definition:'A promise that gives rise to a claim if untrue' },
    { word:'closing',    definition:'The moment a deal formally completes' },
    { word:'breach',     definition:'Failing to do what a contract requires' },
    { word:'earn-out',   definition:'Extra payment tied to future performance' },
  ],

  true_false: [
    { statement:'A MAC clause lets a buyer walk away from any deal simply because they\'ve changed their mind.', correct:false, reveal:'❌ FALSE. A MAC clause requires a genuinely serious, unforeseen event threatening the target\'s core business — not buyer\'s remorse.' },
    { statement:'Due diligence normally happens before a deal is signed, not after.', correct:true, reveal:'✅ TRUE. Due diligence is the investigation phase that happens before signing, so the buyer knows exactly what they are agreeing to buy.' },
    { statement:'An NDA can be legally enforced even if the deal ultimately falls through.', correct:true, reveal:'✅ TRUE. Confidentiality obligations under an NDA usually survive regardless of whether the deal actually closes.' },
    { statement:'Earn-outs mean the seller receives 100% of the purchase price immediately at closing.', correct:false, reveal:'❌ FALSE. With an earn-out, part of the price is deferred and depends on hitting agreed targets after the sale.' },
    { statement:'If a seller\'s warranties turn out to be false, the buyer may be able to claim compensation.', correct:true, reveal:'✅ TRUE. That is the entire purpose of warranties and representations.' },
    { statement:'Closing conditions are simply a formality and never actually stop a deal from happening.', correct:false, reveal:'❌ FALSE. Closing conditions are real legal requirements — if one isn\'t met, a signed deal can fail to complete.' },
    { statement:'A break fee is designed to discourage a party from abandoning a deal without good reason.', correct:true, reveal:'✅ TRUE. Break fees make an unjustified walkaway costly.' },
    { statement:'Good faith obligations in an earn-out can prevent a buyer from deliberately sabotaging performance targets.', correct:true, reveal:'✅ TRUE. Many earn-out clauses require the buyer to operate the business reasonably.' },
  ],
},

   'weekly-drop-issue-012': {
    id:    'weekly-drop-issue-012',
    title: "The Weekly Drop — Issue 012 — Learning Another Language Slows Brain Ageing, Scientists Say",
    level: 'All Levels',
    track: 'weekly-drop',
    emoji: '🧠',
    badge: 'Brain Booster',

    vocab: [
      { word:'multilingualism',   definition:'The ability to speak more than one language.',                                            example:'The Basque region has high levels of ___, with people speaking several languages.', distractors:['proficiency','connectivity','resilience'] },
      { word:'proficiency',       definition:'How skilled or able someone is at something, especially a language.',                     example:'Higher language ___ was linked to slower brain ageing.',                            distractors:['multilingualism','deteriorate','gradient'] },
      { word:'connectivity',      definition:'The way that different parts of the brain are linked together and communicate.',          example:'Scientists compared brain ___ against people\'s real age.',                          distractors:['proficiency','resilience','rule out'] },
      { word:'deteriorate',       definition:'To become worse or weaker over time.',                                                     example:'As we age, brain connectivity often ___.',                                          distractors:['gradient','connectivity','chronological age'] },
      { word:'resilience',        definition:'The ability to stay strong, recover, or keep working well despite difficulty or damage.',  example:'Other habits could also boost the brain\'s ___.',                                    distractors:['multilingualism','deteriorate','rule out'] },
      { word:'gradient',          definition:'A gradual scale of change, rather than a strict either/or category.',                      example:'Multilingual experience matters as a ___, not simply bilingual or not.',              distractors:['connectivity','proficiency','chronological age'] },
      { word:'rule out',          definition:'To say that something is definitely not a possible cause or explanation for a result.',    example:'Scientists could not ___ ___ other factors like lifestyle.',                          distractors:['deteriorate','gradient','resilience'] },
      { word:'chronological age', definition:'A person\'s actual age in years, counted from their date of birth.',                       example:'It doesn\'t matter what your ___ ___ is — brains can slow ageing at any point.',       distractors:['multilingualism','connectivity','proficiency'] },
    ],

    true_false: [
      { statement:'People who speak two languages have brains that appear about six years younger.', correct:true,  reveal:'✅ TRUE! The study found brains looked around six years younger in two-language speakers.' },
      { statement:'Speaking more languages makes the brain age faster.',                              correct:false, reveal:'❌ FALSE! It\'s the opposite — more languages, younger-looking brain.' },
      { statement:'Scientists studied the Basque region because many people there speak more than one language.', correct:true, reveal:'✅ TRUE! High levels of multilingualism made it an ideal study location.' },
      { statement:'Scientists used an MRI scanner to measure brain activity.',                         correct:false, reveal:'❌ FALSE! They used magnetoencephalography (MEG), not an MRI.' },
      { statement:'Every expert agrees speaking languages is definitely the only reason for a younger brain.', correct:false, reveal:'❌ FALSE! Professor Eef Hogervorst urged caution — other factors could play a role.' },
      { statement:'Four languages was linked to a bigger brain-age benefit than two.',                 correct:true,  reveal:'✅ TRUE! Four languages was linked to brains looking around 13 years younger.' },
    ],

    fix_mistakes: [
      { sentence:'"As we get older, the connectivity in our brains often <u>improves</u>, causing memory and speed of thought to decline."', hint:'If memory and speed of thought are declining, is connectivity getting better or worse?', opts:['improves → acquires','improves → deteriorates','improves → accelerates'], correct:1, fb:'DETERIORATES — brain connectivity gets worse with age, not better.' },
      { sentence:'"Higher language <u>deficiency</u> and earlier acquisition of a second language were linked to slower brain ageing."', hint:'Deficiency means lacking something. We want the opposite.', opts:['deficiency → proficiency','deficiency → fluency','deficiency → resilience'], correct:0, fb:'PROFICIENCY — skill in a language, the opposite of "deficiency" (lacking something).' },
      { sentence:'"Multilingual experience matters as a <u>deterioration</u>: depth and duration matter, not simply bilingual or not."', hint:'Which option means a scale of depth/degree?', opts:['deterioration → connectivity','deterioration → threshold','deterioration → gradient'], correct:2, fb:'GRADIENT — a scale of depth and degree, not a decline. Multilingualism matters as a spectrum, not a strict yes/no.' },
      { sentence:'"Researchers could not <u>acquire</u> the possible influence of other factors, such as lifestyle."', hint:'We want something similar to eliminate, exclude, remove...', opts:['acquire → confirm','acquire → rule out','acquire → gradient'], correct:1, fb:'RULE OUT — researchers could not eliminate other possible factors like lifestyle; "acquire" means to obtain, which doesn\'t fit.' },
    ],

    word_match: [
      { term:'multilingualism', def:'The ability to speak more than one language' },
      { term:'proficiency',     def:'How skilled or able someone is at a language' },
      { term:'connectivity',    def:'How different parts of the brain link and communicate' },
      { term:'deteriorate',     def:'To become worse or weaker over time' },
      { term:'resilience',      def:'The ability to stay strong or recover from difficulty' },
      { term:'gradient',        def:'A gradual scale of change, rather than a strict either/or' },
    ],

    language_guess: [
      { word:'Cerebro', clue:'(hint: sounds like "cerebral")', opts:['French','Spanish','German'], correct:1, fact:'🇪🇸 "Cerebro" is Spanish for brain.' },
      { word:'Gehirn',  clue:'(hint: think science class)',    opts:['German','Spanish','French'], correct:0, fact:'🇩🇪 "Gehirn" is German for brain.' },
      { word:'Cerveau', clue:'(hint: close cousin of "cerebro")', opts:['Spanish','German','French'], correct:2, fact:'🇫🇷 "Cerveau" is French for brain.' },
      { word:'Garuna',  clue:'(hint: won\'t look familiar at all)', opts:['Spanish','Basque','French'], correct:1, fact:'🏔️ "Garuna" is Basque for brain — Basque is a language isolate.' },
      { word:'Hola',    clue:'(hint: one of the first words every learner picks up)', opts:['German','French','Spanish'], correct:2, fact:'🇪🇸 "Hola" means hello in Spanish!' },
      { word:'Bonjour', clue:'(hint: literally means "good day")', opts:['French','Spanish','German'], correct:0, fact:'🇫🇷 "Bonjour" means hello in French!' },
    ],

    beat_clock: [
      { level:'h1', label:'🟢 Beginner',   q:'How many years younger did TWO-language brains look?', opts:['Six years','Ten years','Two years'], correct:0 },
      { level:'h1', label:'🟢 Beginner',   q:'The Basque Country spans Spain and which other country?', opts:['Portugal','France','Italy'], correct:1 },
      { level:'h1', label:'🟢 Beginner',   q:'How many languages gave the BIGGEST brain-age boost?', opts:['Two','Three','Four'], correct:2 },
      { level:'h2', label:'🟡 A2',         q:'What\'s Spanish for "brain"?', opts:['Cerebro','Gehirn','Cerveau'], correct:0 },
      { level:'h2', label:'🟡 A2',         q:'What\'s French for "hello"?', opts:['Hola','Bonjour','Hallo'], correct:1 },
      { level:'h3', label:'🔴 Upper Int',  q:'Basque is a language isolate — it isn\'t related to...', opts:['Only Spanish','Only French','Spanish, French OR English'], correct:2 },
      { level:'h3', label:'🔴 Upper Int',  q:'Who urged caution about the study\'s results?', opts:['Eef Hogervorst','Dr Lucia Amoruso','Chris Evans'], correct:0 },
      { level:'h4', label:'🏆 Advanced',   q:'What does "gradient" mean in this story?', opts:['A strict yes/no category','A gradual scale of depth and experience','A type of brain scan'], correct:1 },
      { level:'h4', label:'🏆 Advanced',   q:'Which word means "to get worse over time"?', opts:['Acquire','Resilience','Deteriorate'], correct:2 },
      { level:'h4', label:'🏆 Advanced',   q:'Speaking FOUR languages was linked to a brain looking how much younger?', opts:['6 years','13 years','7 years'], correct:1 },
    ],
  },

   'spot-fake-ai-ads-intermediate': {

    id:    'spot-fake-ai-ads-intermediate',
    title: 'How to Spot Fake AI Ads',
    level: 'Intermediate',
    track: 'intermediate',
    emoji: '🕵️',
    badge: 'Scam Spotter',

    // ── VOCAB ────────────────────────────────────────────────
    vocab: [
      { word:'aggressively',         definition:'In a forceful, pushy way',                          example:'The mug was ___ advertised online with fake discounts.',                distractors:['legit','compromised','slip through'] },
      { word:'fell for it',          definition:'Believed something false',                           example:'Many users ___ ___ ___ and bought the fake product.',                    distractors:['slipped through it','ruled it out','compromised it'] },
      { word:'legit',                definition:'Genuine and trustworthy (informal)',                 example:'How can you tell what\u2019s ___ and what isn\u2019t?',                    distractors:['aggressive','compromised','malware'] },
      { word:'malware',              definition:'Harmful software that damages devices',              example:'The link can download ___ before you even enter your card details.',     distractors:['legit','too good to be true','fell for it'] },
      { word:'reverse image search', definition:'Searching the web using a picture, not words',       example:'A ___ ___ ___ showed the same photo on five different websites.',         distractors:['gray market','platform reporting','cost basis'] },
      { word:'compromised',          definition:'Stolen, hacked, or exposed',                          example:'___ card details often get resold online.',                              distractors:['aggressive','legit','slip through'] },
      { word:'slip through',         definition:'Pass by unnoticed',                                   example:'Some fake ads ___ ___ the platform\u2019s filters.',                      distractors:['fall for it','rule out','compromise'] },
      { word:'too good to be true',  definition:'So great it\u2019s probably fake',                    example:'If it sounds ___ ___ ___ ___ ___, it probably is.',                       distractors:['legit and compromised','aggressively priced','slipped through twice'] },
    ],

    // ── GRAMMAR 1: Passive Voice ─────────────────────────────
    grammar: {
      topic: 'Passive Voice — present and past passive in tech/scam reporting',
      rule:  'Present passive: is/are + past participle. Past passive: was/were + past participle. Modal passive: can/could + be + past participle. Used constantly in reporting on scams and technology — the focus is on what happened, not who did it.',
      exercises: [
        {
          sentence: 'Both the mug and the model in the ad ___ using AI.',
          answer:   'were created',
          wrong:    ['created', 'are created', 'has created'],
          explain:  'Past passive: were + past participle. Both nouns are plural, so "were" — not "was".',
        },
        {
          sentence: 'Malware ___ onto a device before any payment details are even entered.',
          answer:   'can be downloaded',
          wrong:    ['can download', 'downloads', 'was downloading'],
          explain:  'Modal passive: can + be + past participle. The device receives the action.',
        },
        {
          sentence: 'The fake listing ___ down after enough users reported it.',
          answer:   'was taken',
          wrong:    ['took', 'has taken', 'is taking'],
          explain:  'Past passive with phrasal verb "take down": was + past participle.',
        },
        {
          sentence: 'These days, realistic fake ads ___ using nothing more than a text prompt.',
          answer:   'are generated',
          wrong:    ['generate', 'generated', 'have generate'],
          explain:  'Present passive for a general, ongoing truth about how these ads are made now.',
        },
      ],
    },

    // ── GRAMMAR 2: Zero Conditional ──────────────────────────
    grammar2: {
      topic: 'Zero Conditional — general truths and warnings',
      rule:  'Zero conditional: If + present simple, present simple. Used for general truths, rules and warnings that are always true. "If it sounds too good to be true, it probably is." Very common in safety and consumer advice.',
      exercises: [
        {
          sentence: 'If an offer ___ too good to be true, it usually ___ fake.',
          answer:   'sounds / is',
          wrong:    ['sounded / was', 'will sound / will be', 'sounds / was'],
          explain:  'Zero conditional: present simple in both clauses for a general rule that is always true.',
        },
        {
          sentence: 'If you ___ your card details on an unfamiliar site, you ___ the risk of fraud.',
          answer:   'enter / increase',
          wrong:    ['entered / increased', 'will enter / will increase', 'enter / increased'],
          explain:  'Zero conditional: both verbs stay in present simple — a general consequence, not a one-off prediction.',
        },
        {
          sentence: 'If the comments ___ turned off or full of bot-like replies, that usually ___ a red flag.',
          answer:   'are / means',
          wrong:    ['were / meant', 'will be / will mean', 'are / meant'],
          explain:  'Zero conditional for a general warning sign — always true, not a specific future event.',
        },
        {
          sentence: 'If a reverse image search ___ the same product on five different sites, the ad ___ likely a scam.',
          answer:   'shows / is',
          wrong:    ['showed / was', 'will show / will be', 'shows / was'],
          explain:  'Zero conditional: a reliable, repeatable test — present simple throughout.',
        },
      ],
    },

    // ── SENTENCE BUILDER ────────────────────────────────────
    sentences: [
      {
        words:  ['were', 'Both', 'the', 'mug', 'and', 'the', 'model', 'created', 'using', 'AI'],
        answer: 'Both the mug and the model were created using AI',
        hint:   '🎭 What was actually fake about the coffee mug ad?',
      },
      {
        words:  ['too', 'it', 'sounds', 'good', 'to', 'be', 'true', 'If'],
        answer: 'If it sounds too good to be true',
        hint:   '🚩 The first half of the video\u2019s golden rule',
      },
      {
        words:  ['moderation', 'automated', 'through', 'ads', 'slip', 'systems', 'often', 'Fake'],
        answer: 'Fake ads often slip through automated moderation systems',
        hint:   '🤖 Why do platforms miss so many fake ads?',
      },
      {
        words:  ['image', 'a', 'reveals', 'search', 'reverse', 'the', 'scam'],
        answer: 'a reverse image search reveals the scam',
        hint:   '🔍 What simple first step can expose a fake product photo?',
      },
    ],

    // ── WORD BUILDER ────────────────────────────────────────
    word_builder: [
      { word:'malware',      definition:'Harmful software that damages devices' },
      { word:'compromised',  definition:'Stolen, hacked, or exposed' },
      { word:'legit',        definition:'Genuine and trustworthy (informal)' },
      { word:'aggressively', definition:'In a forceful, pushy way' },
      { word:'scam',         definition:'A dishonest scheme to trick people out of money' },
    ],

    // ── TRUE / FALSE ─────────────────────────────────────────
    true_false: [
      { statement:'The coffee mug shown in the ad was a real product.',                                                    correct:false, reveal:'❌ FALSE! Both the mug AND the model in the ad were created using AI — neither one was real.' },
      { statement:'A fake ad link can download malware before you even enter your card details.',                         correct:true,  reveal:'✅ TRUE! Malware can be downloaded onto your device before you upload any payment information at all.' },
      { statement:'Amazon removes every fake AI-generated listing within 24 hours.',                                       correct:false, reveal:'❌ FALSE! These listings can stay up for weeks or months, and scammers just make a new one once it\u2019s taken down.' },
      { statement:'Modern AI video tools can now create a realistic fake ad from a single prompt.',                        correct:true,  reveal:'✅ TRUE! The video mentions a famous IKEA-style ad created with just one single prompt.' },
      { statement:'A reverse image search can reveal the same product being sold on several sites at different prices.',  correct:true,  reveal:'✅ TRUE! That\u2019s exactly what happened with the coffee mug — the same design turned up on multiple platforms.' },
      { statement:'Experts say social media platforms catch and block every fake ad before users ever see it.',           correct:false, reveal:'❌ FALSE! Many fake ads slip through automated moderation — platforms often only react after users report them.' },
      { statement:'A turned-off comments section or lots of bot-like comments can be a warning sign.',                     correct:true,  reveal:'✅ TRUE! The video lists this as one of the clearest red flags to watch for.' },
    ],

  },

   'audit-file-tax': {

    // ── IDENTITY ─────────────────────────────────────────────
    id:    'audit-file-tax',
    title: 'The Audit File',
    level: 'Tax English',
    track: 'tax',
    emoji: '🗂️',
    badge: 'Audit Ace',

    // ── VOCAB ────────────────────────────────────────────────
    vocab: [
      {
        word:        'audit order',
        definition:  'The official notice from the tax office stating that an audit will take place, and which years and taxes it covers',
        example:     'Stefan received an ___ ___ stating the tax office would review the last three years.',
        distractors: ['audit report', 'closing meeting', 'plausibility check'],
      },
      {
        word:        'retention obligation',
        definition:  'The legal requirement to keep certain business records for a set number of years so they are available if audited',
        example:     'Germany\'s ___ ___ typically requires records to be kept for six to ten years.',
        distractors: ['sampling method', 'voluntary disclosure', 'additional assessment'],
      },
      {
        word:        'closing meeting',
        definition:  'The final meeting between the auditor and the taxpayer to discuss findings before the official report is written',
        example:     'Anja wanted to skip the ___ ___ and just receive the report by post.',
        distractors: ['audit order', 'subject to subsequent review', 'related-party transaction'],
      },
      {
        word:        'additional assessment',
        definition:  'Extra tax found to be owed as a direct result of an audit\'s findings',
        example:     'The audit resulted in an ___ ___ for previously undeclared profit.',
        distractors: ['retention obligation', 'plausibility check', 'audit report'],
      },
      {
        word:        'sampling method',
        definition:  'Reviewing a representative sample of transactions rather than checking every single one individually',
        example:     'Markus worried the auditor would check every receipt, but a ___ ___ is more common.',
        distractors: ['closing meeting', 'voluntary disclosure', 'subject to subsequent review'],
      },
      {
        word:        'voluntary disclosure',
        definition:  'Proactively informing the tax office of an error before they discover it themselves — often reduces or removes penalties',
        example:     'Lena made a ___ ___ about an old underpayment before the audit began.',
        distractors: ['audit order', 'additional assessment', 'related-party transaction'],
      },
      {
        word:        'audit report',
        definition:  'The official written document summarising everything the auditor found during the audit',
        example:     'The ___ ___ is written after the closing meeting, not instead of it.',
        distractors: ['sampling method', 'retention obligation', 'closing meeting'],
      },
      {
        word:        'subject to subsequent review',
        definition:  'Describes a tax assessment that is not yet final and could still be changed later',
        example:     'A status of ___ ___ ___ ___ means the case isn\'t closed yet.',
        distractors: ['audit order', 'plausibility check', 'sampling method'],
      },
      {
        word:        'plausibility check',
        definition:  'A check comparing declared figures against each other, or against expectations, to see if they logically make sense',
        example:     'The inspector ran a ___ ___ comparing till receipts against bank deposits.',
        distractors: ['additional assessment', 'audit report', 'voluntary disclosure'],
      },
      {
        word:        'related-party transaction',
        definition:  'A business deal between connected parties — like family members or sister companies — which typically gets extra audit scrutiny',
        example:     'A deal between the bakery owner and their brother-landlord is a ___-___ ___.',
        distractors: ['retention obligation', 'closing meeting', 'audit order'],
      },
    ],

    // ── GRAMMAR 1: Passive Voice ──────────────────────────────
    grammar: {
      topic: 'Passive Voice in audit and compliance documentation',
      rule:  'In audit reports and tax advice, passive voice (is/are/was/were + past participle) focuses on what happened rather than who did it. "The report was written." "Records are kept for six years." "Findings were discussed at the closing meeting."',
      exercises: [
        {
          sentence: 'The audit report ___ after the closing meeting, not before it.',
          answer:   'is written',
          wrong:    ['writes', 'was writing', 'has write'],
          explain:  'Present passive: is + past participle. The report is the subject receiving the action.',
        },
        {
          sentence: 'Business records ___ for several years under the retention obligation.',
          answer:   'must be kept',
          wrong:    ['must keep', 'are keeping', 'have kept'],
          explain:  'Modal passive: must + be + past participle. The records receive the obligation.',
        },
        {
          sentence: 'Stefan\'s till receipts ___ against his bank deposits during the plausibility check.',
          answer:   'were compared',
          wrong:    ['compared', 'are comparing', 'have compared'],
          explain:  'Past passive: were + past participle. A completed step of the audit.',
        },
        {
          sentence: 'An assessment marked "subject to subsequent review" ___ later if new facts emerge.',
          answer:   'can still be changed',
          wrong:    ['can still change', 'still changes', 'was still changing'],
          explain:  'Modal passive: can + be + past participle. The assessment receives the possible action.',
        },
      ],
    },

    // ── GRAMMAR 2: Modals of obligation and possibility ───────
    grammar2: {
      topic: 'Modal verbs — obligation and possibility in tax advice',
      rule:  'MUST / HAVE TO express legal obligation. MIGHT / COULD express a real possibility without certainty. Tax advisors use these constantly: "You must keep records for six years." "This could reduce your penalty." "You don\'t have to attend, but it is strongly advised."',
      exercises: [
        {
          sentence: 'Stefan ___ keep his business records for several years — it is a legal duty.',
          answer:   'has to',
          wrong:    ['can', 'might', 'used to'],
          explain:  '"Has to" expresses a real legal obligation, not just a possibility.',
        },
        {
          sentence: 'A voluntary disclosure ___ significantly reduce the penalties involved.',
          answer:   'can',
          wrong:    ['must', 'has to', 'is'],
          explain:  '"Can" expresses a realistic, likely benefit — not a guarantee, but not a strict rule either.',
        },
        {
          sentence: 'Anja ___ skip the closing meeting, but she would lose the chance to challenge findings.',
          answer:   'could',
          wrong:    ['must', 'has to', "can't"],
          explain:  '"Could" expresses a technical possibility, even though it is not advisable.',
        },
        {
          sentence: 'An auditor ___ check every single transaction — sampling is far more common.',
          answer:   "doesn't have to",
          wrong:    ["mustn't", "can't", 'shouldn\'t'],
          explain:  '"Doesn\'t have to" means no obligation, not forbidden — "mustn\'t" would be too strong here.',
        },
      ],
    },

    // ── SENTENCE BUILDER ──────────────────────────────────────
    sentences: [
      {
        words:  ['for', 'must', 'kept', 'be', 'records', 'years', 'several'],
        answer: 'records must be kept for several years',
        hint:   '🗂️ What does the retention obligation require?',
      },
      {
        words:  ['the', 'the', 'report', 'closing', 'meeting', 'before', 'written', 'is'],
        answer: 'the report is written before the closing meeting',
        hint:   '📝 What comes first — the meeting or the report? (careful!)',
      },
      {
        words:  ['a', 'method', 'sampling', 'is', 'common', 'very'],
        answer: 'a sampling method is very common',
        hint:   '🔍 How do auditors usually review transactions?',
      },
      {
        words:  ['can', 'penalties', 'reduce', 'disclosure', 'a', 'voluntary'],
        answer: 'a voluntary disclosure can reduce penalties',
        hint:   '🙋 What is the benefit of coming forward early?',
      },
    ],

    // ── WORD BUILDER ──────────────────────────────────────────
    word_builder: [
      { word:'retention',   definition:'Keeping something — here, business records' },
      { word:'disclosure',  definition:'Coming forward and revealing information' },
      { word:'assessment',  definition:'An official calculation of tax owed' },
      { word:'plausibility',definition:'Whether figures logically make sense together' },
      { word:'sampling',    definition:'Checking a representative selection, not everything' },
      { word:'subsequent',  definition:'Happening after — later in time' },
    ],

    // ── TRUE / FALSE ───────────────────────────────────────────
    true_false: [
      { statement:'Business records only need to be kept for about one year after filing.', correct:false, reveal:'❌ MYTH. The retention obligation typically runs for six to ten years, not one — that\'s exactly why boxes of old receipts matter.' },
      { statement:'Auditors often check a representative sample of transactions rather than every single one.', correct:true, reveal:'✅ TRUE! Sampling is a normal, efficient way to review records — though anything unusual can still get pulled for closer inspection.' },
      { statement:'Coming forward with an old mistake before it\'s discovered can reduce the penalties involved.', correct:true, reveal:'✅ TRUE! That\'s a voluntary disclosure — acting first, before the tax office finds it themselves, generally works in your favour.' },
      { statement:'Extra tax found during an audit is officially called a "related-party transaction."', correct:false, reveal:'❌ MYTH. That extra tax is called an additional assessment. A related-party transaction is something completely different — a deal between connected parties.' },
      { statement:'A plausibility check compares figures to see if they logically make sense together.', correct:true, reveal:'✅ TRUE! It\'s a common technique — for example, comparing declared income against typical living costs or cash flow.' },
      { statement:'Deals between family members or connected companies get no extra scrutiny during an audit.', correct:false, reveal:'❌ MYTH. Related-party transactions typically attract closer attention, precisely because the parties involved aren\'t independent of each other.' },
      { statement:'The audit report is really just a friendly verbal chat, with no written record at all.', correct:false, reveal:'❌ MYTH. The audit report is a formal written document summarising every finding — very much on paper, not just a conversation.' },
      { statement:'An assessment marked "subject to subsequent review" can still be changed later.', correct:true, reveal:'✅ TRUE! That status means the case isn\'t closed yet — it can still be revisited and adjusted down the line.' },
    ],

  },

   'the-odyssey-2026-advanced': {

    id:    'the-odyssey-2026-advanced',
    title: "The Odyssey (2026): Nolan's Epic Homecoming",
    level: 'Advanced',
    track: 'intermediate',
    emoji: '🏛️',
    badge: 'Epic Scholar',

    vocab: [
      { word:'epic',         definition:'A grand-scale work recounting heroic deeds', example:"Homer's original is one of the founding ___s of Western literature.", distractors:['adaptation','auteur','sprawling'] },
      { word:'adaptation',   definition:'A reworking of an existing text into a new medium', example:"This is Nolan's first ___ of an existing literary work.", distractors:['anachronism','epic','xenia'] },
      { word:'visceral',     definition:'Felt in a deep, instinctive, physical way', example:'Critics called the battle sequences ___ and overwhelming.', distractors:['steadfast','colossal','auteur'] },
      { word:'colossal',     definition:'Extraordinarily large in scale or degree', example:"Even by Nolan's standards, the production is ___.", distractors:['visceral','sprawling','hubris'] },
      { word:'steadfast',    definition:'Resolutely firm and unwavering', example:'Penelope is portrayed as ___, refusing every suitor.', distractors:['hubris','xenia','anachronism'] },
      { word:'hubris',       definition:'Excessive pride, especially toward fate or the gods', example:"Odysseus's ___ is what draws Poseidon's wrath.", distractors:['steadfast','auteur','epic'] },
      { word:'auteur',       definition:'A director whose personal vision defines their films', example:"Nolan is often held up as cinema's ultimate ___.", distractors:['adaptation','colossal','xenia'] },
      { word:'anachronism',  definition:'Something out of place in its historical setting', example:'Critics flagged several ___s in the costume design.', distractors:['epic','visceral','sprawling'] },
      { word:'xenia',        definition:'The ancient Greek custom of hospitality to strangers', example:'Violating ___ is treated as a crime against the gods.', distractors:['hubris','auteur','adaptation'] },
      { word:'sprawling',    definition:'Extending irregularly over a wide, expansive scope', example:'The ___ narrative spans six countries in production alone.', distractors:['colossal','visceral','steadfast'] },
    ],

    grammar: {
      topic: 'Inversion, cleft sentences and the subjunctive — advanced structures',
      rule:  'After negative adverbials ("Not since..."), invert the auxiliary and subject. Cleft sentences ("It was X that...") use "that", not "which/who". After verbs like "insist" or "demand" in a formal register, use the bare subjunctive: "insist that it be judged", not "is judged".',
      exercises: [
        { sentence:'Not since Oppenheimer ___ Nolan attempted anything on this scale.', answer:'has', wrong:['does','did','have'], explain:'Inversion after a negative adverbial: "Not since... has Nolan attempted...".' },
        { sentence:'It was the accents, not the mythology, ___ sparked the fiercest backlash.', answer:'that', wrong:['which','who','what'], explain:'Cleft sentences with "It was X that..." require "that", not "which/who/what".' },
        { sentence:"Critics insist that the film's ambition ___ judged on its own terms.", answer:'be', wrong:['is','was','will be'], explain:'After "insist that" in formal register, use the bare subjunctive: "be judged".' },
        { sentence:'Shot entirely on IMAX film, The Odyssey ___ a genuine cinematic first.', answer:'marks', wrong:['marked','was marking','has marked'], explain:'The subject after the participle phrase must be the one doing the "marking" — The Odyssey, not critics — avoiding a dangling participle.' },
      ],
    },

    grammar2: {
      topic: 'Journalistic and critical register',
      rule:  'Formal critical writing favours clean, direct verb phrases over clunky nominalisations. "Drew criticism" reads better than "was a thing people were critical about". Hedging phrases like "would argue" and general-truth present simple ("is one of the closest...") are typical of critical register.',
      exercises: [
        { sentence:'The choice of American accents ___ widespread criticism online.', answer:'drew', wrong:['was drew','has draw','were drawing'], explain:'Clean past simple for journalistic register: "drew criticism".' },
        { sentence:'While the accents are unconventional, they ___ a global audience to connect more easily.', answer:'allow', wrong:['are allowing','allowed','will have allowed'], explain:'Present simple for a general ongoing effect.' },
        { sentence:'Some critics ___ that performance matters more than accent accuracy.', answer:'would argue', wrong:['will argue','argue','argued'], explain:'"Would argue" is a typical hedge in critical/argumentative writing.' },
        { sentence:'Arguably, hip-hop ___ one of the closest modern equivalents to oral storytelling.', answer:'is', wrong:['was','has been','would be'], explain:'General truth-claims in critical writing use present simple.' },
      ],
    },

    sentences: [
      { words:['entirely','shot','IMAX','on','was','film','The','Odyssey'], answer:'The Odyssey was shot entirely on IMAX film', hint:'🎞️ What is unique about how it was filmed?' },
      { words:['budget','of','around','had','a','$250','million','film','The'], answer:'The film had a budget of around $250 million', hint:'💰 How expensive was the production?' },
      { words:['chose','accents','American','Nolan','the','for','cast'], answer:'Nolan chose American accents for the cast', hint:'🗣️ What sparked the online debate?' },
      { words:['plays','Athena','goddess','Zendaya','the'], answer:'Zendaya plays the goddess Athena', hint:'⚡ Who joined the cast as a Greek deity?' },
    ],

    word_builder: [
      { word:'hubris',      definition:'Excessive pride, especially toward fate or the gods' },
      { word:'auteur',      definition:'A director whose personal vision defines their films' },
      { word:'xenia',       definition:'The ancient Greek custom of hospitality to strangers' },
      { word:'colossal',    definition:'Extraordinarily large in scale or degree' },
      { word:'visceral',    definition:'Felt in a deep, instinctive, physical way' },
      { word:'sprawling',   definition:'Extending irregularly over a wide, expansive scope' },
    ],

    true_false: [
      { statement:'The Odyssey is the first narrative feature ever shot entirely on IMAX 70mm film.', correct:true,  reveal:'✅ TRUE! Cinematographer Hoyte van Hoytema and Nolan shot the whole film on IMAX 70mm cameras — a first for a narrative feature.' },
      { statement:'The film had a modest budget of under $50 million.', correct:false, reveal:'❌ FALSE! With an estimated budget of around $250 million, it is one of the most expensive productions of Nolan\'s career.' },
      { statement:'The cast speaks in authentic Ancient Greek throughout the film.', correct:false, reveal:'❌ FALSE! Nolan chose American accents for the cast — a decision that sparked considerable online debate ahead of release.' },
      { statement:'Matt Damon changed his diet and grew a year-long beard to prepare for the role.', correct:true,  reveal:'✅ TRUE! Damon cut gluten, dropped to 167 lbs, and grew out real facial hair at Nolan\'s request for authenticity.' },
      { statement:'The film runs for under two hours.', correct:false, reveal:'❌ FALSE! At 2 hours 52 minutes, it is a genuine epic in runtime as well as scale.' },
      { statement:'Zendaya plays the goddess Athena in the film.', correct:true,  reveal:'✅ TRUE! Zendaya joins the ensemble as Athena, goddess of wisdom and strategy.' },
      { statement:'Travis Scott was cast to draw a parallel between rap and ancient oral poetry.', correct:true,  reveal:'✅ TRUE! Nolan explained he cast the rapper as a bard specifically to connect hip-hop with the oral tradition that carried Homer\'s epic for centuries.' },
    ],

  },

   'weekly-drop-issue-014': {
    id:    'weekly-drop-issue-014',
    title: "The Weekly Drop — Issue 014 — Are Germany's Mini-Jobs Being Scrapped?",
    level: 'All Levels',
    track: 'weekly-drop',
    emoji: '💼',
    badge: 'Minijob Insider',

    vocab: [
      { word:'scrap',         definition:'To officially cancel or get rid of a plan or system.',                          example:'The government wants to ___ the special tax status of mini-jobs.',            distractors:['bridge','threshold','coalition'] },
      { word:'threshold',     definition:'The amount or level at which something changes.',                                example:'The earnings ___ is set at €603 a month.',                                     distractors:['hurdle','staffing gap','flat-rate tax'] },
      { word:'tax-free',      definition:'Not taxed — you keep the full amount you earn.',                                 example:'Workers can earn up to €603 a month completely ___.',                          distractors:['flat-rate tax','scrap','coalition'] },
      { word:'flat-rate tax', definition:'A fixed tax rate that stays the same no matter how much you earn.',              example:'Employers can legally pass a ___ onto the worker\'s pay.',                     distractors:['tax-free','threshold','bridge'] },
      { word:'staffing gap',  definition:'A shortage of workers, especially during busy periods.',                         example:'Shops use mini-jobbers to cover a ___ during busy hours.',                     distractors:['hurdle','coalition','tax-free'] },
      { word:'bridge',        definition:'Something that helps you move smoothly from one stage to the next.',             example:'Mini-jobs were meant to be a ___ into full employment.',                       distractors:['hurdle','threshold','flat-rate tax'] },
      { word:'hurdle',        definition:'An obstacle that makes something harder to achieve.',                            example:'Critics say the system has become a ___ instead.',                            distractors:['bridge','staffing gap','scrap'] },
      { word:'coalition',     definition:'A government formed by two or more political parties working together.',        example:'Germany\'s governing ___ wants to pass the reform by the end of 2026.',        distractors:['threshold','staffing gap','tax-free'] },
    ],

    true_false: [
      { statement:'Mini-jobs let you earn up to €603 a month completely tax-free.',                           correct:true,  reveal:'✅ TRUE! €603 a month is the current tax-free limit — employees pay no tax and no social security contributions on it.' },
      { statement:'Most mini-jobbers use it as their very first step into a career.',                          correct:false, reveal:'❌ MYTH. Only around 5% use it as a way into the job market — most already have another job or are students, trainees, or retirees.' },
      { statement:'The government\'s pension reform plan wants to keep mini-jobs exactly as they are.',        correct:false, reveal:'❌ MYTH. The plan is to end the special tax-free status for most workers — the opposite of keeping things the same.' },
      { statement:'Retail and hospitality businesses rely heavily on mini-jobbers to fill staffing gaps.',     correct:true,  reveal:'✅ TRUE! Most mini-jobs are in shops and cafés/restaurants, covering busy hours like weekends and rushes.' },
      { statement:'Students are expected to lose their mini-job tax break under the new plan.',                correct:false, reveal:'❌ MYTH. Students are the one group expected to keep their tax-free status — everyone else could see it end.' },
      { statement:'More than half of mini-jobbers already have another job with full social insurance.',      correct:true,  reveal:'✅ TRUE! Most people use the mini-job as extra tax-free income on top of a regular, insured job.' },
    ],

   

     // ── SENTENCE BUILDER ──────────────────────────────────────
  

    sentences: [
      { words:['half','of','mini-jobbers','More','than','already','have','another','insured','job'], answer:'More than half of mini-jobbers already have another insured job', hint:'💼 What do most mini-jobbers already have?' },
      { words:['second','Every','company','in','Germany','employs','workers','a','in','mini-job'],     answer:'Every second company in Germany employs workers in a mini-job',   hint:'🏪 How common is it for firms to hire mini-jobbers?' },
      { words:['coalition','wants','The','to','pass','the','pension','reform','by','the','end','of','2026'], answer:'The coalition wants to pass the pension reform by the end of 2026', hint:'🏛️ What is the government\'s timeline?' },
    ],
  },

   'influencer-exodus-tax': {

    id:    'influencer-exodus-tax',
    title: 'The Influencer Exodus',
    level: 'Tax English',
    track: 'tax',
    emoji: '📱',
    badge: 'Creator Tax Expert',

    // ── VOCAB ────────────────────────────────────────────────
    vocab: [
      {
        word:        'exit tax',
        definition:  'A tax charged when someone moves their tax residency abroad, on the unrealised value already built up in their business — even though nothing has actually been sold.',
        example:     "Nina's manager didn't mention that an ___ ___ could still apply once her tax residency actually changes.",
        distractors: ['earn-out', 'withholding tax', 'trade tax'],
      },
      {
        word:        'earn-out',
        definition:  "Part of a sale price that's only paid later, once the business hits agreed targets — often used when a buyer worries the seller's departure could hurt performance.",
        example:     "The buyer's lawyer wants half of Jonas's €400k paid as an ___ over two years.",
        distractors: ['exit tax', 'benefit in kind', 'asset deal'],
      },
      {
        word:        'IP licensing structure',
        definition:  "A separate company set up to hold a brand's trademark or image rights, which can then license them back — making an otherwise personality-tied business easier to sell or pass on.",
        example:     'Jonas was asked whether he\'d considered moving his brand name into an ___ ___ ___.',
        distractors: ['trade tax', 'VAT registration threshold', '183-day rule'],
      },
      {
        word:        'benefit in kind',
        definition:  "The taxable value of something received instead of cash — like a free hotel stay or free products — usually assessed at its normal market price, not what it cost the giver.",
        example:     "Priya's €900 gifting box counts as a ___ ___ ___, even without an invoice.",
        distractors: ['earn-out', 'withholding tax', 'exit tax'],
      },
      {
        word:        'trade tax',
        definition:  'A tax on commercial business activity (in Germany, Gewerbesteuer), separate from income tax — whether a creator owes it often depends on how their activity is classified.',
        example:     "Felix's accountant warned he might now owe ___ ___ on top of income tax.",
        distractors: ['exit tax', 'IP licensing structure', 'One-Stop-Shop scheme'],
      },
      {
        word:        'VAT registration threshold',
        definition:  "The revenue level below which a small business doesn't have to charge VAT at all — useful for creators just starting out, but easy to accidentally cross.",
        example:     'Below the ___ ___ ___, a small creator business needn\'t charge VAT.',
        distractors: ['183-day rule', 'benefit in kind', 'asset deal'],
      },
      {
        word:        'withholding tax',
        definition:  'Tax that a payer deducts and sends directly to the tax office before paying the rest to you — common on cross-border sponsorship and licensing payments.',
        example:     "Grace's US sponsorship payment arrived with ___ ___ already deducted.",
        distractors: ['exit tax', 'trade tax', 'earn-out'],
      },
      {
        word:        'One Stop Shop',
        definition:  'An EU system that lets a business report VAT on cross-border digital sales (like online courses) through a single return, instead of registering in every country.',
        example:     'The ___ ___ ___ scheme means Tomasz files one VAT return, not one per country.',
        distractors: ['IP licensing structure', 'VAT registration threshold', 'asset deal'],
      },
      {
        word:        'asset deal',
        definition:  'A sale structured around specific assets, contracts, and rights — rather than the company itself — often chosen when a buyer wants to leave certain risks or liabilities behind.',
        example:     "Frida's buyer wants to structure the purchase as an ___ ___, not a share purchase.",
        distractors: ['earn-out', 'benefit in kind', 'One-Stop-Shop scheme'],
      },
      {
        word:        '183 day rule',
        definition:  'A common test for tax residency — spend too long in a country within a year, and you may be treated as tax resident there, regardless of your passport.',
        example:     "Nina's employer thinks they are safe under the ___ ___ ___, but secondary ties can still trigger residency.",
        distractors: ['trade tax', 'VAT registration threshold', 'IP licensing structure'],
      },
    ],

    // ── GRAMMAR 1 ──────────────────────────────────────────────
    grammar: {
      topic: 'Modal verbs of possibility — might / could / can in tax advice',
      rule:  'CAN expresses a real possibility or established rule. COULD expresses something that\'s possible but not certain. MIGHT expresses a weaker, more tentative possibility. Tax advisors use these constantly when a client\'s situation is genuinely uncertain.',
      exercises: [
        { sentence:'An exit tax ___ still apply even if Nina spends fewer than 183 days in Germany.', answer:'can', wrong:['must', 'will always', "can't"], explain:'"Can" expresses a genuine, established possibility — not a certainty, but a real risk worth flagging.' },
        { sentence:'Hiring staff and scaling up ___ tip a creator\'s activity toward "commercial" for trade tax.', answer:'can', wrong:['must', "mustn't", 'never'], explain:'"Can" — it\'s a real possibility, not automatic either way.' },
        { sentence:'Felix ___ owe trade tax depending on how his activity gets classified.', answer:'might', wrong:['will certainly', "can't possibly", 'must always'], explain:'"Might" signals genuine uncertainty — classification isn\'t automatic.' },
        { sentence:'Keeping an apartment she regularly returns to ___ complicate Nina\'s residency status.', answer:'could', wrong:['must', "can't", 'will never'], explain:'"Could" expresses a real but not guaranteed complication.' },
      ],
    },

    // ── GRAMMAR 2 ──────────────────────────────────────────────
    grammar2: {
      topic: 'Passive Voice in tax and deal documentation',
      rule:  'In tax and deal advice, passive voice (is/are/was/were + past participle) shifts focus onto what happens to the money, asset, or income — rather than who acts. "Tax is deducted." "The price is paid over two years." Very common when describing rules and mechanisms.',
      exercises: [
        { sentence:'Withholding tax ___ before the rest of the payment reaches the creator.', answer:'is deducted', wrong:['deducts', 'was deducting', 'has deduct'], explain:'Present passive: is + past participle. The payment receives the action of deduction.' },
        { sentence:'Under an earn-out, part of the price ___ later, based on performance.', answer:'is paid', wrong:['pays', 'was paying', 'has paid'], explain:'Present passive describing a standard deal mechanism.' },
        { sentence:'A benefit in kind ___ at its normal market value, not its cost to the brand.', answer:'is taxed', wrong:['taxes', 'was taxing', 'has taxed'], explain:'Present passive for a general tax rule — the gift receives the action of being taxed.' },
        { sentence:'Under the One-Stop-Shop scheme, VAT ___ through a single EU-wide return.', answer:'is reported', wrong:['reports', 'was reporting', 'has report'], explain:'Present passive: is + past participle, describing how the scheme functions.' },
      ],
    },

    // ── SENTENCE BUILDER ──────────────────────────────────────
    sentences: [
      { words:['is','value','a','at','its','benefit','kind','taxed','in','market'], answer:'a benefit in kind is taxed at its market value', hint:'🎁 How is a gifted product taxed?' },
      { words:['part','later','an','of','the','price','pays','earn-out'], answer:'an earn-out pays part of the price later', hint:'🤝 How does an earn-out structure a sale?' },
      { words:['can','tax','residency','complicate','ties','strong'], answer:'strong ties can complicate tax residency', hint:'🌍 What can make the 183-day rule not so simple?' },
      { words:['is','deducted','tax','before','reaches','you','withholding','it'], answer:'withholding tax is deducted before it reaches you', hint:'💶 What happens to cross-border payments?' },
    ],

    // ── WORD BUILDER ────────────────────────────────────────
    word_builder: [
      { word:'residency',   definition:'The country where someone is treated as living for tax purposes' },
      { word:'withholding', definition:'Deducting tax from a payment before it reaches you' },
      { word:'licensing',   definition:'Granting the right to use something, like a brand or trademark' },
      { word:'threshold',   definition:'The level at which a new rule or tax obligation kicks in' },
      { word:'commercial',  definition:'Related to trade or business activity, not just personal work' },
      { word:'classification', definition:'How an activity is categorised for tax purposes' },
    ],

    // ── TRUE / FALSE ─────────────────────────────────────────
    true_false: [
      { statement:'An earn-out means the full sale price is always paid immediately.', correct:false, reveal:'❌ FALSE. An earn-out is the opposite — part of the price is deliberately paid later, once the business hits agreed targets, precisely because it isn\'t paid all at once.' },
      { statement:'Moving a personal brand into its own company can make a personality-tied business easier to sell.', correct:true, reveal:'✅ TRUE. An IP licensing structure separates the brand and its rights from the individual, which reduces a buyer\'s risk if the creator ever leaves.' },
      { statement:'A benefit in kind is only taxable if the creator receives actual cash.', correct:false, reveal:'❌ FALSE. A benefit in kind is taxed at its normal market value precisely because no cash changed hands — that\'s the whole point of the concept.' },
      { statement:'Hiring staff or scaling up can sometimes tip a creator\'s activity from freelance into commercial for trade tax purposes.', correct:true, reveal:'✅ TRUE. Classification isn\'t fixed — growth, staff, and how the work is organised can all shift how it\'s treated, and trade tax can follow.' },
      { statement:'The VAT registration threshold means every business must charge VAT from the very first euro earned.', correct:false, reveal:'❌ FALSE. It\'s the opposite — below the threshold, a small business doesn\'t have to charge VAT at all.' },
      { statement:'Withholding tax can be deducted from a payment before it even reaches your account.', correct:true, reveal:'✅ TRUE. The payer deducts it and sends it straight to the tax office — you only ever see what\'s left.' },
      { statement:'The One-Stop-Shop scheme still requires separate VAT registration in every EU country you sell to.', correct:false, reveal:'❌ FALSE. That\'s exactly what it avoids — one single return covers cross-border digital VAT across the EU.' },
      { statement:'The 183-day rule is one common test used to help decide someone\'s tax residency.', correct:true, reveal:'✅ TRUE. It\'s widely used, though — as Nina found out — it\'s rarely the only factor that matters.' },
    ],

  },

   'the-accidental-manager-intermediate': {

    id:    'the-accidental-manager-intermediate',
    title: 'The Accidental Manager',
    level: 'Intermediate',
    track: 'intermediate',
    emoji: '🎙️',
    badge: 'Accidental Gaffer',

    // ── VOCAB ────────────────────────────────────────────────
    vocab: [
      { word:'accidental',       definition:'Happening by chance, without being planned',          example:'Klopp\u2019s move into management was completely ___.',                distractors:['overnight','a natural','a gamble'] },
      { word:'wheeler-dealer',   definition:'Someone skilled — often slyly — at making business deals', example:'Heidel was known as a real ___ who also sold cars.',              distractors:['sporting director','an internship','relegation'] },
      { word:'relegation',       definition:'Being moved down to a lower league after poor results', example:'Mainz spent years battling ___.',                                    distractors:['a gamble','overnight','wheeler-dealer'] },
      { word:'storm out',        definition:'To leave a place suddenly, in anger',                 example:'The old manager ___ ___, shouting about training.',                  distractors:['an internship','overnight','a gamble'] },
      { word:'internship',       definition:'A temporary placement where you learn a job',          example:'Klopp did an ___ in media while still playing.',                     distractors:['a gamble','relegation','a natural'] },
      { word:'elaborate prank',  definition:'A trick that has been carefully, cleverly planned',    example:'Reporters thought the news was an ___ ___.',                         distractors:['sporting director','wheeler-dealer','overnight'] },
      { word:'overnight',        definition:'Happening suddenly, from one day to the next',         example:'___, Klopp went from player to manager.',                             distractors:['accidental','a natural','a gamble'] },
      { word:'sporting director',definition:'The club role in charge of transfers and building the squad', example:'Heidel was Mainz\u2019s ___ ___ for a decade.',                distractors:['wheeler-dealer','internship','relegation'] },
      { word:'a natural',        definition:'Someone who does something with an ease that seems instinctive', example:'He was ___ ___ in front of the camera.',                distractors:['overnight','a gamble','elaborate prank'] },
      { word:'gamble',           definition:'A risky decision or action with an uncertain outcome', example:'Appointing him was a huge ___ that paid off.',                       distractors:['relegation','an internship','storm out'] },
    ],

    // ── GRAMMAR 1: Reported Speech ────────────────────────────
    grammar: {
      topic: 'Reported Speech — backshifting tenses',
      rule:  'When we report what someone said, tenses shift back: present simple → past simple, can → could, will → would. "Can you do it?" → "Heidel asked if he could do it."',
      exercises: [
        { sentence:'Heidel asked Klopp if he ___ do it.',            answer:'could',  wrong:['can','would',"can't"],       explain:'"Can" → "could" in reported speech.' },
        { sentence:'Klopp said he ___ play anymore.',                answer:"didn't", wrong:["doesn't",'wasn\'t',"hasn't"], explain:'"I don\'t play" → "he didn\'t play" — present simple backshifts to past simple.' },
        { sentence:'The reporters thought it ___ a prank.',          answer:'was',    wrong:['is','has been','were'],       explain:'"is" → "was" — standard backshift.' },
        { sentence:'Heidel said he ___ find a manager in the magazine.', answer:'would', wrong:['will','shall','can'],     explain:'"will" → "would" — one of the most common backshifts to learn.' },
      ],
    },

    // ── GRAMMAR 2: Past Simple ────────────────────────────────
    grammar2: {
      topic: 'Past Simple — regular and irregular verbs',
      rule:  'Regular verbs add -ED: play → played. Irregular verbs must be learned: find → found, lead → led.',
      exercises: [
        { sentence:'Klopp ___ for Mainz for over a decade.',        answer:'played',  wrong:['play','plays','has played'],   explain:'Regular past simple: play → played.' },
        { sentence:'The old manager ___ out of the meeting.',       answer:'stormed', wrong:['storm','storms','has stormed'], explain:'Regular past simple: storm → stormed.' },
        { sentence:'Heidel ___ Klopp\u2019s name in a magazine.',   answer:'found',   wrong:['finded','find','has found'],   explain:'Irregular: find → FOUND, never "finded".' },
        { sentence:'Klopp ___ the team to four straight wins.',     answer:'led',     wrong:['leaded','lead','has led'],     explain:'Irregular: lead → LED, never "leaded".' },
      ],
    },

    // ── SENTENCE BUILDER ──────────────────────────────────────
    sentences: [
      { words:['Klopp','began','wondering','what','to','do','once','his','playing','career','finished'], answer:'Klopp began wondering what to do once his playing career finished', hint:'😅 About the career switch — what was Klopp beginning to wonder?' },
      { words:['Heidel','ran','a','car','dealership','whenever','he','wasn\u2019t','at','the','football','club'],  answer:'Heidel ran a car dealership whenever he wasn\u2019t at the football club', hint:'🚗 About Heidel\u2019s two jobs...' },
      { words:['Even','after','four','straight','wins','the','club','kept','searching','for','a','manager'], answer:'Even after four straight wins the club kept searching for a manager', hint:'🏆 About the doubters...' },
    ],

    // ── WORD BUILDER ──────────────────────────────────────────
    word_builder: [
      { word:'accidental', definition:'Happening by chance, not planned' },
      { word:'internship', definition:'A temporary placement to learn a job' },
      { word:'relegation',  definition:'Being moved down to a lower league' },
      { word:'overnight',   definition:'Suddenly, from one day to the next' },
      { word:'gamble',      definition:'A risky decision with an uncertain outcome' },
    ],

    // ── TRUE / FALSE ───────────────────────────────────────────
    true_false: [
      { statement:'Klopp started thinking about his next career in his early 30s, near the end of his playing days.', correct:true,  reveal:'✅ TRUE! He was 32/33 — near the end of a 10-12 year playing career.' },
      { statement:'Sporting director Christian Heidel sometimes discussed transfer deals at his own car dealership.',  correct:true,  reveal:'✅ TRUE! Heidel ran a car dealership on the side, and deals were sometimes discussed there.' },
      { statement:'The Mainz players secretly agreed among themselves that they no longer backed their manager.',     correct:true,  reveal:'✅ TRUE! After a tough loss, the squad quietly agreed — and asked Klopp to deliver the news.' },
      { statement:'Heidel found Klopp\u2019s name by flicking through a football magazine, looking for candidates.', correct:true,  reveal:'✅ TRUE! He ran out of names in the magazine — and Klopp was standing right there.' },
      { statement:'When Klopp took the manager job, he continued playing for the team as well.',                     correct:false, reveal:'❌ FALSE! His exact reply was "Yeah, but I don\u2019t play." He stepped away from playing completely.' },
      { statement:'Journalists immediately believed the appointment and wrote glowing reports the next morning.',    correct:false, reveal:'❌ FALSE! The two or three reporters who showed up thought it was some kind of elaborate prank.' },
      { statement:'Even after four straight wins, the club kept quietly searching for a "real" manager.',            correct:true,  reveal:'✅ TRUE! Game after game they kept winning — and the club kept looking for someone else anyway.' },
    ],

  },

   /* ═══════════════════════════════════════════════════════════════
   ADD TO lesson-data-registry.js
   Key: 'the-odyssey-2026-beginner'
   Paste this object as a new entry inside LESSON_DATA_REGISTRY,
   alongside 'the-odyssey-2026-advanced'.
═══════════════════════════════════════════════════════════════ */

'the-odyssey-2026-beginner': {

  id:    'the-odyssey-2026-beginner',
  title: 'The Odyssey (2026): A Big New Movie',
  level: 'Beginner',
  track: 'beginner',
  emoji: '🏛️',
  badge: 'Odyssey Explorer',

  vocab: [
  { word:'movie',      definition:'A film that you watch',              example:'This ___ is very long.',                distractors:['story','journey','ship'] },
  { word:'story',      definition:'Things that happen in a book or film', example:'This is a very old Greek ___.',        distractors:['movie','journey','island'] },
  { word:'hero',       definition:'A brave person in a story',           example:'Odysseus is the ___ of the story.',     distractors:['monster','director','ship'] },
  { word:'journey',    definition:'A long trip',                        example:'He has a very long ___ home.',          distractors:['story','island','ship'] },
  { word:'ship',       definition:'A big boat',                         example:'The ___ sails across the sea.',         distractors:['island','journey','monster'] },
  { word:'island',     definition:'Land with water all around it',      example:'They stop at a strange ___.',           distractors:['ship','journey','hero'] },
  { word:'monster',    definition:'A big, scary creature',              example:'The Cyclops is a huge ___.',            distractors:['hero','ship','island'] },
  { word:'brave',      definition:'Not afraid; having courage',         example:'Odysseus is very ___.',                 distractors:['famous','expensive','brave'] },
  { word:'famous',     definition:'Known by many people',               example:'The director is very ___.',             distractors:['brave','expensive','story'] },
  { word:'expensive',  definition:'Costs a lot of money',                example:'This movie was very ___ to make.',      distractors:['famous','brave','journey'] },
],

  grammar: {
    topic: 'Past Simple — irregular verbs',
    rule:  'Some verbs are irregular in the past — they do not add -ED. You must learn them. grow → grew, sail → sailed (regular), have → had.',
    exercises: [
      { sentence:'The actor ___ a beard for the movie.', answer:'grew', wrong:['growed','grow','has grew'], explain:'Irregular: grow → GREW. Never "growed".' },
      { sentence:'The director ___ a very famous movie before this one.', answer:'had', wrong:['haved','have','has had'], explain:'Irregular: have → HAD.' },
      { sentence:'Odysseus ___ home after a long war.', answer:'went', wrong:['goed','go','has gone'], explain:'Irregular: go → WENT. Never "goed".' },
      { sentence:'The Cyclops ___ very scary in the movie.', answer:'looked', wrong:['look','looking','has looked'], explain:'Regular past simple: look → looked.' },
    ],
  },

  grammar2: {
    topic: 'Comparatives and there is / there are',
    rule:  'Use -ER for short adjectives: long → longer. Always add THAN. Use THERE IS for one thing, THERE ARE for more than one.',
    exercises: [
      { sentence:'This movie is ___ than most films.', answer:'longer', wrong:['more long','longest','long'], explain:'Short adjective "long" + ER = longer. Always followed by THAN.' },
      { sentence:'There ___ a monster in the story.', answer:'is', wrong:['are','has','have'], explain:'"A monster" is singular — one thing — so we use THERE IS.' },
      { sentence:'There ___ many new words to learn in this lesson.', answer:'are', wrong:['is','has','was'], explain:'"Many new words" is plural — more than one — so we use THERE ARE.' },
      { sentence:'The hero ___ across the sea.', answer:'sails', wrong:['sail','sailing','is sail'], explain:'Present simple: he/she/it + verb + S. "The hero sails."' },
    ],
  },

  sentences: [
    { words:['long','is','This','very','movie'], answer:'This movie is very long', hint:'🎬 A fact about the movie\'s length' },
    { words:['is','director','very','The','famous'], answer:'The director is very famous', hint:'⭐ A fact about who made the movie' },
    { words:['is','brave','very','Odysseus'], answer:'Odysseus is very brave', hint:'💪 A fact about the hero' },
    { words:['sea','sails','the','across','ship','The'], answer:'The ship sails across the sea', hint:'🚢 What happens to the ship in the story' },
  ],

  word_builder: [
    { word:'movie',     definition:'A film that you watch' },
    { word:'hero',      definition:'A brave person in a story' },
    { word:'journey',   definition:'A long trip' },
    { word:'monster',   definition:'A big, scary creature' },
    { word:'expensive', definition:'Costs a lot of money' },
    { word:'famous',    definition:'Known by many people' },
  ],

  true_false: [
    { statement:'The whole movie was filmed with a special big camera called IMAX.',      correct:true,  reveal:'✅ TRUE! The director used IMAX cameras for every scene — this is very unusual.' },
    { statement:'The movie was cheap to make — it cost less than $10 million.',           correct:false, reveal:'❌ FALSE! It cost about $250 million — a huge amount of money!' },
    { statement:'All the actors speak with Greek accents.',                                correct:false, reveal:'❌ FALSE! The actors speak with American accents, and many people talked about this online.' },
    { statement:'Matt Damon changed his food and grew a beard for his role.',             correct:true,  reveal:'✅ TRUE! He did this for one whole year before filming.' },
    { statement:'The movie is short — under two hours.',                                  correct:false, reveal:'❌ FALSE! It is almost three hours long.' },
    { statement:'Zendaya plays a goddess in the movie.',                                  correct:true,  reveal:'✅ TRUE! She plays the goddess Athena.' },
    { statement:'A singer plays a character who tells stories with music.',               correct:true,  reveal:'✅ TRUE! The singer Travis Scott plays this character.' },
  ],

},


'ichigo-ichie-once-in-a-lifetime-advanced': {

    id:    'ichigo-ichie-once-in-a-lifetime-advanced',
    title: 'Ichigo Ichie — The Japanese Secret to Being Calmer and Happier',
    level: 'Advanced',
    track: 'intermediate',
    emoji: '⛩️',
    badge: 'Ichigo Ichie Sage',

    // ── VOCAB ────────────────────────────────────────────────
    vocab: [
      { word:'fleeting',     definition:'Lasting only a very short time',                     example:'The post town was full of ___ encounters and memories.',                distractors:['permanent','uniquely','present'] },
      { word:'encounter',    definition:'A meeting with someone, often brief or unplanned',   example:'Every traveller had a unique ___ before moving on the next morning.',    distractors:['discipline','utensil','intention'] },
      { word:'present',      definition:'Fully paying attention to this exact moment',         example:'A quiet bath is a place to slow down and be fully ___.',                 distractors:['fleeting','glazed','unique'] },
      { word:'appreciation', definition:'A feeling of gratitude, or recognising the value of something', example:'Turning the bowl before drinking shows ___ for the host.', distractors:['endurance','intention','discipline'] },
      { word:'endurance',    definition:'The ability to keep going through something difficult', example:'Takigyo is a Buddhist practice of ___ under falling water.',          distractors:['appreciation','glaze','utensil'] },
      { word:'discipline',   definition:'Controlled behaviour that comes from practice',       example:'Ichigo Ichie is emotional ___, not just a nice idea.',                    distractors:['endurance','fleeting','present'] },
      { word:'glaze',        definition:'A shiny, sticky coating brushed onto food',            example:'The gohei mochi is finished with a sweet miso ___.',                     distractors:['utensil','intention','unique'] },
      { word:'unique',       definition:'Being the only one of its kind',                       example:'Each hand-shaped mochi ball is genuinely ___.',                          distractors:['fleeting','present','glaze'] },
      { word:'utensil',      definition:'A tool used for eating, drinking, or cooking',         example:'Every ___ in the tea ceremony is chosen for a reason.',                  distractors:['encounter','discipline','appreciation'] },
      { word:'intention',    definition:'A clear purpose behind what you do',                   example:'Every flower and utensil is chosen with ___.',                            distractors:['endurance','glaze','encounter'] },
    ],

    // ── GRAMMAR 1: Passive Voice ──────────────────────────────
    grammar: {
      topic: 'Passive Voice — describing rituals and traditions',
      rule:  'Present passive: is/are + past participle. Used when the object of the action matters more than who performs it — very common when describing rituals, customs and processes. "The bowl is turned." "The mochi is shaped by hand."',
      exercises: [
        { sentence:'The hinoki bathtub ___ without soap — it is purely a place to relax.', answer:'is used',      wrong:['uses','used','has use'],       explain:'Present passive: is + past participle. The bathtub receives the action.' },
        { sentence:'Each gohei mochi ball ___ by hand, one at a time, over an open grill.', answer:'is shaped',   wrong:['shapes','shaped','has shape'], explain:'Present passive for a standard step in a process — the mochi receives the shaping.' },
        { sentence:'The tea bowl ___ before drinking, to show appreciation for the host.',  answer:'is turned',   wrong:['turns','turned','has turn'],   explain:'Present passive: is + past participle. A ritual gesture, described objectively.' },
        { sentence:'Takigyo ___ under two waterfalls, for endurance and quiet focus.',      answer:'is practised',wrong:['practises','practised','has practise'], explain:'Present passive for an ongoing tradition — the practice receives the action.' },
      ],
    },

    // ── GRAMMAR 2: Despite / Even though ──────────────────────
    grammar2: {
      topic: 'Despite / Even though — expressing contrast',
      rule:  'DESPITE + noun or gerund (-ing) — no subject or verb follows. EVEN THOUGH + full clause (subject + verb). Common error: "despite being simple" ✅ vs "despite it is simple" ❌.',
      exercises: [
        { sentence:'The ceremony feels deeply meaningful ___ being simple.',                     answer:'despite',     wrong:['despite of','although','despite to'],      explain:'"Despite" + gerund (being). No subject needed after "despite".' },
        { sentence:'___ its simplicity, the tea ceremony carries centuries of meaning.',          answer:'Despite',     wrong:['Despite of','Even though of','Although'], explain:'"Despite" + noun phrase (its simplicity).' },
        { sentence:'___ he had never sat under a waterfall before, he stayed completely still.',  answer:'Even though', wrong:['Despite','Despite that','Although of'],    explain:'"Even though" + full clause (subject + verb) — "Despite" cannot be followed by a clause like this.' },
        { sentence:'The mochi looks simple ___ each one actually takes real skill to shape.',     answer:'even though', wrong:['despite','despite of','although of'],      explain:'"Even though" + clause. "Despite" would need a noun/gerund here instead.' },
      ],
    },

    // ── SENTENCE BUILDER ──────────────────────────────────────
    sentences: [
      { words:['The','phrase','became','well','known','through','the','art','of','Japanese','tea','ceremony'], answer:'The phrase became well known through the art of Japanese tea ceremony', hint:'⛩️ About the meaning of Ichigo Ichie...' },
      { words:['Travellers','passing','through','these','towns','would','usually','stay','for','only','one','night'], answer:'Travellers passing through these towns would usually stay for only one night', hint:'🏘️ About the post towns...' },
      { words:['Sitting','under','the','waterfall','is','practised','for','endurance','and','deep','quiet','focus'], answer:'Sitting under the waterfall is practised for endurance and deep quiet focus', hint:'💧 About takigyo...' },
      { words:['Each','gohei','mochi','ball','is','shaped','by','hand','over','an','open','grill'], answer:'Each gohei mochi ball is shaped by hand over an open grill', hint:'🍡 About how the mochi is made...' },
    ],

    // ── WORD BUILDER ──────────────────────────────────────────
    word_builder: [
      { word:'fleeting',     definition:'Lasting only a very short time' },
      { word:'endurance',    definition:'The ability to keep going through something hard' },
      { word:'discipline',   definition:'Controlled behaviour that comes from practice' },
      { word:'intention',    definition:'A clear purpose behind what you do' },
      { word:'appreciation', definition:'A feeling of gratitude for something' },
      { word:'unique',       definition:'Being the only one of its kind' },
    ],

    // ── TRUE / FALSE ─────────────────────────────────────────
    true_false: [
      { statement:'Magome is the 43rd post town on the Nakasendo Trail.',                         correct:true,  reveal:'✅ TRUE! One of over 60 post towns along the old route between Kyoto and Edo (now Tokyo).' },
      { statement:'Most travellers stayed in a post town like Magome for several weeks.',          correct:false, reveal:'❌ FALSE! Most stayed for exactly one night — the whole idea behind Ichigo Ichie.' },
      { statement:'The hinoki bathtub is used with plenty of soap to get properly clean.',          correct:false, reveal:'❌ FALSE! No soap — the bath is a place to relax, not a place to wash.' },
      { statement:'Odaki and Medaki are known as the "male" and "female" waterfalls.',              correct:true,  reveal:'✅ TRUE! Takigyo — sitting under the falling water — is practised there for endurance and focus.' },
      { statement:'Every gohei mochi ball is shaped by machine, so they all look identical.',       correct:false, reveal:'❌ FALSE! Each ball is shaped entirely by hand, so every single one is genuinely unique.' },
      { statement:'Guests turn the tea bowl before drinking, to show appreciation for the host.',   correct:true,  reveal:'✅ TRUE! A small ritual gesture — and it\u2019s considered polite to slurp loudly on the last sip.' },
      { statement:'"Ichigo Ichie" translates roughly as "once in a lifetime, one meeting."',        correct:true,  reveal:'✅ TRUE! It captures the idea that this exact moment will never happen again in quite the same way.' },
      { statement:'The phrase Ichigo Ichie became widely known through Japanese martial arts, not tea.', correct:false, reveal:'❌ FALSE! It became widely known through the tea ceremony, where every gesture is chosen with intention.' },
    ],

  },

   /* ═══════════════════════════════════════════════════════════════
   PASTE THIS ENTRY INTO lesson-data-registry.js
   Add it inside LESSON_DATA_REGISTRY, alongside the other
   'weekly-drop-issue-0XX' entries.
═══════════════════════════════════════════════════════════════ */

'weekly-drop-issue-015': {
  id:    'weekly-drop-issue-015',
  title: "The Weekly Drop — Issue 015 — EasyJet's £5.7bn Takeover",
  level: 'All Levels',
  track: 'weekly-drop',
  emoji: '✈️',
  badge: 'Takeover Tracker',

  vocab: [
    { word:'takeover',    definition:'When one company buys and takes control of another company.',            example:'Apollo agreed a £5.7bn ___ of EasyJet.',                distractors:['bid','stake','delist'] },
    { word:'bid',         definition:'A formal offer to buy something, especially a company.',                  example:'Apollo made a higher ___ than Castlelake.',              distractors:['stake','takeover','rebuff'] },
    { word:'shareholder', definition:'A person or company that owns shares of a company.',                      example:'EasyJet ___s will receive £7.15 per share.',            distractors:['takeover','bid','delist'] },
    { word:'withdraw',    definition:'To stop being involved in something and pull out.',                       example:'Castlelake ___ from the bidding war.',                  distractors:['rebuff','swoop','delist'] },
    { word:'rebuff',      definition:'To reject or refuse an offer, often firmly.',                              example:'EasyJet ___ed Castlelake\'s early offers.',             distractors:['withdraw','swoop','stake'] },
    { word:'swoop in',    definition:'To arrive suddenly and take action to gain an advantage.',                 example:'Apollo ___ ___ with a higher bid.',                     distractors:['withdraw','rebuff','delist'] },
    { word:'delist',      definition:'When a company stops being traded on the stock exchange.',                 example:'EasyJet could ___ if it becomes a private company.',    distractors:['withdraw','rebuff','bid'] },
    { word:'stake',       definition:'The percentage of a company that someone owns.',                           example:'The family will keep a 15% ___.',                       distractors:['bid','takeover','delist'] },
  ],

  true_false: [
    { statement:'EasyJet was bought by Apollo for £5.7 billion.',                                       correct:true,  reveal:'✅ TRUE! Apollo agreed a £5.7bn takeover of EasyJet after rival bidder Castlelake dropped out of the race.' },
    { statement:'Stelios founded EasyJet in the 1980s.',                                                correct:false, reveal:'❌ FALSE. EasyJet was founded in 1995 — not the 1980s. Its very first flights took off in November that year.' },
    { statement:'Apollo won\'t cut any EasyJet jobs in the airline\'s first year of new ownership.',    correct:true,  reveal:'✅ TRUE! Apollo said it does not intend to cut any jobs in the first 12 months after the takeover completes.' },
    { statement:'EasyJet\'s very first flights took off from Luton to Glasgow and Edinburgh.',          correct:true,  reveal:'✅ TRUE! EasyJet\'s first flights in November 1995 flew from Luton to Glasgow and Edinburgh, with international routes following in 1996.' },
    { statement:'The Haji-Ioannou family are selling every single share they own in EasyJet.',          correct:false, reveal:'❌ FALSE. The family will keep around 15% of the business and stay on as long-term major shareholders.' },
    { statement:'Rival bidder Castlelake raised its offer and won the bidding war.',                    correct:false, reveal:'❌ FALSE. Castlelake actually withdrew from the bidding war completely — it was Apollo who won with a higher bid.' },
  ],



  
 // ── SENTENCE BUILDER ──────────────────────────────────────
    sentences: [
   
    { words:['EasyJet','shareholders','will','receive','£7.15','per','share.'],                       answer:'EasyJet shareholders will receive £7.15 per share.',                       hint:'💷 What will shareholders get for each share?' },
    { words:['Apollo','does','not','intend','to','cut','jobs','for','the','first','12','months.'],    answer:'Apollo does not intend to cut jobs for the first 12 months.',              hint:'👥 What does Apollo promise about jobs?' },
    { words:['The','deal','still','needs','approval','from','regulators','in','the','EU.'],           answer:'The deal still needs approval from regulators in the EU.',                 hint:'🇪🇺 What still has to happen before the deal is final?' },
  ],
},

   'the-truth-about-travel-blogging-beginner': {

  id:    'the-truth-about-travel-blogging-beginner',
  title: "The Truth About Being a Travel Blogger",
  level: 'Beginner',
  track: 'beginner',
  emoji: '🧳',
  badge: 'Full-Time Wanderer',

  vocab: [
    { word:'camera',    definition:'A machine you use to take photos or videos',              example:'They bought a cheap ___ at an auction.',                distractors:['auction','link','company'] },
    { word:'auction',   definition:'An event where people buy things by offering money',       example:'They bought the camera at an ___.',                     distractors:['camera','followers','link'] },
    { word:'followers',      definition:'People who follow you on social media',                    example:'They have more than 400,000 ___.',                      distractors:['company','dream job','book'] },
    { word:'book',      definition:'To arrange and pay for something, like a hotel',           example:'People ___ a hotel through the link.',                  distractors:['honest','company','tired'] },
    { word:'link',      definition:'A connection to a website that you can click',             example:'There is a ___ in every blog post.',                    distractors:['auction','followers','company'] },
    { word:'honest',    definition:'Telling the truth, not hiding bad things',                 example:'They try to stay ___ about every place.',               distractors:['tired','stressed','camera'] },
    { word:'company',   definition:'A business',                                               example:'They work with travel ___s.',                          distractors:['auction','link','dream job'] },
    { word:'tired',     definition:'Needing rest, with no energy',                             example:'Nick was very ___ in 2019.',                            distractors:['honest','stressed','followers'] },
    { word:'stressed',  definition:'Feeling worried and under pressure',                       example:'Too much work made him ___.',                          distractors:['tired','honest','book'] },
    { word:'dream job', definition:'The perfect job you always wanted',                        example:'Is this their ___ ___? 9 out of 10!',                   distractors:['company','camera','link'] },
  ],

  grammar: {
    topic: 'Past Simple — regular and irregular verbs',
    rule:  'Regular verbs: add -ED (visited, earned). Irregular verbs change completely and must be learned: buy → bought, make → made, leave → left, be → was/were.',
    exercises: [
      { sentence:'They ___ a cheap camera at an auction in 2016.',   answer:'bought', wrong:['buyed','buy','has bought'],   explain:'Irregular: buy → BOUGHT. Never "buyed".' },
      { sentence:'One photo ___ them famous overnight.',             answer:'made',   wrong:['maked','make','has made'],   explain:'Irregular: make → MADE. Never "maked".' },
      { sentence:'They ___ their old jobs in 2017.',                 answer:'left',   wrong:['leaved','leave','has left'], explain:'Irregular: leave → LEFT. Never "leaved".' },
      { sentence:'Nick ___ very tired in 2019.',                     answer:'was',    wrong:['is','were','has been'],      explain:'Irregular: be → WAS. "Nick" = he → was, not "were".' },
    ],
  },

  grammar2: {
    topic: 'Present Simple — facts and routines',
    rule:  'Use present simple for facts that are always true and things that happen regularly. He/she/it + verb + -s. They/we/I + base form. "They travel." "Hannah stays honest." "The job is hard."',
    exercises: [
      { sentence:'They ___ more than 60 countries every year.',      answer:'visit',  wrong:['visits','visited','is visiting'], explain:'"They" = plural → base form, no -s.' },
      { sentence:'Hannah ___ honest about every place they visit.',  answer:'stays',  wrong:['stay','stayed','is stay'],        explain:'"Hannah" = she → add -s. Present simple for a fact about her.' },
      { sentence:'They ___ money from links in their blog posts.',   answer:'earn',   wrong:['earns','earned','is earn'],       explain:'"They" = plural → base form, no -s.' },
      { sentence:'The job ___ not always easy.',                     answer:'is',     wrong:['are','was','has been'],           explain:'"The job" = it → is. Present simple for a general truth.' },
    ],
  },

  sentences: [
    { words:['countries','to','travel','many','They'],        answer:'They travel to many countries',        hint:'🗺️ About their trips...' },
    { words:['money','earn','from','links','They'],           answer:'They earn money from links',           hint:'💰 About their money...' },
    { words:['hard','the','is','job','Sometimes'],            answer:'Sometimes the job is hard',            hint:'😴 About the hard days...' },
    { words:['than','400,000','have','followers','more','They'], answer:'They have more than 400,000 followers', hint:'👥 About their fame...' },
  ],

  word_builder: [
    { word:'camera',    definition:'A machine you use to take photos' },
    { word:'auction',   definition:'An event where people buy things with money' },
    { word:'followers', definition:'People who follow you on social media' },
    { word:'honest',    definition:'Telling the truth, not hiding bad things' },
    { word:'tired',     definition:'Needing rest, with no energy' },
    { word:'dream job', definition:'The perfect job you always wanted' },
  ],

  true_false: [
    { statement:'Hannah and Nick are from Germany.',                                       correct:false, reveal:'❌ FALSE. They are from the Netherlands.' },
    { statement:'Their first camera cost only 11 euros.',                                  correct:true,  reveal:'✅ TRUE. They bought it at an auction.' },
    { statement:'Before travel blogging, Nick was a web developer.',                       correct:true,  reveal:'✅ TRUE. Hannah was a graphic designer, Nick was a web developer.' },
    { statement:'Their famous photo showed a blue lagoon.',                                correct:true,  reveal:'✅ TRUE. It was a heart-shaped blue lagoon in the Philippines.' },
    { statement:'They quit their jobs in 2016, the same year they bought the camera.',     correct:false, reveal:'❌ FALSE. The camera was 2016 — they quit their jobs in 2017.' },
    { statement:'They work fewer than 20 hours a week now.',                               correct:false, reveal:'❌ FALSE. They still work about 50 hours a week.' },
    { statement:'They rate their job 9 out of 10.',                                        correct:true,  reveal:'✅ TRUE. Not perfect, but pretty close!' },
  ],

},

   /* ═══════════════════════════════════════════════════════════════
   PASTE THIS ENTRY INTO lesson-data-registry.js
   Add it inside LESSON_DATA_REGISTRY, alongside the other
   'weekly-drop-issue-0XX' entries.
═══════════════════════════════════════════════════════════════ */

'weekly-drop-issue-016': {
  id:    'weekly-drop-issue-016',
  title: "The Weekly Drop — Issue 016 — The CEO Who Built His Own AI \"Whisperer\"",
  level: 'All Levels',
  track: 'weekly-drop',
  emoji: '🤖',
  badge: 'AI Whisperer',

  vocab: [
    { word:'nudge',       definition:'To gently encourage someone to do something.',                       example:'A colleague ___ him to experiment more with AI.',                distractors:['compare','combine','accelerate'] },
    { word:'tailor-made', definition:'Made specially for one particular person or purpose.',                example:'His favourite tool is a ___ AI model called "PG\'s Whisperer."',  distractors:['feasible','draft','feedback'] },
    { word:'compare',     definition:'To look at two or more things together to see how they differ.',      example:'He ___s the information from both of his AI apps.',              distractors:['nudge','combine','accelerate'] },
    { word:'combine',     definition:'To join two or more things together to make one.',                    example:'He built his tool by ___ing two different AI models.',           distractors:['nudge','tailor-made','feasible'] },
    { word:'accelerate',  definition:'To make something happen faster.',                                    example:'Griggs says this ___d his own learning.',                        distractors:['compare','feedback','draft'] },
    { word:'draft',       definition:'An early, unfinished version of a speech or document.',                example:'He feeds the AI ___s of speeches he\'s writing.',                distractors:['feedback','feasible','nudge'] },
    { word:'feedback',    definition:'Comments about how good, useful, or clear something is.',              example:'He asks the AI for honest ___.',                                 distractors:['draft','tailor-made','combine'] },
    { word:'feasible',    definition:'Possible to do in a realistic, practical way.',                        example:'He tests whether strategic ideas are ___.',                      distractors:['accelerate','compare','nudge'] },
  ],

  true_false: [
    { statement:'Paul Griggs is the CEO of PwC in the US.',                                     correct:true,  reveal:'✅ TRUE! Griggs is the Senior Partner and CEO for PwC\'s US business.' },
    { statement:'Griggs refused to try new AI tools at work.',                                  correct:false, reveal:'❌ FALSE. He was nudged by a colleague to experiment more with AI — and now uses it all day long.' },
    { statement:'Griggs built his own custom AI tool called "PG\'s Whisperer".',                correct:true,  reveal:'✅ TRUE! He built it himself, with help from a colleague, and has used it for about a year.' },
    { statement:'He combined three different AI models to build his tool.',                     correct:false, reveal:'❌ FALSE. He combined just two different AI models — not three.' },
    { statement:'PwC says it is currently seeing a record number of new clients.',               correct:true,  reveal:'✅ TRUE! Griggs says the firm currently has a record influx of new clients.' },
    { statement:'Griggs uses AI to get feedback on drafts of his speeches.',                     correct:true,  reveal:'✅ TRUE! He feeds the AI his speech drafts and asks whether his main point actually comes across.' },
  ],

  // ── SENTENCE BUILDER ──────────────────────────────────────
  sentences: [
    { words:['favourite','His','is','custom','tool','a','AI','model','called','"PG\'s','Whisperer."'], answer:'His favourite tool is a custom AI model called "PG\'s Whisperer."', hint:'🧠 About his favourite tool...' },
    { words:['colleague','him','sent','A','the','steps','build','to','it','by','text','message.'],      answer:'A colleague sent him the steps to build it by text message.',      hint:'🤝 About how he built it...' },
    { words:['uses','He','AI','to','test','ideas','and','review','long','documents','quickly.'],        answer:'He uses AI to test ideas and review long documents quickly.',      hint:'📄 About his daily use...' },
  ],
},

   'the-truth-about-travel-blogging-intermediate': {

    id:    'the-truth-about-travel-blogging-intermediate',
    title: "The Truth About Being a Travel Blogger - Hannah & Nick's Story",
    level: 'Intermediate',
    track: 'intermediate',
    emoji: '🧳',
    badge: 'Full-Time Wanderer',

    // ── VOCAB ────────────────────────────────────────────────
    vocab: [
      { word:'framing',        definition:'How a photo is arranged within the shot',                  example:'We just like the ___ of this street.',                     distractors:['scout','wow factor','trained eye'] },
      { word:'scout',          definition:'To explore a place in advance to plan a shoot',             example:'They ___ every location before filming.',                  distractors:['framing','dedication','collaboration'] },
      { word:'wow factor',     definition:'A quality that makes people feel amazed',                    example:'They pick spots with a bit of a ___ ___.',                 distractors:['trained eye','affiliate link','burnout'] },
      { word:'trained eye',    definition:'A skill for spotting good shots, built with experience',    example:'Years on the road gave them a ___ ___.',                   distractors:['wow factor','unbiased','full-time'] },
      { word:'Dedication',     definition:'Strong commitment to something long-term',                  example:'___ and love for travel are the real skills.',             distractors:['Scout','Collaboration','Burnout'] },
      { word:'affiliate link', definition:'A link that earns a small % when someone books through it', example:'There are ___ ___s inside every post.',                    distractors:['collaboration','trained eye','framing'] },
      { word:'collaboration',  definition:'Working together with a brand for mutual benefit',          example:'A lot of income comes from ___ with tourism boards.',      distractors:['affiliate link','dedication','scout'] },
      { word:'unbiased',       definition:'Fair and honest, not one-sided',                             example:'They try to stay ___, even about popular spots.',          distractors:['full-time','wow factor','framing'] },
      { word:'full-time',      definition:'Working at something as your main, complete job',            example:'In 2017, they became ___ travel bloggers.',                distractors:['unbiased','dedication','scout'] },
      { word:'burnout',        definition:'Extreme exhaustion from taking on too much',                 example:'Nick suffered from ___ in 2019.',                          distractors:['wow factor','collaboration','trained eye'] },
    ],

    // ── GRAMMAR 1: Present Perfect ─────────────────────────────
    grammar: {
      topic: 'Present Perfect — unfinished time periods with "since"',
      rule:  'Present perfect: have/has + past participle. Used for things that started in the past and are still true now. Use SINCE + a specific point in time (a year, a date): "since 2017". Use FOR + a length of time: "for nine years".',
      exercises: [
        { sentence:'They ___ more than 60 countries so far.',                answer:'have visited', wrong:['visit','visited','are visiting'],      explain:'Present perfect: have + past participle, for an experience up to now.' },
        { sentence:'They\u2019ve been full-time bloggers ___ 2017.',          answer:'since',        wrong:['for','from','in'],                       explain:'SINCE + a specific point in time (a year). "For" would need a length of time instead, e.g. "for nine years".' },
        { sentence:'Nick ___ from burnout once, back in 2019.',              answer:'has suffered', wrong:['suffer','suffered','is suffering'],      explain:'Present perfect for a past experience with present relevance — it still shapes how he works now.' },
        { sentence:'They ___ never regretted quitting their old jobs.',      answer:'have',         wrong:['has','had','are'],                       explain:'"They" = plural subject → have, not has.' },
      ],
    },

    // ── GRAMMAR 2: Passive Voice & Relative Clauses ────────────
    grammar2: {
      topic: 'Passive Voice & Relative Clauses',
      rule:  'Passive voice: is/was + past participle, used when the action matters more than who did it. "Their photo was noticed by GoPro." Relative clauses add extra information about a person or thing: WHO for people, WHICH for things. "Nick, who suffered from burnout in 2019, ..."',
      exercises: [
        { sentence:'Their photo ___ by GoPro itself, overnight.',            answer:'was noticed', wrong:['noticed','has notice','is noticing'], explain:'Past passive: was + past participle. The photo received the action of being noticed.' },
        { sentence:'Nick, ___ suffered from burnout in 2019, now manages his time better.', answer:'who', wrong:['which','that','he'],           explain:'"Who" introduces a relative clause about a person (Nick). "Which" is for things.' },
        { sentence:'Most of their income ___ from affiliate links.',         answer:'comes',       wrong:['is come','comed','is coming'],          explain:'Not passive here — "comes from" is an active verb phrase describing a source of income.' },
        { sentence:'The GoPro ___ at an auction for just 11 euros.',         answer:'was bought',  wrong:['bought','has buy','is buying'],         explain:'Past passive: was + past participle. Focus is on the camera, not on who exactly bought it.' },
      ],
    },

    // ── SENTENCE BUILDER ──────────────────────────────────────
    sentences: [
      { words:['usually','They','the','research','location','beforehand'], answer:'They usually research the location beforehand', hint:'🗺️ About planning a shoot...' },
      { words:['of','A','income','lot','their','comes','from','affiliate','links'], answer:'A lot of their income comes from affiliate links', hint:'💰 About making money...' },
      { words:['it','In','the','first','years,','few','was','hard','to','have','a','private','life'], answer:'In the first few years, it was hard to have a private life', hint:'😅 About the early years...' },
    ],

    // ── WORD BUILDER ────────────────────────────────────────
    word_builder: [
      { word:'framing',       definition:'How a photo is arranged within the shot' },
      { word:'dedication',    definition:'Strong commitment to something long-term' },
      { word:'collaboration', definition:'Working together with a brand for mutual benefit' },
      { word:'unbiased',      definition:'Fair and honest, not one-sided' },
      { word:'full-time',     definition:'Working at something as your main, complete job' },
      { word:'burnout',       definition:'Extreme exhaustion from taking on too much' },
    ],

    // ── TRUE / FALSE ─────────────────────────────────────────
    true_false: [
      { statement:'Hannah and Nick are from Germany.',                                                  correct:false, reveal:'❌ FALSE. They\u2019re from the Netherlands.' },
      { statement:'Their whole career started with a GoPro they bought at auction for just 11 euros.',  correct:true,  reveal:'✅ TRUE. That 11-euro GoPro was the very beginning of everything.' },
      { statement:'Before travel blogging, Hannah worked as a web developer.',                           correct:false, reveal:'❌ FALSE. Hannah was a graphic designer — Nick was the web developer.' },
      { statement:'Their most famous early photo showed a heart-shaped lagoon in the Philippines.',      correct:true,  reveal:'✅ TRUE. GoPro noticed that exact photo, and followers jumped from 0 to 7,000 overnight.' },
      { statement:'They quit their day jobs the very same year they bought the GoPro.',                  correct:false, reveal:'❌ FALSE. The GoPro was 2016 — they didn\u2019t quit their jobs until 2017.' },
      { statement:'A big part of their income comes from collaborating with tourism boards.',            correct:true,  reveal:'✅ TRUE. Alongside affiliate links, tourism board and company collaborations are a major income source.' },
      { statement:'Now that they have a team, Hannah and Nick work fewer than 30 hours a week.',         correct:false, reveal:'❌ FALSE. They still work around 50 hours a week, including evenings and weekends.' },
    ],

  },

   'the-ledger-files-bookkeeping-tax': {

    id:    'the-ledger-files-bookkeeping-tax',
    title: 'The Ledger Files',
    level: 'Tax',
    track: 'tax',
    emoji: '📒',
    badge: 'Ledger Legend',

    // ── VOCAB ────────────────────────────────────────────────
    vocab: [
      { word:'asset',                definition:'Something valuable that a business owns — cash, equipment, or money it is owed', example:'Cash, equipment, and money owed to a business are all called ___s.', distractors:['liability','invoice','overdue'] },
      { word:'liability',            definition:'Money or debt that a business owes to someone else', example:'A bank loan is recorded as a ___ because the business must repay it.', distractors:['asset','credit note','ledger'] },
      { word:'invoice',              definition:'A document asking a customer to pay for goods or services already provided', example:'Send the client an ___ once the work is finished.', distractors:['ledger','credit note','accrual'] },
      { word:'accounts receivable',  definition:'Money that customers still owe the business', example:'Money customers still owe you sits in ___ ___ until it\u2019s paid.', distractors:['accounts payable','bank reconciliation','liability'] },
      { word:'accounts payable',     definition:'Money the business still owes to its own suppliers', example:'The unpaid supplier bill goes into ___ ___.', distractors:['accounts receivable','asset','overdue'] },
      { word:'overdue',              definition:'Past the agreed due date and still not paid', example:'This invoice is two weeks past its due date — it\u2019s officially ___.', distractors:['accrual','ledger','credit note'] },
      { word:'ledger',               definition:'The main record where every business transaction is written down, in order', example:'Every transaction, big or small, gets written into the ___.', distractors:['invoice','bank reconciliation','asset'] },
      { word:'bank reconciliation',  definition:'Checking that a business\u2019s own records match what the bank statement shows', example:'A monthly ___ ___ checks that your records match the bank statement.', distractors:['accrual','accounts payable','liability'] },
      { word:'credit note',          definition:'A document that reduces the amount a customer owes', example:'After the refund, we issued a ___ ___ to reduce what she owed.', distractors:['invoice','asset','overdue'] },
      { word:'accrual',              definition:'Recording income or costs when they actually happen, not when the cash moves', example:'Recording the sale in December, even though payment arrives in January, is called ___ accounting.', distractors:['bank reconciliation','ledger','liability'] },
    ],

    // ── GRAMMAR 1: Passive Voice ─────────────────────────────
    grammar: {
      topic: 'Passive Voice — present and past passive in bookkeeping English',
      rule:  'Present passive: is/are + past participle. Past passive: was/were + past participle. Bookkeeping English focuses on what happened to the money or document, not who did it. "The invoice is recorded." "The accounts were reconciled."',
      exercises: [
        { sentence:'The invoice ___ in the ledger as soon as it\u2019s issued.',        answer:'is recorded',   wrong:['records','recorded','has record'],        explain:'Present passive: is + past participle. The invoice receives the action of recording.' },
        { sentence:'The bank statement ___ against the ledger at the end of the month.', answer:'is reconciled', wrong:['reconciles','reconciled','has reconciled'], explain:'Present passive for a standard monthly bookkeeping step.' },
        { sentence:'The missing invoice ___ last week during the audit.',              answer:'was found',     wrong:['found','finds','has found'],               explain:'Past passive: was + past participle. A completed past discovery.' },
        { sentence:'A credit note ___ to correct the billing mistake.',                answer:'was issued',    wrong:['issued','issues','has issue'],             explain:'Past passive: was + past participle. The credit note received the action.' },
      ],
    },

    // ── GRAMMAR 2: Zero Conditional ───────────────────────────
    grammar2: {
      topic: 'Zero Conditional — general bookkeeping rules and truths',
      rule:  'Zero conditional: If + present simple, present simple. Used for facts and rules that are always true. "If an invoice is unpaid, it stays as accounts receivable."',
      exercises: [
        { sentence:'If a client ___ an invoice, the amount ___ as accounts receivable.', answer:'doesn\'t pay / stays', wrong:['didn\'t pay / stayed','won\'t pay / will stay','doesn\'t pay / stayed'], explain:'Zero conditional: present simple in both clauses for a rule that is always true.' },
        { sentence:'If the bank statement and the ledger ___ , there ___ a reconciliation problem.', answer:'don\'t match / is', wrong:['didn\'t match / was','won\'t match / will be','don\'t match / was'], explain:'Zero conditional: a general, repeatable warning sign.' },
        { sentence:'If a business ___ money to a supplier, it ___ as accounts payable.', answer:'owes / counts', wrong:['owed / counted','will owe / will count','owes / counted'], explain:'Zero conditional: present simple throughout — a standing rule, not a one-off event.' },
        { sentence:'If income ___ recorded when it\u2019s earned, not when it\u2019s paid, that ___ accrual accounting.', answer:'is / is', wrong:['was / was','will be / will be','is / was'], explain:'Zero conditional for a definitional truth about how accrual accounting works.' },
      ],
    },

    // ── SENTENCE BUILDER ──────────────────────────────────────
    sentences: [
      { words:['stays','it','accounts','If','doesn\'t','client','a','receivable','pay','as'], answer:'If a client doesn\'t pay it stays as accounts receivable', hint:'📥 What happens to an unpaid invoice?' },
      { words:['every','into','gets','written','ledger','the','transaction'],                  answer:'every transaction gets written into the ledger',           hint:'📒 What is the ledger for?' },
      { words:['statement','the','checks','bank','matches','reconciliation','the','ledger'],   answer:'reconciliation checks the bank statement matches the ledger', hint:'🏦 What does bank reconciliation actually do?' },
      { words:['a','when','recorded','is','accrual','it\'s','income','earned'],                answer:'accrual is when income is recorded when it\'s earned',     hint:'📅 What is the timing rule in accrual accounting?' },
    ],

    // ── WORD BUILDER ────────────────────────────────────────
    word_builder: [
      { word:'ledger',      definition:'The master record where every transaction is written down' },
      { word:'invoice',     definition:'A document asking to be paid' },
      { word:'overdue',     definition:'Past its due date and still unpaid' },
      { word:'accrual',     definition:'Recording income or costs when they happen' },
      { word:'liability',   definition:'Money or debt a business owes' },
      { word:'receivable',  definition:'Money owed TO the business by customers' },
    ],

    // ── TRUE / FALSE ─────────────────────────────────────────
    true_false: [
      { statement:'Accounts receivable is money the business owes to other people.',                 correct:false, reveal:'❌ FALSE. Accounts receivable is money owed TO the business — the opposite direction.' },
      { statement:'An invoice is a document that asks to be paid.',                                  correct:true,  reveal:'✅ TRUE. That\u2019s exactly its job — listing what was provided and requesting payment.' },
      { statement:'A credit note increases the amount a customer has to pay.',                        correct:false, reveal:'❌ FALSE. A credit note reduces what\u2019s owed, usually after a refund or a billing mistake.' },
      { statement:'The ledger is where every transaction in the business gets written down.',        correct:true,  reveal:'✅ TRUE. The ledger is the master record — nothing should happen without landing there.' },
      { statement:'An overdue invoice has already been paid on time.',                                correct:false, reveal:'❌ FALSE. Overdue means the opposite — past its due date and still unpaid.' },
      { statement:'Bank reconciliation checks that your own records match the bank statement.',      correct:true,  reveal:'✅ TRUE. It\u2019s how you catch missing entries or mistakes before they cause problems.' },
    ],

  },

     'young-faithful-northern-ireland-advanced': {

    id:    'young-faithful-northern-ireland-advanced',
    title: 'Young & Faithful - Growing Up Catholic in Northern Ireland',
    level: 'Advanced',
    track: 'advanced',
    emoji: '🕊️',
    badge: 'Northern Ireland',

    vocab: [
      { word:'sectarian',   definition:'Related to conflict or division between different religious groups', example:'It was a violent ___ conflict known as the Troubles.', distractors:['persecuted','integrated','outnumber'] },
      { word:'persecuted',  definition:'Treated cruelly, often because of religion, race, or beliefs', example:'Catholics were once a ___ minority in Northern Ireland.', distractors:['sectarian','congregation','legacy'] },
      { word:'minority',    definition:'A smaller group within a larger population', example:'Catholics used to be a ___ in Northern Ireland.', distractors:['congregation','partition','sacrifice'] },
      { word:'colony',      definition:'A country or area controlled by another, more powerful country', example:'Ireland was once ruled as a British ___.', distractors:['partition','segregation','legacy'] },
      { word:'partition',   definition:'The division of a country into separate, independent parts', example:'The ___ of Ireland created two states.', distractors:['colony','segregation','minority'] },
      { word:'segregation', definition:'The practice of keeping groups of people separate from each other', example:'___ in schools is still visible in some areas today.', distractors:['integrated','partition','unification'] },
      { word:'integrated',  definition:'Mixed together rather than kept separate', example:'Only 8% of students attend an ___ school.', distractors:['segregation','sectarian','outnumber'] },
      { word:'congregation',definition:'A group of people gathered together for religious worship', example:'He reads Bible passages to the ___ every week.', distractors:['minority','crucifixion','legacy'] },
      { word:'outnumber',   definition:'To be greater in number than another group', example:'Catholics now ___ Protestants in Northern Ireland.', distractors:['unification','integrated','persecuted'] },
      { word:'unification', definition:'The process of joining separate parts into one', example:'Polls show growing support for ___ with the Republic of Ireland.', distractors:['partition','outnumber','sacrifice'] },
      { word:'legacy',      definition:'Something handed down from the past that still has an effect today', example:'The ___ of colonization can still be seen.', distractors:['colony','sacrifice','congregation'] },
      { word:'sacrifice',   definition:'Giving something up, often for a greater or higher purpose', example:'Catholics believe Jesus\u2019 ___ led to eternal life.', distractors:['crucifixion','legacy','minority'] },
    ],

    grammar: {
      topic: 'Reported Speech — backshifting tenses',
      rule:  'When we report what someone said, tenses shift back: present simple → past simple, will → would, has → had. "I pray every week" → "He said he prayed every week."',
      exercises: [
        { sentence:'Anthony said that he ___ with his family every week.',        answer:'prays',      wrong:['prayed','has prayed','is praying'],      explain:'"prays" → general fact - keep the tense in the present.' },
        { sentence:'He said his faith ___ shaped his choice of career.',          answer:'had',         wrong:['has','was','have'],                     explain:'"has shaped" → "had shaped" — present perfect backshifts to past perfect.' },
        { sentence:'Anthony said Catholics ___ once a persecuted minority.',      answer:'had been',    wrong:['are','were','have been'],               explain:'"are/were" → "had been" when reporting a fact about the more distant past.' },
        { sentence:'The narrator said Northern Ireland ___ a great deal since the Troubles.', answer:'had changed', wrong:['has changed','changed','changes'], explain:'"has changed" → "had changed" — present perfect backshifts to past perfect in reported speech.' },
      ],
    },

    grammar2: {
      topic: 'Present Perfect — describing change over time',
      rule:  'Present perfect: have/has + past participle. Used to describe a change that started in the past and is still relevant now. "Northern Ireland HAS CHANGED a lot since the Troubles." Often paired with "since" + a point in time.',
      exercises: [
        { sentence:'Northern Ireland ___ a great deal since the Troubles ended.',   answer:'has changed', wrong:['changed','changes','was changing'],  explain:'Present perfect: has + past participle, for a change with present relevance.' },
        { sentence:'Catholics ___ from a persecuted minority to the most popular religion.', answer:'have gone',  wrong:['went','go','were going'],     explain:'Present perfect: have + past participle, describing a long-term shift.' },
        { sentence:'Support for unification ___ steadily among young people.',     answer:'has grown',   wrong:['grew','grows','was growing'],        explain:'Present perfect for an ongoing trend up to now.' },
        { sentence:'___ you ever visited Northern Ireland?',                       answer:'Have',        wrong:['Did','Do','Were'],                   explain:'Present perfect question form: Have + subject + past participle, for life experience.' },
      ],
    },

    sentences: [
      { words:['persecuted','minority','a','were','Catholics','once'],                          answer:'Catholics were once a persecuted minority',            hint:'☘️ What has changed for Catholics since the Troubles?' },
      { words:['stayed','north','the','UK','part','of','the'],                                  answer:'the north stayed part of the UK',                       hint:'📜 What happened after the partition of Ireland?' },
      { words:['attend','8%','integrated','only','an','school'],                                 answer:'only 8% attend an integrated school',                   hint:'🏫 A fact about schools in Northern Ireland today' },
      { words:['week','mass','with','family','his','every','attends'],                          answer:'attends mass with his family every week',               hint:'⛪ A fact about Anthony\u2019s faith' },
      { words:['now','Protestants','Catholics','outnumber'],                                    answer:'Catholics now outnumber Protestants',                   hint:'🌉 A major shift since the Troubles' },
    ],

    word_builder: [
      { word:'sectarian',   definition:'Related to conflict between religious groups' },
      { word:'persecuted',  definition:'Treated cruelly because of religion or beliefs' },
      { word:'partition',   definition:'The division of a country into separate parts' },
      { word:'integrated',  definition:'Mixed together rather than kept separate' },
      { word:'outnumber',   definition:'To be greater in number than another group' },
      { word:'unification', definition:'The process of joining separate parts into one' },
    ],

    true_false: [
      { statement:'Anthony is from County Tyrone.', correct:true,  reveal:'✅ TRUE! Anthony lives in Donaghmore-Dungannon, County Tyrone.' },
      { statement:'Catholics are now a smaller minority in Northern Ireland than they were during the Troubles.', correct:false, reveal:'❌ FALSE! Catholics now belong to the most popular religion in the region — the opposite of a shrinking minority.' },
      { statement:'The Good Friday Agreement was signed in 1998.', correct:true,  reveal:'✅ TRUE! It largely ended the period of conflict known as the Troubles.' },
      { statement:'Only about 8% of students in Northern Ireland attend an integrated school.', correct:true,  reveal:'✅ TRUE! Most students are still educated within a single community.' },
      { statement:'Anthony wants to study law at university.', correct:false, reveal:'❌ FALSE! He wants to study biomedical science, partly inspired by his faith.' },
      { statement:'Polls show growing support for unification with the Republic of Ireland among young people.', correct:true, reveal:'✅ TRUE! This is one of the ways Northern Ireland has changed since the Troubles.' },
      { statement:'Ireland was partitioned as a result of a war of independence between 1919 and 1921.', correct:true, reveal:'✅ TRUE! The mostly Protestant north stayed part of the UK; the south became independent.' },
    ],

  },

    'weekly-drop-issue-017': {
  id:    'weekly-drop-issue-017',
  title: "The Weekly Drop - Issue 017 - The Premier League: England's Greatest Export?",
  level: 'All Levels',
  track: 'weekly-drop',
  emoji: '⚽',
  badge: 'Global Game Champion',

  vocab: [
    { word:'newly-promoted', definition:'Recently moved up into a higher division or league.',                         example:'Arsenal host ___ Coventry City.',                                       distractors:['expansion','lucrative','reach'] },
    { word:'export',         definition:'A product or service that one country sells to other countries.',            example:'Football is one of the UK\u2019s biggest cultural ___s.',              distractors:['revenue','soft power','broadcast rights'] },
    { word:'reach',          definition:'The number of people or places something can access or influence.',           example:'The league has a global ___ of 188 countries.',                        distractors:['expansion','export','capitalise on'] },
    { word:'revenue',        definition:'Money that a business or organisation earns from its activities.',            example:'The league\u2019s global deals bring in enormous ___.',                 distractors:['reach','lucrative','newly-promoted'] },
    { word:'broadcast rights', definition:'Legal permission to show something on TV or online, usually paid for.',     example:'Broadcasters buy the ___ ___.',                                         distractors:['soft power','expansion','export'] },
    { word:'capitalise on',  definition:'To take advantage of a situation in order to gain a benefit.',                example:'The league wants to ___ ___ its growth.',                              distractors:['reach','revenue','expansion'] },
    { word:'lucrative',      definition:'Producing a lot of money; very profitable.',                                  example:'A ___ TV deal worth £12.25 billion.',                                  distractors:['newly-promoted','broadcast rights','soft power'] },
    { word:'expansion',      definition:'The process of becoming larger or growing into new markets.',                 example:'Masters talks about continuing ___ abroad.',                           distractors:['export','capitalise on','revenue'] },
    { word:'soft power',     definition:'The influence a country has through culture and reputation, rather than force or money.', example:'Football boosts the UK\u2019s ___ ___.',                    distractors:['lucrative','reach','newly-promoted'] },
  ],

  true_false: [
    { statement:'The new Premier League season starts on Friday 21 August 2026.',                 correct:true,  reveal:'✅ TRUE! The season kicks off a week later than usual because of the World Cup.' },
    { statement:'Arsenal\u2019s opening match is against Manchester City.',                        correct:false, reveal:'❌ FALSE! Arsenal host newly-promoted Coventry City, not Manchester City.' },
    { statement:'Coventry City were relegated from the Premier League last season.',               correct:false, reveal:'❌ FALSE! Coventry were promoted — they won the Championship to reach the Premier League.' },
    { statement:'About 3.2 billion people around the world watch the Premier League.',            correct:true,  reveal:'✅ TRUE! The league is watched in 188 countries by roughly 3.2 billion people.' },
    { statement:'Overseas broadcast deals are worth less money than UK domestic deals.',          correct:false, reveal:'❌ FALSE! Overseas deals are now worth more than UK domestic deals.' },
    { statement:'The league\u2019s global deals for 2025-2028 are worth over £12 billion.',        correct:true,  reveal:'✅ TRUE! The global broadcast and commercial deals are worth £12.25 billion.' },
  ],

  fix_mistakes: [
    { sentence:'"The Premier League is one of the UK\u2019s biggest <u>imports</u>."', hint:'The UK sells this to the world — it doesn\u2019t buy it in from abroad.', opts:['imports → IMPORTERS','imports → EXPORTS','imports → EXPANDS'], correct:1, fb:'✅ EXPORTS — the Premier League is something the UK sells to the rest of the world.' },
    { sentence:'"Overseas broadcast rights are now worth more than <u>within</u> UK rights."', hint:'Overseas deals overtook broadcasting rights made "within" the UK. What\'s a better way to say "within"?', opts:['within → INTERIOR','within → INSIDE','within → DOMESTIC'], correct:2, fb:'✅ DOMESTIC — broadcast rights made within the UK for UK viewers are called domestic rights.' },
    { sentence:'"Coventry City were <u>relegated</u> to the Premier League this season."', hint:'They went up the table, not down.', opts:['relegated → PROMOTED','relegated → DEMOTED','relegated → DOWNGRADED'], correct:0, fb:'✅ PROMOTED — Coventry won the Championship and moved up into the Premier League.' },
    { sentence:'"Richard Masters says the league\u2019s popularity is <u>shrinking</u>."', hint:'Masters said the opposite — it keeps getting bigger.', opts:['shrinking → REDUCING','shrinking → GROWING','shrinking → DECLINING'], correct:1, fb:'✅ GROWING — Masters says football continues to grow in popularity.' },
  ],

  sentences: [
    { words:['global','deals','worth','over','are','The','Premier','League\u2019s','£12','billion.'], answer:'The Premier League\u2019s global deals are worth over £12 billion.', hint:'💰 About the business side...' },
    { words:['fans','watch','Premier','League','Billions','of','football','in','188','countries.'], answer:'Billions of fans watch Premier League football in 188 countries.', hint:'🌍 About its global reach...' },
    { words:['newly-promoted','Arsenal','host','Coventry','City','at','the','Emirates.'], answer:'Arsenal host newly-promoted Coventry City at the Emirates.', hint:'⚽ About tomorrow\u2019s opener...' },
  ],
},

   
   'ichigo-ichie-once-in-a-lifetime-beginner': {
    id:    'ichigo-ichie-once-in-a-lifetime-beginner',
    title: 'Ichigo Ichie: One Time, One Meeting',
    level: 'Beginner',
    track: 'beginner',
    emoji: '⛩️',
    badge: 'Ichigo Ichie Explorer',

    vocab: [
      { word:'town',        definition:'A small place where people live',                          example:'Magome is a small ___ in the mountains of Japan.',            distractors:['waterfall','cup','practice'] },
      { word:'travellers',  definition:'People who travel, or move from place to place',           example:'Long ago, ___ stopped in Magome for one night.',              distractors:['guests','town','polite'] },
      { word:'relax',       definition:'To rest and feel calm, not stressed',                       example:'The bath is a quiet place to ___.',                           distractors:['practice','polite','sweet'] },
      { word:'guests',      definition:'People who visit a place, like a hotel or someone\u2019s home', example:'___ sleep on a soft bed called a futon.',                 distractors:['travellers','waterfall','cup'] },
      { word:'waterfall',   definition:'Water that falls from a high place, like a small cliff',    example:'There are two ___s near Magome.',                             distractors:['town','guests','hand-made'] },
      { word:'practice',    definition:'To do something again and again to get better at it',       example:'People ___ sitting under the cold water.',                    distractors:['relax','polite','sweet'] },
      { word:'sweet',       definition:'Tasting like sugar — the opposite of sour or salty',         example:'The rice cake has a ___ sauce on top.',                       distractors:['hand-made','polite','practice'] },
      { word:'hand-made',   definition:'Made by a person\u2019s hands, not by a machine',           example:'Every rice cake is ___, one at a time.',                       distractors:['sweet','town','waterfall'] },
      { word:'cup',         definition:'A small container you drink from',                          example:'The guest turns the ___ before drinking tea.',                distractors:['guests','town','waterfall'] },
      { word:'polite',      definition:'Having good manners; showing respect to other people',       example:'It is ___ to say thank you this way.',                        distractors:['sweet','relax','hand-made'] },
    ],

    grammar: {
      topic: 'Used to — talking about repeated past actions',
      rule:  'Use USED TO + base verb for things that happened again and again in the past, but not now. "Travellers used to stay one night." Never "use to" or "used to stayed".',
      exercises: [
        { sentence:'Travellers ___ stay in Magome for one night.',            answer:'used to', wrong:['use to','using to','uses to'], explain:'USED TO + base verb for a repeated past custom. Never "use to stay" or "uses to".' },
        { sentence:'People ___ stop in the town on their way to the next one.', answer:'used to', wrong:['use to','using to','uses to'], explain:'USED TO + base verb for a repeated past habit.' },
        { sentence:'The old inn ___ have guests every night.',                answer:'used to', wrong:['use to','using to','uses to'], explain:'USED TO + base verb — a regular thing that happened in the past.' },
        { sentence:'Visitors ___ walk between towns for days.',               answer:'used to', wrong:['use to','using to','uses to'], explain:'USED TO + base verb, describing an old routine.' },
      ],
    },

    grammar2: {
      topic: 'Present Simple — facts about places and customs',
      rule:  'Use present simple for facts that are always true. He/she/it + verb + -s. "Magome IS a small town." "Guests TURN the cup."',
      exercises: [
        { sentence:'Magome ___ a small town in the mountains.',   answer:'is',       wrong:['are','have','was'],   explain:'"Magome" = it → IS. A fact that is always true.' },
        { sentence:'Guests ___ the cup before drinking tea.',     answer:'turn',     wrong:['turns','turned','is turn'], explain:'"Guests" = plural → base form, no -s.' },
        { sentence:'The bath ___ not for washing.',               answer:'is',       wrong:['are','have','was'],   explain:'"The bath" = it → IS. A general fact about the bath.' },
        { sentence:'People ___ takigyo to feel calm.',            answer:'practice', wrong:['practices','practiced','is practice'], explain:'"People" = plural → base form, no -s.' },
      ],
    },

    sentences: [
      { words:['stopped','in','Magome','for','one','People','night.'],  answer:'People stopped in Magome for one night.', hint:'🏘️ About the town...' },
      { words:['turn','say','the','to','cup','thank','Guests','you.'],  answer:'Guests turn the cup to say thank you.',   hint:'🍵 About the tea ceremony...' },
      { words:['under','sit','water','the','feel','to','People','calm.'], answer:'People sit under the water to feel calm.', hint:'💧 About the waterfall...' },
    ],

    word_builder: [
      { word:'town',      definition:'A small place where people live' },
      { word:'guests',    definition:'People who visit a place' },
      { word:'waterfall', definition:'Water falling from a high place' },
      { word:'practice',  definition:'To do something again and again' },
      { word:'polite',    definition:'Having good manners' },
    ],

    true_false: [
      { statement:'Magome is more than 400 years old.',                                    correct:true,  reveal:'✅ TRUE! It\u2019s one of the old towns on the Nakasendo Trail.' },
      { statement:'Travellers used to stay in Magome for one month.',                       correct:false, reveal:'❌ FALSE! Travellers stayed for just one night — that\u2019s the whole idea of "ichigo ichie".' },
      { statement:'The wood bath at Tawaraya is used for washing with soap.',                correct:false, reveal:'❌ FALSE! No soap — the bath is just a quiet place to relax.' },
      { statement:'Takigyo means sitting under cold falling water.',                        correct:true,  reveal:'✅ TRUE! People practice takigyo to feel calm and strong.' },
      { statement:'Every gohei mochi rice cake is made by a machine.',                      correct:false, reveal:'❌ FALSE! Every rice cake is hand-made, so each one is a little different.' },
      { statement:'Guests turn the cup before drinking, to say thank you.',                 correct:true,  reveal:'✅ TRUE! It\u2019s a small, polite way to thank the person who made the tea.' },
    ],
  },

   'the-audit-files-tax-audit-upper-intermediate': {
    id:    'the-audit-files-tax-audit-upper-intermediate',
    title: 'The Audit Files',
    level: 'Tax English (Upper-Intermediate)',
    track: 'tax',
    emoji: '🔍',
    badge: 'Audit Ace',

    vocab: [
      { word:'invoice',           definition:'A document sent to a client asking them to pay for goods or services already provided.', example:'She sends every client an ___ once the work is finished.', distractors:['assessment notice','provision','audit trail'] },
      { word:'VAT',               definition:'Value Added Tax — a tax added to the price of most goods and services.',                 example:'Most goods and services include ___ in the price.',        distractors:['liability','deadline','back taxes'] },
      { word:'deadline',          definition:'The date by which something must be done.',                                              example:'She must reply before the ___.',                           distractors:['liability','provision','VAT'] },
      { word:'liability',         definition:'Money or debt — including tax — that a person or business legally owes.',                example:'Any unpaid tax owed is a legal ___.',                      distractors:['provision','deadline','VAT'] },
      { word:'tax audit',         definition:'An official examination of a business\u2019s financial records by the tax authorities.', example:'Anja\u2019s business has been selected for a ___.',        distractors:['audit trail','assessment notice','objection'] },
      { word:'assessment notice', definition:'The official document from the tax office stating exactly how much tax is owed.',        example:'The inspector will send an ___ stating exactly what she owes.', distractors:['tax audit','objection','back taxes'] },
      { word:'back taxes',        definition:'Tax from a previous period that was not paid at the time and is now owed.',              example:'An old, undeclared invoice can become ___, owed with interest.', distractors:['penalty interest','liability','provision'] },
      { word:'provision',         definition:'Money set aside in a company\u2019s accounts for an expected future cost or liability.', example:'Money set aside for a future cost is called a ___.',       distractors:['liability','invoice','audit trail'] },
      { word:'audit trail',       definition:'A clear, documented record of every step in a transaction, used as proof it was handled correctly.', example:'Clear contracts and records create a documented ___.', distractors:['tax audit','provision','objection'] },
      { word:'objection',         definition:'A formal, written request asking the tax office to review a decision you disagree with.', example:'If Anja disagrees with the notice, she can file an ___.',  distractors:['assessment notice','audit trail','back taxes'] },
      { word:'penalty interest',  definition:'Extra money charged on top of a tax bill because it was paid late.',                     example:'Paying late means extra ___ on top of the bill.',          distractors:['back taxes','liability','VAT'] },
    ],

    grammar: {
      topic: 'Passive Voice in audit and compliance documentation',
      rule:  'In audit English, passive voice (is/are/was/were + past participle) focuses on what happened rather than who did it. "The audit is conducted." "The notice is issued." "A provision must be supported."',
      exercises: [
        { sentence:'The tax audit ___ by an independent inspector.',              answer:'is conducted',        wrong:['conducts','was conduct','conducting'],       explain:'Present passive: is + past participle. The audit receives the action of being conducted.' },
        { sentence:'The assessment notice ___ once the review is complete.',      answer:'is issued',           wrong:['issues','was issue','issuing'],              explain:'Present passive: is + past participle, for a standard step in the process.' },
        { sentence:'Undeclared income ___ as back taxes, with interest added.',   answer:'is treated',          wrong:['treats','was treating','treating'],          explain:'Present passive for a general rule about how undeclared income is handled.' },
        { sentence:'A large provision ___ by a clear audit trail.',               answer:'must be supported',   wrong:['must support','supporting','supported'],     explain:'Modal passive: must + be + past participle. The provision receives the obligation.' },
      ],
    },

    grammar2: {
      topic: 'First Conditional — predicting audit outcomes',
      rule:  'First conditional: If + present simple → will + infinitive. Used to warn a client about real, likely consequences. "If you miss the deadline, you will owe penalty interest."',
      exercises: [
        { sentence:'If Anja ___ the deadline, she ___ extra penalty interest.',     answer:'misses / will owe',        wrong:['missed / would owe','will miss / owes','misses / would owe'],     explain:'First conditional: if + present simple (misses) → will + infinitive (will owe).' },
        { sentence:'If a provision ___ no audit trail, the inspector ___ it.',      answer:'has / will reject',        wrong:['had / would reject','will have / rejects','has / would reject'],  explain:'First conditional for a real, predictable outcome of missing documentation.' },
        { sentence:'If the figures ___ , Ben ___ a formal objection.',             answer:'don\'t match / will file', wrong:['didn\'t match / would file','won\'t match / files','don\'t match / would file'], explain:'First conditional: a real disagreement leads to a real next step.' },
        { sentence:'If cash payments ___ no receipt, they ___ suspicious.',        answer:'have / will look',         wrong:['had / would look','will have / look','have / would look'],        explain:'First conditional describing a general audit red flag.' },
      ],
    },

    sentences: [
      { words:['are','writing','to','formally','object','to','the','We','assessment','notice.'], answer:'We are writing to formally object to the assessment notice.', hint:'✍️ Opening the objection letter...' },
      { words:['records','show','different','figure','Our','own','a','for','the','period.'],      answer:'Our own records show a different figure for the period.',     hint:'📊 Explaining the disagreement...' },
      { words:['will','review','her','records','three','The','inspector','for','years.'],         answer:'The inspector will review her records for three years.',     hint:'🔍 About the scope of the audit...' },
    ],

    word_builder: [
      { word:'provision',   definition:'Money set aside for a future cost' },
      { word:'liability',   definition:'Money or debt legally owed' },
      { word:'objection',   definition:'A formal request to review a decision' },
      { word:'deadline',    definition:'The date by which something must be done' },
      { word:'invoice',     definition:'A document asking to be paid' },
      { word:'audit',       definition:'An official examination of records' },
    ],

    true_false: [
      { statement:'The inspector will review only Anja\u2019s current year of records.',   correct:false, reveal:'❌ FALSE! The letter is specific — three years of records, not just the current year.' },
      { statement:'An assessment notice states exactly how much tax is owed.',             correct:true,  reveal:'✅ TRUE! It\u2019s the official document confirming the final tax figure.' },
      { statement:'An undeclared old invoice simply disappears after two years.',          correct:false, reveal:'❌ FALSE! It becomes back taxes — owed with interest, not forgotten.' },
      { statement:'A large provision needs a clear audit trail to be accepted.',           correct:true,  reveal:'✅ TRUE! Without contracts and records, the inspector can simply reject the deduction.' },
      { statement:'Cash payments with no receipt are unlikely to attract attention.',      correct:false, reveal:'❌ FALSE! Cash with no receipt is exactly the kind of entry that catches an inspector\u2019s eye.' },
      { statement:'An objection is a formal written request to review a decision.',        correct:true,  reveal:'✅ TRUE! That\u2019s exactly what Anja files if she disagrees with the notice.' },
    ],
  },

    'benefit-test-intra-group-services-tax': {

    // ── IDENTITY ─────────────────────────────────────────────
    id:    'benefit-test-intra-group-services-tax',
    title: 'The Benefit Test Files',
    level: 'Tax English (B2/C1)',
    track: 'tax',
    emoji: '⚖️',
    badge: 'Benefit Test Defender',

    // ── VOCAB ────────────────────────────────────────────────
    vocab: [
      { word:'benefit test',            definition:'The test used to decide whether an intra-group charge reflects a genuine, identifiable benefit to the recipient — not just a cost the parent group wanted to share out.', example:'The charge must pass the ___ ___ before it can be billed to the subsidiary.', distractors:['cost pool','allocation key','disguised dividend'] },
      { word:'shareholder activity',    definition:'Something a parent does purely because it owns the subsidiary — like its own reporting or governance — which brings no separate benefit to the subsidiary and shouldn\'t be charged.', example:'Protecting the parent\'s own regulatory position is a ___ ___, not a chargeable service.', distractors:['duplicate service','cost-plus method','burden of proof'] },
      { word:'duplicate service',       definition:'A centrally-billed service that repeats work the subsidiary already does itself, or already buys locally, adding no real extra value.', example:'If the local team already does this work, the central charge may be a ___ ___.', distractors:['benefit test','allocation key','arm\'s length mark-up'] },
      { word:'cost pool',               definition:'The total costs of a shared function — like IT or HR — gathered together before being split out and charged to different group entities.', example:'The IT ___ ___ is split among subsidiaries using an allocation key.', distractors:['shareholder activity','disguised dividend','burden of proof'] },
      { word:'allocation key',          definition:'The metric — headcount, revenue, users, transactions — used to divide a cost pool fairly among the entities that actually benefit from it.', example:'Headcount is not always a fair ___ ___ for an IT cost pool.', distractors:['cost-plus method','duplicate service','benefit test'] },
      { word:'low value-adding intra-group service', definition:'Routine, support-type services — payroll, IT helpdesk — that add limited value and can often use a simplified, lower-scrutiny pricing approach (known as LVAIS).', example:'Payroll and helpdesk support are classic examples of a ___ ___-___ ___ ___.', distractors:['shareholder activity','arm\'s length mark-up','cost pool'] },
      { word:'arm\'s length mark-up',   definition:'The profit margin added on top of costs so an intra-group charge reflects what unrelated companies would genuinely have agreed to pay.', example:'A cost-plus charge needs an ___ ___ ___-___ to be defensible.', distractors:['cost pool','duplicate service','benefit test'] },
      { word:'cost-plus method',        definition:'A transfer pricing method that prices a service at its cost, plus an agreed profit margin on top.', example:'The LVAIS bundle is priced using the ___-___ ___.', distractors:['allocation key','disguised dividend','burden of proof'] },
      { word:'burden of proof',         definition:'The responsibility to provide evidence supporting a position — in many countries, it\'s the taxpayer who must justify an intra-group charge, not the authority who must disprove it.', example:'In most jurisdictions, the taxpayer carries the ___ ___ ___.', distractors:['cost pool','shareholder activity','arm\'s length mark-up'] },
      { word:'disguised dividend',      definition:'A payment dressed up as a service fee that, in substance, just shifts profit to the parent without any real service behind it.', example:'With no real service behind it, the fee looks like a ___ ___.', distractors:['benefit test','allocation key','cost-plus method'] },
    ],

    // ── GRAMMAR 1: Passive Voice ──────────────────────────────
    grammar: {
      topic: 'Passive Voice in transfer pricing documentation',
      rule:  'In transfer pricing advice, passive voice (is/are/was/were + past participle) focuses on what happened to the charge or the cost pool, rather than who acted. "The cost pool is split." "The charge was challenged." Very common in TP reports and audit correspondence.',
      exercises: [
        { sentence:'The IT cost pool ___ among subsidiaries using an allocation key.',           answer:'is split',      wrong:['splits','was splitting','has split'],      explain:'Present passive: is + past participle. The cost pool receives the action of being split.' },
        { sentence:'The management fee ___ by the Dutch tax authority last year.',               answer:'was challenged',wrong:['challenged','challenges','has challenge'], explain:'Past passive: was + past participle. A completed audit event.' },
        { sentence:'Routine support services ___ using a simplified LVAIS approach.',            answer:'can be priced', wrong:['can price','are pricing','priced'],         explain:'Modal passive: can + be + past participle. The services receive the possible action.' },
        { sentence:'A duplicate charge ___ if the local team already performs the same work.',   answer:'is unlikely to be accepted', wrong:['unlikely accepts','is unlikely accepting','unlikely accepted'], explain:'Passive infinitive after "is unlikely to be": be + past participle.' },
      ],
    },

    // ── GRAMMAR 2: Modal verbs of possibility ─────────────────
    grammar2: {
      topic: 'Modal verbs of possibility — might / could / can in benefit-test judgement calls',
      rule:  'CAN expresses a real, established possibility. COULD expresses something possible but not certain — useful when a judgement call is genuinely close. MIGHT expresses a weaker, more tentative possibility. TP reviewers use these constantly when a case isn\'t clear-cut.',
      exercises: [
        { sentence:'A rebrand imposed with zero local input ___ look more like a shareholder activity.', answer:'can', wrong:['must', 'will always', "can't"], explain:'"Can" — a real, established possibility given the facts described.' },
        { sentence:'This charge ___ be a duplicate service — it depends on whether real extra value is added.', answer:'could', wrong:['must', 'will certainly', "can't possibly"], explain:'"Could" signals a genuine possibility, not a certainty — the case needs more evidence.' },
        { sentence:'Even a well-documented LVAIS bundle ___ still be queried by an auditor.', answer:'might', wrong:['must always', "can't", 'will never'], explain:'"Might" — a weaker, tentative possibility, appropriate for a routine but not risk-free charge.' },
        { sentence:'A cost charged without any allocation key rationale ___ fail on review.', answer:'can', wrong:['must', "can't", 'will never'], explain:'"Can" — a real and fairly likely outcome given poor documentation.' },
      ],
    },

    // ── SENTENCE BUILDER ────────────────────────────────────
    sentences: [
      {
        words:  ['pool', 'a', 'allocation', 'is', 'cost', 'key', 'split', 'fair', 'a', 'using'],
        answer: 'a cost pool is split using a fair allocation key',
        hint:   '🔑 How should shared costs be divided among subsidiaries?',
      },
      {
        words:  ['charged', 'shareholder', 'activities', 'be', 'to', 'subsidiaries', 'shouldn\'t'],
        answer: 'shareholder activities shouldn\'t be charged to subsidiaries',
        hint:   '🏢 What does the parent alone benefit from?',
      },
      {
        words:  ['have', 'would', 'company', 'the', 'benefit', 'test', 'independent', 'an', 'paid', 'asks', 'whether'],
        answer: 'the benefit test asks whether an independent company would have paid',
        hint:   '⚖️ What is the core question of the benefit test?',
      },
      {
        words:  ['fail', 'often', 'services', 'duplicate', 'the', 'benefit', 'test'],
        answer: 'duplicate services often fail the benefit test',
        hint:   '🔁 What happens when work is billed twice?',
      },
    ],

    // ── WORD BUILDER ────────────────────────────────────────
    word_builder: [
      { word:'allocation',  definition:'The metric used to fairly split a shared cost' },
      { word:'shareholder', definition:'Related to owning, not benefiting from, a subsidiary' },
      { word:'duplicate',   definition:'Repeating work that\'s already being done locally' },
      { word:'disguised',   definition:'Dressed up to look like something else' },
      { word:'markup',      definition:'Profit added on top of cost' },
      { word:'burden',      definition:'A responsibility someone must carry — here, of proof' },
    ],

    // ── TRUE / FALSE ─────────────────────────────────────────
    true_false: [
      { statement:'A shareholder activity can be freely charged to subsidiaries simply because the parent decided to do it.',  correct:false, reveal:'❌ FALSE. The benefit test looks at whether the subsidiary genuinely benefits — a parent\'s own decision doesn\'t, by itself, make it chargeable.' },
      { statement:'Centralised cybersecurity monitoring that clearly reduces local risk can pass the benefit test.',           correct:true,  reveal:'✅ TRUE. When subsidiaries get a real, identifiable benefit — like reduced risk and lower local spend — the service passes the benefit test.' },
      { statement:'A good allocation key should reflect how the cost actually relates to the benefit received.',              correct:true,  reveal:'✅ TRUE. A defensible allocation key tracks the real driver of benefit — usage, revenue, headcount — not just what\'s convenient for HQ.' },
      { statement:'Duplicate services always pass the benefit test, as long as HQ documents them properly.',                  correct:false, reveal:'❌ FALSE. Good documentation doesn\'t fix duplication — if the group service repeats local work with nothing materially different added, it still fails.' },
      { statement:'Low value-adding intra-group services (LVAIS) can sometimes use a simplified pricing approach.',           correct:true,  reveal:'✅ TRUE. Routine, support-type services can use an agreed, modest mark-up rather than a full benchmarking study each time.' },
      { statement:'The arm\'s length mark-up concept only matters for goods, never for services.',                            correct:false, reveal:'❌ FALSE. Intra-group services need an arm\'s length mark-up too — the same principle applies to services as to goods.' },
      { statement:'In many jurisdictions, the taxpayer carries the burden of proof to justify an intra-group charge.',        correct:true,  reveal:'✅ TRUE. It\'s commonly the taxpayer\'s job to show the charge is genuine and properly priced.' },
      { statement:'A disguised dividend is simply another name for a properly priced management fee.',                       correct:false, reveal:'❌ FALSE. A disguised dividend is the opposite — a payment that looks like a service fee but is really just profit-shifting.' },
    ],

  },

     'the-year-end-meeting-reporting-intermediate': {

    id:    'the-year-end-meeting-reporting-intermediate',
    title: 'The Year-End Meeting',
    level: 'Tax & Financial Reporting English (B1/B2)',
    track: 'tax',
    emoji: '📊',
    badge: 'Statement Sleuth',

    // ── VOCAB ────────────────────────────────────────────────
    vocab: [
      { word:'income statement',    definition:'A report that shows a company\'s revenue, costs, and profit or loss over a set period of time.', example:'Sabine prepares Frau Keller\'s annual ___ ___ every January.', distractors:['balance sheet','cash flow statement','forecast'] },
      { word:'balance sheet',       definition:'A snapshot of what a company owns and owes on one specific date.', example:'The ___ ___ shows exactly what the café owns and owes on 31 December.', distractors:['income statement','profit margin','working capital'] },
      { word:'revenue',             definition:'The total money a business earns from sales, before any costs are taken away.', example:'Frau Keller\'s ___ is up 12% this year.', distractors:['net income','liquidity','retained earnings'] },
      { word:'gross profit',        definition:'The profit left after subtracting the direct cost of producing goods or services from revenue.', example:'Even though sales rose, her ___ ___ barely grew because ingredient costs rose too.', distractors:['shareholder equity','working capital','forecast'] },
      { word:'working capital',     definition:'The money a business has available for its day-to-day running, after short-term debts are covered.', example:'Unpaid supplier invoices mean her ___ ___ is tighter than last year.', distractors:['gross profit','cash flow statement','profit margin'] },
      { word:'cash flow statement', definition:'A report showing the cash that actually moved in and out of a business during a period.', example:'Sabine points to the ___ ___ ___ to explain where the money actually went.', distractors:['income statement','balance sheet','net income'] },
      { word:'liquidity',           definition:'How easily a business can turn its assets into cash to pay short-term bills.', example:'New equipment and unpaid invoices both affect her ___.', distractors:['revenue','retained earnings','forecast'] },
      { word:'forecast',            definition:'An estimate of a company\'s future income and costs, based on current trends.', example:'Sabine will prepare a ___ for next year, based on this year\'s trends.', distractors:['balance sheet','shareholder equity','working capital'] },
      { word:'profit margin',       definition:'The percentage of revenue that is left over as profit after all costs.', example:'Her ___ ___ shrank slightly, even with more customers.', distractors:['gross profit','liquidity','cash flow statement'] },
      { word:'retained earnings',   definition:'Profit from previous years that a business keeps instead of paying out to its owners.', example:'They discuss reinvesting her ___ ___ into a new espresso machine.', distractors:['net income','revenue','forecast'] },
      { word:'shareholder equity',  definition:'The value left for the owners after all liabilities are subtracted from all assets.', example:'A stronger balance sheet usually means higher ___ ___.', distractors:['working capital','cost of goods sold','liquidity'] },
      { word:'net income',          definition:'The final profit figure after every expense, tax, and cost has been subtracted from revenue.', example:'After every cost is subtracted, the ___ ___ figure appears at the bottom of the statement.', distractors:['gross profit','revenue','forecast'] },
    ],

    // ── GRAMMAR 1: Passive Voice ──────────────────────────────
    grammar: {
      topic: 'Passive Voice in financial reporting English',
      rule:  'Present passive: is/are + past participle. Past passive: was/were + past participle. In financial reporting, passive voice focuses on what the numbers show, not who calculated them. "Profit is shown." "The invoice was paid late."',
      exercises: [
        { sentence:'Gross profit ___ by subtracting the cost of goods sold from revenue.', answer:'is calculated', wrong:['calculates','was calculate','has calculate'], explain:'Present passive: is + past participle. A standard, ongoing rule of how the figure is worked out.' },
        { sentence:'Several supplier invoices ___ unpaid before the year-end review.', answer:'were left', wrong:['left','are leaving','has left'], explain:'Past passive: were + past participle. A completed situation found during the review.' },
        { sentence:'A forecast ___ every January, based on the previous year\'s trends.', answer:'is prepared', wrong:['prepares','was preparing','has prepare'], explain:'Present passive for a standard yearly step: is + past participle.' },
        { sentence:'The new espresso machine ___ using this year\'s retained earnings.', answer:'could be financed', wrong:['could finance','financing','finance'], explain:'Modal passive: could + be + past participle. The machine receives the possible action.' },
      ],
    },

    // ── GRAMMAR 2: Zero Conditional ───────────────────────────
    grammar2: {
      topic: 'Zero Conditional — general truths about financial statements',
      rule:  'Zero conditional: If + present simple, present simple. Used for facts and rules that are always true about how financial statements work. "If costs rise faster than revenue, profit margin shrinks."',
      exercises: [
        { sentence:'If a business ___ more than it spends, it ___ a profit.', answer:'earns / makes', wrong:['earned / made','will earn / will make','earns / made'], explain:'Zero conditional: present simple in both clauses for a rule that is always true.' },
        { sentence:'If invoices ___ unpaid, working capital ___ tighter.', answer:'stay / gets', wrong:['stayed / got','will stay / will get','stay / got'], explain:'Zero conditional describing a general cause and effect in cash management.' },
        { sentence:'If costs ___ faster than revenue, the profit margin ___.', answer:'grow / shrinks', wrong:['grew / shrank','will grow / will shrink','grow / shrank'], explain:'Zero conditional: a repeatable financial truth, not a one-off prediction.' },
        { sentence:'If a company ___ its retained earnings, shareholder equity ___.', answer:'keeps / increases', wrong:['kept / increased','will keep / will increase','keeps / increased'], explain:'Zero conditional for a definitional truth about how equity builds up over time.' },
      ],
    },

    // ── SENTENCE BUILDER ────────────────────────────────────
    sentences: [
      { words:['profit', 'the', 'thing', 'and', 'same', 'cash', 'flow', 'not', 'are'], answer:'profit and cash flow are not the same thing', hint:'☕ What confuses Frau Keller most?' },
      { words:['tighter', 'working', 'is', 'capital', 'her'], answer:'her working capital is tighter', hint:'💶 Why is her cash situation getting harder?' },
      { words:['a', 'is', 'estimate', 'forecast', 'future', 'of', 'costs', 'an'], answer:'a forecast is an estimate of future costs', hint:'📈 What is Sabine preparing for next year?' },
      { words:['unpaid', 'affect', 'invoices', 'liquidity'], answer:'unpaid invoices affect liquidity', hint:'🧾 What is one reason the bank account is empty?' },
    ],

    // ── WORD BUILDER ────────────────────────────────────────
    word_builder: [
      { word:'revenue',    definition:'Money earned from sales, before costs' },
      { word:'liquidity',  definition:'How easily assets turn into cash' },
      { word:'forecast',   definition:'An estimate of future income and costs' },
      { word:'balance',    definition:'A snapshot of what a company owns and owes' },
      { word:'retained',   definition:'Kept in the business, not paid out' },
      { word:'margin',     definition:'The percentage of revenue left as profit' },
    ],

    // ── TRUE / FALSE ─────────────────────────────────────────
    true_false: [
      { statement:'The income statement shows what a company owns and owes on one date.',       correct:false, reveal:'❌ FALSE! That\'s the balance sheet\'s job — the income statement covers a whole period, not a single date.' },
      { statement:'Frau Keller\'s revenue grew 12% this year.',                                  correct:true,  reveal:'✅ TRUE! But her gross profit barely grew, because her coffee and milk costs rose too.' },
      { statement:'A profitable business always has plenty of cash sitting in the bank.',        correct:false, reveal:'❌ FALSE! Profit and cash aren\'t the same — unpaid invoices and new equipment can leave a profitable business short on cash.' },
      { statement:'Working capital measures whether a business can cover its short-term debts.',  correct:true,  reveal:'✅ TRUE! That\'s exactly what working capital shows — day-to-day financial breathing room.' },
      { statement:'Gross profit is calculated after subtracting every business expense, including rent.', correct:false, reveal:'❌ FALSE! Gross profit only subtracts the direct cost of goods sold — not rent, salaries, or other overheads.' },
      { statement:'Liquidity describes how easily assets can be turned into cash.',                correct:true,  reveal:'✅ TRUE! That\'s the whole idea of liquidity — speed and ease of converting assets into usable cash.' },
      { statement:'Sabine suggests reinvesting retained earnings into a new espresso machine.',    correct:true,  reveal:'✅ TRUE! Instead of paying it all out, she suggests putting last year\'s kept profit back into the business.' },
      { statement:'A forecast is a record of last year\'s completed transactions.',                correct:false, reveal:'❌ FALSE! A forecast looks forward — it estimates future income and costs, not the past.' },
    ],

  },

  

'weekly-drop-issue-018': {
  id:    'weekly-drop-issue-018',
  title: "The Weekly Drop - Issue 018 - Volkswagen's Reckoning: Angry Workers, Radical Cuts",
  level: 'All Levels',
  track: 'weekly-drop',
  emoji: '🚗',
  badge: 'Crunch Talks Champion',

  vocab: [
    { word:'restructuring',    definition:'The process of reorganising a company, often to cut costs or become more efficient.', example:"Blume's ___ plan includes 50,000 job cuts.",                  distractors:['workforce','tariff','viable'] },
    { word:'crunch talks',     definition:'Urgent, high-pressure negotiations that need to reach a decision quickly.',           example:'Workers and management began ___ this week.',                distractors:['overheads','redundancy','competitiveness'] },
    { word:'workforce',        definition:'All the people who work for a company.',                                             example:'Volkswagen has a ___ of around 630,000 people.',              distractors:['works council','tariff','restructuring'] },
    { word:'tariff',           definition:'A tax added to goods when they cross a border into another country.',                example:'New ___s cost Volkswagen billions of euros a year.',         distractors:['overheads','viable','redundancy'] },
    { word:'competitiveness',  definition:'The ability of a company to compete successfully against its rivals.',               example:"The cuts protect Volkswagen's ___.",                          distractors:['workforce','crunch talks','works council'] },
    { word:'overheads',        definition:'The regular costs of running a business, such as rent, energy, and admin.',          example:'Blume wants to bring ___ under control.',                    distractors:['tariff','viable','restructuring'] },
    { word:'works council',    definition:'A group elected by employees to represent their interests in talks with management.', example:'The ___ represents the workers in these talks.',             distractors:['competitiveness','crunch talks','overheads'] },
    { word:'redundancy',       definition:'The loss of a job because a company no longer needs that role.',                     example:'Labour opposes mandatory ___s.',                              distractors:['workforce','tariff','viable'] },
    { word:'viable',           definition:'Able to work successfully and keep going, especially financially.',                  example:'Some factories may not stay ___ after 2030.',                distractors:['restructuring','works council','overheads'] },
  ],

  true_false: [
    { statement:'Volkswagen workers questioned CEO Oliver Blume in Wolfsburg this week.',        correct:true,  reveal:'✅ TRUE! The first chance for workers to grill Blume directly on his restructuring plan.' },
    { statement:'Volkswagen plans to cut 50,000 more jobs.',                                     correct:true,  reveal:'✅ TRUE! That is on top of the 50,000 job cuts workers had already agreed to earlier.' },
    { statement:'No German factories are at risk of closing.',                                   correct:false, reveal:'❌ FALSE. Management says some factories may have to close if they cannot stay profitable.' },
    { statement:'Chinese carmakers are strong competitors for Volkswagen.',                       correct:true,  reveal:'✅ TRUE! Chinese rivals now build cheaper electric cars, taking sales away from VW.' },
    { statement:'New tariffs are saving Volkswagen money.',                                       correct:false, reveal:'❌ FALSE. Tariffs are actually costing Volkswagen billions of euros every year.' },
    { statement:'The works council says trust in Blume is completely destroyed.',                correct:false, reveal:'❌ FALSE. Cavallo said trust was damaged, but not yet beyond repair.' },
  ],

  fix_mistakes: [
    { sentence:'"Volkswagen wants to <u>hire</u> 50,000 more workers."', hint:'The real plan goes in the opposite direction — fewer jobs, not more.', opts:['hire → CUT','hire → PROMOTE','hire → TRAIN'], correct:0, fb:'✅ CUT — Volkswagen wants to cut 50,000 more jobs, not hire more.' },
    { sentence:'"New tariffs are <u>saving</u> Volkswagen billions of euros."', hint:'Tariffs are a tax on trade — they don\u2019t save companies money.', opts:['saving → EARNING','saving → COSTING','saving → REFUNDING'], correct:1, fb:'✅ COSTING — new tariffs are costing Volkswagen billions of euros a year.' },
    { sentence:'"Daniela Cavallo leads Volkswagen\u2019s <u>marketing team</u>."', hint:'She actually represents the workers, not the marketing department.', opts:['marketing team → SALES TEAM','marketing team → WORKS COUNCIL','marketing team → BOARD OF DIRECTORS'], correct:1, fb:'✅ WORKS COUNCIL — Daniela Cavallo is the chair of VW\u2019s works council.' },
    { sentence:'"Volkswagen\u2019s Target Vision 2030 plan wants to <u>double</u> its model lineup."', hint:'The real plan makes the lineup much smaller, not bigger.', opts:['double → EXPAND','double → REBUILD','double → HALVE'], correct:2, fb:'✅ HALVE — the plan aims to cut Volkswagen\u2019s model lineup in half.' },
  ],

  sentences: [
    { words:['Volkswagen','wants','to','cut','50,000','more','jobs.'],                answer:'Volkswagen wants to cut 50,000 more jobs.',                hint:'🏭 About the scale of the cuts...' },
    { words:['Chinese','rivals','now','build','cheaper','electric','cars.'],           answer:'Chinese rivals now build cheaper electric cars.',           hint:'🇨🇳 About the competition...' },
    { words:['Trust','in','Blume','has','been','damaged,','but','not','beyond','repair.'], answer:'Trust in Blume has been damaged, but not beyond repair.', hint:'🤝 About the works council...' },
  ],

  word_builder: [
    { word:'restructuring', definition:'Reorganising a company to cut costs or improve efficiency' },
    { word:'workforce',     definition:'All the people who work for a company' },
    { word:'tariff',        definition:'A tax on goods crossing a border' },
    { word:'redundancy',    definition:'Losing a job because it is no longer needed' },
    { word:'viable',        definition:'Able to keep working successfully, especially financially' },
  ],

  quiz_boss: [
    { q:'Which sentence correctly uses the passive voice to describe the job cuts?', opts:['Volkswagen cuts 50,000 more jobs.','50,000 more jobs are being cut.','50,000 more jobs are cutting themselves.'], correct:1 },
    { q:'Which sentence correctly reports what Cavallo said, with the right backshift in tense?', opts:['Cavallo said trust has been damaged.','Cavallo said trust had been damaged.','Cavallo say trust was damaged.'], correct:1 },
    { q:'Which word best describes the tense negotiations between Blume and workers?', opts:['crunchy','crackle','crunch'], correct:2 },
    { q:'Which sentence uses a natural idiom to describe a very tense meeting?', opts:['The meeting was a walk in the park.','You could cut the tension with a knife.','The whole thing went off without a hitch.'], correct:1 },
    { q:'Which sentence uses a relative pronoun correctly?', opts:['Daniela Cavallo, which heads the works council, challenged the decision.','Daniela Cavallo, who heads the works council, challenged the decision.','Daniela Cavallo, whose heads the works council, challenged the decision.'], correct:0 },
  ],
},

   

'china-robot-games-beginner': {
  id:    'china-robot-games-beginner',
  title: "Robot Race Day - China's Robot Games",
  level: 'Beginner',
  track: 'beginner',
  emoji: '🤖',
  badge: 'Robot Race Day',

  vocab: [
    { word:'robot',     definition:'A machine that can move and do things by itself.',        example:'A ___ is a machine that can move and do things.',        distractors:['job','future','crash'] },
    { word:'race',      definition:'When people (or robots!) run fast to see who is fastest.', example:'They had a ___ in Beijing.',                              distractors:['job','carry','clever'] },
    { word:'fall down',  definition:'To go down to the ground suddenly, not on purpose.',       example:'Some robots ___ ___ during the race.',                    distractors:['crash','help','carry'] },
    { word:'crash',     definition:'To hit something hard, by accident.',                       example:'One robot ran fast and started to ___ into a cushion.',   distractors:['fall down','carry','help'] },
    { word:'carry',     definition:'To hold something and take it somewhere.',                  example:'People ___ the robots away.',                             distractors:['crash','help','job'] },
    { word:'job',       definition:'Work that a person (or a robot!) does.',                    example:'Robots can do many ___s in factories.',                   distractors:['race','future','clever'] },
    { word:'factory',   definition:'A big building where people make things.',                  example:'Robots work in a big ___.',                               distractors:['race','job','future'] },
    { word:'future',    definition:'The time that comes after now.',                            example:'Robots are important for the ___.',                       distractors:['job','factory','clever'] },
    { word:'clever',    definition:'Able to learn and think well.',                             example:'Robots are ___, but not perfect.',                        distractors:['future','job','help'] },
    { word:'help',      definition:'To do something useful for someone.',                       example:'People stay near robots to ___ them.',                    distractors:['carry','crash','race'] },
  ],

  true_false: [
    { statement:'The robot race happened in Tokyo, Japan.',                     correct:false, reveal:'❌ FALSE. It happened in Beijing, China.' },
    { statement:'Some robots crash into soft cushions.',                        correct:true,  reveal:'✅ TRUE! Some robots run too fast and cannot stop.' },
    { statement:'China Media Group organised the robot games.',                 correct:true,  reveal:'✅ TRUE! They wanted to show new robots to the world.' },
    { statement:'Robots only run races — they don\'t do any other jobs.',       correct:false, reveal:'❌ FALSE. Robots also work in factories.' },
    { statement:'Robots sometimes need people to help them.',                   correct:true,  reveal:'✅ TRUE! Robots are clever, but not perfect yet.' },
    { statement:'Robots are perfect and never make mistakes.',                  correct:false, reveal:'❌ FALSE. Robots are clever, but they are not perfect.' },
  ],

  sentences: [
    { words:['Robots','had','a','race','in','Beijing.'],           answer:'Robots had a race in Beijing.',           hint:'🏃 About the race...' },
    { words:['Robots','also','work','in','big','factories.'],      answer:'Robots also work in big factories.',      hint:'🏭 About the jobs...' },
    { words:['People','still','need','to','help','robots.'],       answer:'People still need to help robots.',       hint:'🔮 About the future...' },
  ],

  word_builder: [
    { word:'robot',   definition:'A machine that can move and do things' },
    { word:'race',    definition:'When people or robots run fast to see who is fastest' },
    { word:'factory', definition:'A big building where people make things' },
    { word:'future',  definition:'The time that comes after now' },
    { word:'help',    definition:'To do something useful for someone' },
  ],

  quiz_boss: [
    { q:'The robot ___ (run) very fast every race.',   opts:['run','runs','running'],  correct:1 },
    { q:'Yesterday, one robot ___ (fall) down.',       opts:['fall','falls','fell'],   correct:2 },
    { q:'This robot is ___ than that one. (fast)',     opts:['fast','faster','fastest'], correct:1 },
    { q:'Robots ___ working in factories now.',        opts:['is','are','am'],         correct:1 },
    { q:'In the future, robots ___ do more jobs.',     opts:['will','did','was'],      correct:0 },
  ],
},

   'china-robot-games-intermediate': {
  id:    'china-robot-games-intermediate',
  title: "Rise of the Robots - China's Humanoid Robot Games",
  level: 'Intermediate',
  track: 'intermediate',
  emoji: '🤖',
  badge: 'Robot Games',

  vocab: [
    { word:'humanoid',     definition:'Having a human-like shape or form, especially about a robot',           example:'___ robots competed in the world\u2019s first robot games.',              distractors:['autonomous','showcase','haywire'] },
    { word:'showcase',     definition:'To display something in order to show off its best qualities',          example:'The event is designed to ___ how far robots have come.',                 distractors:['capability','automation','handler'] },
    { word:'capabilities', definition:'The abilities or skills something has to perform a task',                example:'The games test robot ___ under real conditions.',                        distractors:['stretcher','cushion','haywire'] },
    { word:'automation',   definition:'The use of machines or technology to do work without people',            example:'Robotic ___ is already replacing human labour in factories.',            distractors:['handler','showcase','humanoid'] },
    { word:'autonomous',   definition:'Able to act independently, without human control',                       example:'Fully ___ robots from science fiction are still far off.',              distractors:['humanoid','unsurprising','handler'] },
    { word:'haywire',      definition:'Behaving in an uncontrolled or malfunctioning way (informal)',           example:'Humans stay close in case the machines go ___.',                         distractors:['autonomous','capable','cushioned'] },
    { word:'head start',   definition:'An advantage that lets someone begin early or get ahead of others',      example:'China hopes the games show it has a ___ ___ in robotics.',               distractors:['cushioned edge','handler role','autonomous lead'] },
    { word:'stretcher',    definition:'A flat frame used to carry someone (or something) that cannot walk',     example:'Fallen robots are carried away on a ___.',                                distractors:['cushion','handler','showcase'] },
  ],

  grammar: {
    topic: 'Comparatives & "the + comparative..., the + comparative..."',
    rule:  'Comparative adjectives compare two things: more capable, faster, better. The pattern "THE + comparative, THE + comparative" shows two things changing together: "The more advanced robots become, the more jobs they threaten."',
    exercises: [
      { sentence:'Robots are becoming ___ than ever before.',                                  answer:'more capable', wrong:['capable','most capable','capablest'], explain:'"Capable" is a longer adjective, so we add MORE, not -er. "More capable than ever."' },
      { sentence:'___ advanced robots become, the more jobs they are likely to threaten.',       answer:'The more',      wrong:['So','As more','How more'],           explain:'"The more X, the more Y" shows two things changing together — a very common structure in news English.' },
      { sentence:'This year\u2019s robots moved ___ than last year\u2019s models.',              answer:'more smoothly', wrong:['smoothlier','most smoothly','smoothly more'], explain:'Adverbs ending in -ly form the comparative with MORE, not -er.' },
      { sentence:'The race was ___ exciting than anyone expected.',                              answer:'far more',      wrong:['far most','farer','more far'],       explain:'"Far more" intensifies a comparative — much stronger than just "more".' },
    ],
  },

  grammar2: {
    topic: 'Modals of Deduction (must have) & First Conditional',
    rule:  'MUST HAVE + past participle expresses a confident guess about the past, based on evidence: "That robot must have crashed at full speed" (the damage proves it). First conditional: If + present simple → will + infinitive, for a real, likely future outcome.',
    exercises: [
      { sentence:'Judging by all the damage, that robot ___ crashed into the cushion at full speed.', answer:'must have', wrong:['can have','would have','should have'], explain:'"Must have" + past participle = a confident deduction about the past, based on clear evidence.' },
      { sentence:'If robots keep improving, they ___ more human jobs.',                              answer:'will replace', wrong:['would replace','replaced','are replacing'], explain:'First conditional: if + present simple → will + infinitive, for a real, likely outcome.' },
      { sentence:'Factory workers now risk ___ their jobs to automation.',                            answer:'losing',       wrong:['to lose','lose','lost'],             explain:'"Risk" is followed by a gerund (-ing), not an infinitive: "risk losing", not "risk to lose".' },
      { sentence:'Given how fast it was moving, the engineers ___ expected it to crash.',              answer:'must have',    wrong:['can have','will have','should'],     explain:'"Must have expected" — a confident guess about what the engineers believed, based on the robot\u2019s design.' },
    ],
  },

  sentences: [
    { words:['Robots','ran','full','speed','into','a','giant','cushion'],                 answer:'Robots ran full speed into a giant cushion',                 hint:'🏃 About the robot race...' },
    { words:['Robotic','automation','is','increasingly','replacing','human','labour'],     answer:'Robotic automation is increasingly replacing human labour', hint:'🏭 About the factories...' },
    { words:['Fully','autonomous','robots','are','likely','still','far','off'],            answer:'Fully autonomous robots are likely still far off',          hint:'🔮 About the future...' },
    { words:['Human','handlers','carry','the','fallen','robots','away','on','stretchers'], answer:'Human handlers carry the fallen robots away on stretchers', hint:'🚑 About what happens after a crash...' },
  ],

  word_builder: [
    { word:'humanoid',     definition:'Having a human-like shape or form' },
    { word:'automation',   definition:'Machines doing work without people' },
    { word:'autonomous',   definition:'Able to act independently, without control' },
    { word:'capabilities', definition:'The abilities to perform a task' },
    { word:'showcase',     definition:'To display something to show it off' },
    { word:'haywire',      definition:'Behaving in an uncontrolled, malfunctioning way' },
  ],

  true_false: [
    { statement:'A robot unsurprisingly beat Usain Bolt\u2019s 100-metre sprint record at the games.',     correct:true,  reveal:'✅ TRUE! At the World Humanoid Robot Games in Beijing, a robot beat the human sprint record.' },
    { statement:'Every robot finished its race perfectly, with no accidents at all.',                     correct:false, reveal:'❌ FALSE! Many robots crashed into safety cushions and were carried away by handlers on stretchers.' },
    { statement:'The World Humanoid Robot Games were organised by a private American tech company.',      correct:false, reveal:'❌ FALSE! The event was organised by China Media Group (CMG), not a US company.' },
    { statement:'Robotic automation is already replacing human labour in factories.',                     correct:true,  reveal:'✅ TRUE! The report says automation is increasingly replacing human workers in manufacturing.' },
    { statement:'Fully autonomous robots, like those in science fiction, already exist today.',           correct:false, reveal:'❌ FALSE! The report says fully autonomous robots are likely still far off.' },
    { statement:'Humans still need to stay close to robots in case they malfunction.',                    correct:true,  reveal:'✅ TRUE! Humans are still needed for when the machines "go haywire."' },
    { statement:'China\u2019s robotics industry hopes the games show it has a "head start" in the future economy.', correct:true, reveal:'✅ TRUE! Organisers said robots represent "the future we will all face together."' },
    { statement:'"Showcase" means to hide something from public view.',                                   correct:false, reveal:'❌ FALSE! "Showcase" means the opposite — to display something to highlight its best qualities.' },
  ],
},

   'the-vat-frontier-cross-border-intermediate': {

  id:    'the-vat-frontier-cross-border-intermediate',
  title: 'The VAT Frontier',
  level: 'Tax English',
  track: 'tax',
  emoji: '🧭',
  badge: 'Frontier Navigator',

  vocab: [
    { word:'VAT (Value Added Tax)', definition:'A tax added to the price of most goods and services, collected by businesses on behalf of the government.', example:'___ is a tax added to the price of most goods and services.', distractors:['input tax','output tax','customs duty'] },
    { word:'input tax',             definition:'VAT a business pays on its own purchases, which it can usually reclaim.', example:'MaschinenbauTech can usually reclaim the ___ it pays on its own purchases.', distractors:['output tax','VAT return','exempt'] },
    { word:'output tax',            definition:'VAT a business charges its customers on sales, which it must pay to the tax office.', example:'Jonas must pay the ___ he charges his customers to the tax office.', distractors:['input tax','zero-rated','place of supply'] },
    { word:'VAT registration threshold', definition:'The level of annual turnover at which a business must register for VAT.', example:'Once Jonas crossed the ___, he had to register for VAT.', distractors:['PE threshold','VAT return','margin scheme'] },
    { word:'reverse charge',        definition:'A mechanism where the buyer, not the seller, is responsible for reporting the VAT on a transaction.', example:'Under the ___, the buyer reports and pays the VAT instead of the seller.', distractors:['margin scheme','distance selling','zero-rated'] },
    { word:'zero-rated',            definition:'Describes goods or services taxable at a VAT rate of 0% — different from being VAT-exempt.', example:'German exports are ___ — taxable, just at 0%.', distractors:['exempt','VAT-free','tax-free'] },
    { word:'intra-EU supply',       definition:'The sale of goods from a business in one EU country to a business in another EU country.', example:'An ___ is a sale between VAT-registered businesses in two EU countries.', distractors:['distance selling','margin scheme','place of supply'] },
    { word:'One-Stop-Shop (OSS)',   definition:'A simplified EU system that lets businesses report VAT for several countries through a single return.', example:'The ___ lets Jonas report VAT for several EU countries in one return.', distractors:['VAT return','reverse charge','intra-EU supply'] },
    { word:'VAT return',            definition:'A regular report a business submits showing the VAT it has charged and paid.', example:'A ___ is filed every quarter, showing VAT charged and paid.', distractors:['assessment notice','audit report','forecast'] },
    { word:'place of supply',       definition:'The country whose VAT rules apply to a transaction, which determines where tax is due.', example:'___ rules decide which country\'s VAT rate applies.', distractors:['VAT registration threshold','margin scheme','intra-EU supply'] },
    { word:'distance selling',      definition:'Selling goods directly to consumers in another country, often online, subject to specific VAT rules.', example:'___ describes selling directly to consumers abroad, often online.', distractors:['intra-EU supply','margin scheme','zero-rated'] },
    { word:'margin scheme',         definition:'A VAT rule allowing certain businesses, like second-hand dealers, to pay tax only on their profit margin.', example:'A ___ lets certain dealers pay VAT only on their profit margin.', distractors:['reverse charge','zero-rated','distance selling'] },
  ],

  grammar: {
    topic: 'Passive Voice in tax and compliance English',
    rule:  'Present passive: is/are + past participle. Past passive: was/were + past participle. In VAT and tax English, passive voice focuses on what happens to the transaction, not who acts. "VAT is charged." "The threshold was crossed."',
    exercises: [
      { sentence:'VAT ___ on top of the price for most goods and services.', answer:'is charged', wrong:['charges','was charge','has charge'], explain:'Present passive: is + past participle. A general ongoing rule.' },
      { sentence:'Once the threshold ___, VAT registration becomes compulsory.', answer:'is crossed', wrong:['crosses','was cross','has cross'], explain:'Present passive for a standard trigger point in the rule.' },
      { sentence:'Under OSS, VAT for several EU countries ___ through a single return.', answer:'is reported', wrong:['reports','was report','has report'], explain:'Present passive: is + past participle, describing how the scheme works.' },
      { sentence:'The reverse charge ___ to prevent VAT fraud on cross-border services.', answer:'is used', wrong:['uses','was use','has use'], explain:'Present passive for a general purpose statement about the mechanism.' },
    ],
  },

  grammar2: {
    topic: 'Zero Conditional — general VAT rules',
    rule:  'Zero conditional: If + present simple, present simple. Used for tax rules and facts that are always true. "If turnover crosses the threshold, registration becomes compulsory."',
    exercises: [
      { sentence:'If a business\u2019s turnover ___ the threshold, registration ___ compulsory.', answer:'crosses / becomes', wrong:['crossed / became','will cross / will become','crosses / became'], explain:'Zero conditional: present simple in both clauses for an always-true rule.' },
      { sentence:'If a company ___ services from another EU country, the reverse charge ___.', answer:'buys / applies', wrong:['bought / applied','will buy / will apply','buys / applied'], explain:'Zero conditional describing a standing cross-border VAT rule.' },
      { sentence:'If goods ___ zero-rated, the seller ___ 0% VAT but can still reclaim input VAT.', answer:'are / charges', wrong:['were / charged','will be / will charge','are / charged'], explain:'Zero conditional for a definitional truth about zero-rating.' },
      { sentence:'If a business ___ under OSS, it ___ to register separately in each EU country.', answer:'reports / doesn\'t need', wrong:['reported / didn\'t need','will report / won\'t need','reports / didn\'t need'], explain:'Zero conditional: a general, repeatable consequence of using the scheme.' },
    ],
  },

  sentences: [
    { words:['is', 'charged', 'VAT', 'goods', 'on', 'most', 'services', 'and'], answer:'VAT is charged on most goods and services', hint:'🧾 A general fact about VAT' },
    { words:['buyer', 'the', 'reports', 'the', 'reverse', 'charge', 'Under', 'VAT'], answer:'Under the reverse charge the buyer reports VAT', hint:'🔄 Who reports VAT under the reverse charge?' },
    { words:['lets', 'OSS', 'report', 'VAT', 'one', 'businesses', 'return', 'in'], answer:'OSS lets businesses report VAT in one return', hint:'🧭 What does the One-Stop-Shop scheme simplify?' },
    { words:['still', 'zero-rated', 'goods', 'taxable', 'are'], answer:'zero-rated goods are still taxable', hint:'✅ The key difference between zero-rated and exempt' },
  ],

  word_builder: [
    { word:'threshold',   definition:'The turnover level at which VAT registration becomes required' },
    { word:'reverse',     definition:'Charge where the buyer reports the VAT, not the seller' },
    { word:'zerorated',   definition:'Taxable at 0%, unlike being exempt' },
    { word:'intraeu',     definition:'A supply of goods between two EU businesses' },
    { word:'oss',         definition:'One-Stop-Shop — a single EU VAT return scheme' },
    { word:'exempt',      definition:'No VAT charged on it at all' },
  ],

  true_false: [
    { statement:'VAT registration only becomes compulsory once a business crosses a set turnover threshold.', correct:true,  reveal:'✅ TRUE. Below the threshold, registration is often optional — above it, it becomes a legal requirement.' },
    { statement:'Input tax is VAT a business charges to its own customers.', correct:false, reveal:'❌ FALSE. That\u2019s output tax. Input tax is VAT a business pays on its own purchases.' },
    { statement:'Under the reverse charge, the buyer — not the seller — reports and pays the VAT.', correct:true,  reveal:'✅ TRUE. The responsibility shifts to the buyer, who often reclaims it as input tax at the same time.' },
    { statement:'The One-Stop-Shop scheme still requires separate VAT registration in every EU country you sell to.', correct:false, reveal:'❌ FALSE. That\u2019s exactly what OSS avoids — one return covers VAT owed across multiple EU countries.' },
    { statement:'Zero-rated and VAT-exempt goods are exactly the same thing.', correct:false, reveal:'❌ FALSE. Zero-rated goods are technically still taxable, just at 0% — exempt goods have no VAT rules applied at all.' },
    { statement:'Distance selling refers to selling goods directly to consumers abroad, often online.', correct:true,  reveal:'✅ TRUE. It\u2019s the direct-to-consumer, cross-border sales pattern that OSS was built to simplify.' },
    { statement:'Place of supply rules help determine which country\u2019s VAT applies to a transaction.', correct:true,  reveal:'✅ TRUE. Especially important for cross-border and digital sales, where the customer\u2019s location often decides the rate.' },
    { statement:'A VAT return must always be filed just once a year, regardless of business size.', correct:false, reveal:'❌ FALSE. Most VAT returns are filed quarterly or even monthly, depending on the size and country of the business.' },
  ],

},

'weekly-drop-issue-019': {
  id:    'weekly-drop-issue-019',
  title: 'The Weekly Drop — Issue 019 — The Aperol Spritz Boom',
  level: 'All Levels',
  track: 'weekly-drop',
  emoji: '🍹',
  badge: 'Aperol Ambassador',

  vocab: [
    { word:'aperitif',        definition:'A small alcoholic drink taken before a meal to open up the appetite.',            example:'In Italy, having an ___ before dinner is a daily ritual.',                distractors:['liqueur','category','portfolio'] },
    { word:'liqueur',         definition:'A strong, sweet alcoholic drink, often flavoured with fruit or herbs.',            example:'Aperol is a bright orange ___ made from herbs and orange peel.',           distractors:['aperitif','garnish','virality'] },
    { word:'ritual',          definition:'Something people do the same way every time, almost like a tradition.',            example:'The spritz has become a five o\u2019clock ___ for millions of people.',   distractors:['garnish','category','brand ambassador'] },
    { word:'garnish',         definition:'A small piece of food added to decorate a drink or dish.',                        example:'A slice of orange is the classic ___ for an Aperol Spritz.',              distractors:['liqueur','ritual','portfolio'] },
    { word:'brand ambassador',definition:'Someone whose job is to represent and promote a company\u2019s products.',        example:'Campari has 21 ___s working across the US.',                              distractors:['category','virality','aperitif'] },
    { word:'category',        definition:'In business, a whole group of similar products.',                                example:'Once you create a new drinks ___, competitors will follow.',              distractors:['portfolio','ritual','garnish'] },
    { word:'virality',        definition:'The quality of spreading extremely fast, especially online.',                    example:'The drink\u2019s bright orange colour gave it real ___ on social media.', distractors:['category','liqueur','brand ambassador'] },
    { word:'portfolio',       definition:'The full range of products a company sells.',                                    example:'Campari is expanding its spritz ___ with new drinks like Sarti.',         distractors:['aperitif','ritual','virality'] },
  ],

  true_false: [
    { statement:'Aperol was created in Northern Italy.',                                              correct:true,  reveal:'✅ TRUE! Brothers Luigi and Silvio Barbieri made it there over 100 years ago.' },
    { statement:'The classic recipe uses equal parts Aperol and Prosecco.',                             correct:false, reveal:'❌ FALSE. It\u2019s 3 parts Prosecco to 2 parts Aperol, not equal amounts.' },
    { statement:'Campari has handed out free Aperol Spritz samples at big festivals.',                  correct:true,  reveal:'✅ TRUE! Free sampling at events like Coachella is a key part of the brand\u2019s strategy.' },
    { statement:'Aperol Spritz has no competitors at all.',                                             correct:false, reveal:'❌ FALSE. The Hugo Spritz and Select Spritz are both chasing Aperol\u2019s success.' },
    { statement:'Aperol is priced too high for bars to make a decent profit on it.',                    correct:false, reveal:'❌ FALSE. Aperol is actually affordable to mix with — great news for bar margins.' },
    { statement:'The show \u2018The White Lotus\u2019 helped boost Aperol\u2019s popularity online.',     correct:true,  reveal:'✅ TRUE! Mentions of the brand on social media jumped after it appeared on screen.' },
  ],

  fix_mistakes: [
    { sentence:'"Aperol was <u>firstly</u> created in Northern Italy."', hint:'Which adverb describes how the story first began?', opts:['firstly → FORMER','firstly → ORIGINALLY','firstly → USED TO'], correct:1, fb:'✅ ORIGINALLY — Aperol was originally created in Northern Italy before spreading around the world.' },
    { sentence:'"Campari Group <u>sold</u> Aperol in 2003."', hint:'This is when the bigger company took the brand on, not gave it up.', opts:['sold → BOUGHT','sold → RENAMED','sold → COPIED'], correct:0, fb:'✅ BOUGHT — Campari Group bought Aperol in 2003 and grew it globally.' },
    { sentence:'"Bartenders pour Aperol <u>before</u> the Prosecco to get the perfect colour."', hint:'The order actually happens the other way round.', opts:['before → INSTEAD OF','before → WITHOUT','before → AFTER'], correct:2, fb:'✅ AFTER — Aperol is poured after the Prosecco to keep the bright orange colour.' },
    { sentence:'"The Aperol Spritz is famous for being the <u>most expensive</u> drink on the menu."', hint:'Its low price is actually part of the appeal for bars.', opts:['most expensive → EXPENSIVER','most expensive → CHEAPER','most expensive → CHEAPEST'], correct:2, fb:'✅ CHEAP(ish) — Aperol is affordable, which is exactly why bars love mixing with it.' },
  ],

  sentences: [
    { words:['Aperol','once','a','small,','regional','Italian','liqueur.','was'],       answer:'Aperol was once a small, regional Italian liqueur.',            hint:'🍊 About Aperol\u2019s history...' },
    { words:['Bartenders','always','pour','the','Aperol','after','the','Prosecco.'],    answer:'Bartenders always pour the Aperol after the Prosecco.',         hint:'🍾 About the golden rule...' },
    { words:['New','rivals','like','Hugo','Spritz','are','chasing','Aperol\u2019s','success.'], answer:'New rivals like Hugo Spritz are chasing Aperol\u2019s success.', hint:'🥂 About the competition...' },
  ],
},

   'guardian-london-housing-hack-advanced': {

  id:    'guardian-london-housing-hack-advanced',
  title: "Key Holders: London's Guardian Housing Hack",
  level: 'Advanced',
  track: 'advanced',
  emoji: '🔑',
  badge: 'Key Holder',

  // ── VOCAB ────────────────────────────────────────────────
  vocab: [
    {
      word:        'smack bang',
      definition:  'Exactly in a particular place — usually right in the middle',
      example:     "Robyn's building is ___ in the centre of London.",
      distractors: ["a stone's throw", 'a quirk', 'fastidious'],
    },
    {
      word:        "stone's throw",
      definition:  'A very short distance away',
      example:     'The British Museum is just a ___ from her flat.',
      distractors: ['smack bang', 'trade-off', 'privilege'],
    },
    {
      word:        'quirk',
      definition:  'An unusual or unexpected feature',
      example:     'Every old building has a ___ or two.',
      distractors: ['trade-off', 'rota', 'squatters'],
    },
    {
      word:        'fastidious',
      definition:  'Extremely careful about small details, especially cleanliness',
      example:     "Robyn admits she's more ___ than most of the other guardians.",
      distractors: ['vacant', 'cheeky', 'smack bang'],
    },
    {
      word:        'trade-off',
      definition:  'A situation where you give up one thing to gain another',
      example:     'Living with uncertainty is the ___ for such cheap rent.',
      distractors: ['quirk', 'rota', 'privilege'],
    },
    {
      word:        'cheeky',
      definition:  'Bold or surprising, often used playfully about a price',
      example:     'The building is for sale for a ___ seven and a half million pounds.',
      distractors: ['fastidious', 'vacant', 'squatters'],
    },
    {
      word:        'rota',
      definition:  'A list showing whose turn it is to do a job',
      example:     'The guardians share a cleaning ___.',
      distractors: ['trade-off', 'quirk', 'privilege'],
    },
    {
      word:        'squatters',
      definition:  'People who live in an empty building without permission',
      example:     'Guardians are there mainly to keep ___ out.',
      distractors: ['rota', 'cheeky', 'fastidious'],
    },
    {
      word:        'vacant',
      definition:  'Empty; not currently used or lived in',
      example:     "The building stays ___ until it's sold.",
      distractors: ['smack bang', "stone's throw", 'trade-off'],
    },
    {
      word:        'privilege',
      definition:  'A special advantage not everyone has',
      example:     'She calls living in Central London a ___.',
      distractors: ['quirk', 'rota', 'squatters'],
    },
  ],

  // ── GRAMMAR 1: Despite vs Although ────────────────────────
  grammar: {
    topic: 'Despite vs Although/Even though — expressing contrast',
    rule:  'DESPITE + noun or gerund (-ing) — no subject or verb follows. ALTHOUGH / EVEN THOUGH + a full clause (subject + verb). A common error is "despite she lives..." — despite can never be followed by a subject and verb directly.',
    exercises: [
      {
        sentence: '___ living in a huge room, Robyn doesn\'t have running water.',
        answer:   'Despite',
        wrong:    ['Although', 'Even though', 'Because'],
        explain:  '"Despite" + gerund (living). No subject needed after "despite".',
      },
      {
        sentence: '___ she lives in a huge room, Robyn doesn\'t have running water.',
        answer:   'Although',
        wrong:    ['Despite', 'Despite of', 'Because of'],
        explain:  '"Although" + full clause (subject + verb) — "despite" cannot be followed by a clause like this.',
      },
      {
        sentence: 'The building is up ___ sale, so guardians still live there.',
        answer:   'for',
        wrong:    ['to', 'of', 'in'],
        explain:  'Fixed phrase: "up for sale" — never "up to sale".',
      },
      {
        sentence: 'Robyn used to ___ in six other buildings before this one.',
        answer:   'live',
        wrong:    ['living', 'lives', 'lived'],
        explain:  'After "used to", we use the base form of the verb: "used to live", not "used to living".',
      },
    ],
  },

  // ── GRAMMAR 2: So vs Such / must for deduction ────────────
  grammar2: {
    topic: 'So vs Such (+ that); MUST for confident deduction',
    rule:  'SO + adjective (no noun) + THAT. SUCH + (a/an) + adjective + noun + THAT. Use MUST + base verb when you are confidently deducing something is true, based on strong evidence — not guessing.',
    exercises: [
      {
        sentence: 'The room was ___ comfortable that Robyn didn\'t want to leave.',
        answer:   'so',
        wrong:    ['such', 'such a', 'too'],
        explain:  'Before an adjective with no noun, use "so...that", not "such...that".',
      },
      {
        sentence: 'It was ___ a comfortable room that Robyn didn\'t want to leave.',
        answer:   'such',
        wrong:    ['so', 'so a', 'too'],
        explain:  '"Such a + adjective + noun + that" — because a noun (room) follows, we need "such", not "so".',
      },
      {
        sentence: 'Robyn has lived in seven buildings, so she ___ be very used to moving by now.',
        answer:   'must',
        wrong:    ['can', 'might not', "mustn't"],
        explain:  '"Must" for a confident deduction based on strong evidence — not a wild guess.',
      },
      {
        sentence: 'Central London rent ___ usually much higher than Robyn\'s — that\'s the whole appeal of guardianship.',
        answer:   'is',
        wrong:    ['are', 'be', 'being'],
        explain:  '"Rent" is uncountable/singular, so it needs "is", not "are".',
      },
    ],
  },

  // ── SENTENCE BUILDER ──────────────────────────────────────
  sentences: [
    {
      words:  ["Robyn's", 'rent', 'is', 'around', 'a', 'quarter', 'of', 'the', 'average.'],
      answer: "Robyn's rent is around a quarter of the average.",
      hint:   '🔑 About Robyn\'s rent...',
    },
    {
      words:  ['Guardians', 'protect', 'empty', 'buildings', 'until', "they're", 'sold', 'or', 'renovated.'],
      answer: "Guardians protect empty buildings until they're sold or renovated.",
      hint:   '🏚️ About the building\'s purpose...',
    },
    {
      words:  ['She', 'has', 'to', 'share', 'three', 'bathrooms', 'with', 'eighteen', 'people.'],
      answer: 'She has to share three bathrooms with eighteen people.',
      hint:   '🚿 About the trade-off...',
    },
  ],

  // ── WORD BUILDER ──────────────────────────────────────────
  word_builder: [
    { word:'quirk',      definition:'An unusual or unexpected feature' },
    { word:'fastidious', definition:'Extremely careful about small details, especially cleanliness' },
    { word:'privilege',  definition:'A special advantage not everyone has' },
    { word:'vacant',     definition:'Empty; not currently used or lived in' },
    { word:'squatters',  definition:'People who live in an empty building without permission' },
    { word:'rota',       definition:'A list showing whose turn it is to do a job' },
  ],

  // ── TRUE / FALSE ───────────────────────────────────────────
  true_false: [
    { statement:'Robyn pays around a quarter of the typical rent for her area.',            correct:true,  reveal:'✅ TRUE! About €1,700 a month for a space that would usually cost closer to €6,000.' },
    { statement:'Eighteen guardians share the building Robyn lives in.',                     correct:true,  reveal:'✅ TRUE! And they share just three bathrooms between them.' },
    { statement:'Property guardianship as a concept began in the UK.',                       correct:false, reveal:'❌ FALSE! The concept arrived in the UK from the Netherlands, back in 2001.' },
    { statement:'Guardians are free to paint the walls and make structural changes.',        correct:false, reveal:'❌ FALSE! Guardians make no integral changes — no painting, nothing structural.' },
    { statement:'Robyn\'s building used to be an art school.',                               correct:true,  reveal:'✅ TRUE! It\'s currently for sale for around £7.5 million while guardians protect it.' },
    { statement:'There are roughly 10,000 property guardians living in London.',             correct:true,  reveal:'✅ TRUE! A surprisingly large, mostly invisible part of the housing market.' },
    { statement:'Anyone can become a guardian, even people with children.',                  correct:false, reveal:'❌ FALSE! Applicants need a regular income and no children.' },
    { statement:'Guardians always know exactly how long they\'ll be allowed to stay.',       correct:false, reveal:'❌ FALSE! They can be asked to move out at short notice, at any time.' },
  ],

},

   'who-sold-it-app-store-vat-tax': {

  id:    'who-sold-it-app-store-vat-tax',
  title: 'Who Sold It?',
  level: 'Tax English',
  track: 'tax',
  emoji: '🕵️',
  badge: 'App Store Detective',

  // ── VOCAB ────────────────────────────────────────────────
  vocab: [
    { word:'in-app purchase',  definition:'Something a user buys inside an app, such as extra levels or features', example:'Anna\u2019s game earns money through ___ ___ like extra content.', distractors:['deemed supplier','place of supply','commission'] },
    { word:'commission',       definition:'The part of the money a platform keeps for handling a sale', example:'The App Store keeps a 30% ___ on every purchase.', distractors:['invoice','ruling','consumer'] },
    { word:'VAT',              definition:'A tax added to the price of most goods and services', example:'___ is added to the price of the in-app purchase.', distractors:['commission','invoice','ruling'] },
    { word:'place of supply',  definition:'The country whose VAT rules apply to a transaction', example:'The ___ ___ ___ was found to be Ireland, not Germany.', distractors:['deemed supplier','in-app purchase','consumer'] },
    { word:'invoice',          definition:'A document that shows what was sold and its price', example:'The court asked whether the ___ met the legal requirements.', distractors:['ruling','commission','platform'] },
    { word:'deemed supplier',  definition:'A company the law treats as the seller, even if it did not make the product itself', example:'Because it sold in its own name, the App Store became a ___ ___.', distractors:['place of supply','developer','consumer'] },
    { word:'developer',        definition:'A person or company that makes an app', example:'Anna is the ___ who built the game.', distractors:['consumer','platform','ruling'] },
    { word:'consumer',         definition:'A private customer who buys something for personal use, not for a business', example:'The players buying in-app purchases are private ___s.', distractors:['developer','deemed supplier','invoice'] },
    { word:'platform',         definition:'A company, such as an app store, that lets other businesses sell through it', example:'The App Store is the ___ that Anna sells through.', distractors:['consumer','commission','ruling'] },
    { word:'ruling',           definition:'An official decision made by a court', example:'The court\u2019s ___ said the App Store was the true seller.', distractors:['invoice','platform','in-app purchase'] },
  ],

  // ── GRAMMAR 1: Passive Voice ──────────────────────────────
  grammar: {
    topic: 'Passive Voice in tax and legal English',
    rule:  'In tax rulings and legal writing, passive voice (is/are/was/were + past participle) focuses on what happened, not who did it. "The App Store was treated as the seller." "VAT is charged on the sale."',
    exercises: [
      { sentence:'VAT ___ on top of the price for most in-app purchases.',            answer:'is charged',  wrong:['charges','was charge','has charge'],      explain:'Present passive: is + past participle. A general, ongoing rule.' },
      { sentence:'The App Store ___ as the deemed supplier by the court.',            answer:'was treated', wrong:['treated','treats','has treated'],          explain:'Past passive: was + past participle. A completed legal finding.' },
      { sentence:'The case ___ back to the lower court for further checks.',          answer:'was sent',    wrong:['sent','is sending','has sent'],            explain:'Past passive for a completed procedural step.' },
      { sentence:'Under EU law, the commission ___ before the developer is paid.',    answer:'is deducted', wrong:['deducts','was deduct','has deduct'],       explain:'Present passive for a standard, repeatable rule.' },
    ],
  },

  // ── GRAMMAR 2: First Conditional ──────────────────────────
  grammar2: {
    topic: 'First Conditional — predicting VAT outcomes',
    rule:  'First conditional: If + present simple → will + infinitive. Used to predict real, likely tax outcomes. "If a platform sells in its own name, it will be treated as the seller."',
    exercises: [
      { sentence:'If a platform ___ in its own name, it ___ treated as the deemed supplier.', answer:'sells / will be', wrong:['sold / would be','sells / would be','will sell / is'], explain:'First conditional: if + present simple (sells) → will + infinitive (will be).' },
      { sentence:'If the invoices ___ the legal requirements, the case ___ closed immediately.', answer:"don't meet / won't be", wrong:["didn't meet / wouldn't be","don't meet / wouldn't be","won't meet / isn't"], explain:'First conditional negative — a real, predictable outcome.' },
      { sentence:'If a customer ___ a private consumer, different VAT rules ___.', answer:'is / will apply', wrong:['was / would apply','is / would apply','will be / apply'], explain:'First conditional for a real distinction that changes the tax treatment.' },
      { sentence:'If the App Store ___ only as an agent, Anna ___ the seller for VAT purposes.', answer:'acts / will be', wrong:['acted / would be','acts / would be','will act / is'], explain:'First conditional describing the alternative outcome if the facts had been different.' },
    ],
  },

  // ── SENTENCE BUILDER ──────────────────────────────────────
  sentences: [
    { words:['own','its','in','name','sold','purchase','The','App','Store','the'], answer:'The App Store sold the purchase in its own name', hint:'🕵️ Why did the App Store become the deemed supplier?' },
    { words:['is','supplier','App','The','deemed','Store','a'], answer:'The App Store is a deemed supplier', hint:'⚖️ What does EU VAT law call the App Store?' },
    { words:['is','Ireland','of','supply','place','The'], answer:'The place of supply is Ireland', hint:'🇮🇪 Which country\u2019s VAT rules apply?' },
    { words:['back','case','sent','court','lower','the','to','was','The'], answer:'The case was sent back to the lower court', hint:'🗂️ What did the Supreme Tax Court decide to do next?' },
  ],

  // ── WORD BUILDER ────────────────────────────────────────
  word_builder: [
    { word:'invoice',    definition:'A document showing what was sold and its price' },
    { word:'commission', definition:'The part of the money a platform keeps for a sale' },
    { word:'consumer',   definition:'A private customer buying for personal use' },
    { word:'platform',   definition:'A company that lets other businesses sell through it' },
    { word:'ruling',     definition:'An official decision made by a court' },
  ],

  // ── TRUE / FALSE ─────────────────────────────────────────
  true_false: [
    { statement:'Anna sold the in-app purchases directly to her customers.', correct:false, reveal:'❌ FALSE. The App Store sold them, using its own name — not Anna\u2019s.' },
    { statement:'The App Store is based in Ireland.', correct:true, reveal:'✅ TRUE. This is exactly why the place of supply became Ireland, not Germany.' },
    { statement:'The App Store\u2019s commission in this case is 30%.', correct:true, reveal:'✅ TRUE. The App Store keeps 30% and passes the rest to Anna.' },
    { statement:'A deemed supplier must always be the company that actually made the product.', correct:false, reveal:'❌ FALSE. A deemed supplier can be treated as the seller by law, even if someone else made the product.' },
    { statement:'The court decided the App Store was the true seller for VAT purposes.', correct:true, reveal:'✅ TRUE. Because it acted in its own name, the App Store was treated as the seller.' },
    { statement:'After the ruling, the place of supply moved to Germany.', correct:false, reveal:'❌ FALSE. The place of supply stayed in Ireland, where the App Store is based.' },
    { statement:'The case was sent back for further investigation, not fully closed.', correct:true, reveal:'✅ TRUE. The court sent some questions — like invoice details — back for a second hearing.' },
    { statement:'Invoices are irrelevant to a customer\u2019s VAT position.', correct:false, reveal:'❌ FALSE. Invoices matter a great deal — the court specifically asked whether the invoices met the legal requirements.' },
  ],

},

     'weekly-drop-issue-020': {
    id:    'weekly-drop-issue-020',
    title: "The Weekly Drop — Issue 020 — Gold's Historic Rise",
    level: 'All Levels',
    track: 'weekly-drop',
    emoji: '🥇',
    badge: 'Gold Guardian',

    vocab: [
      { word:'currency',      definition:'The official money used in a country.',                                    example:'Every banknote is a form of ___ that people trust for trade.',                distractors:['reserve','surge','stockpile'] },
      { word:'safe haven',    definition:'An investment that stays safe during dangerous or shaky economic times.',   example:'During a crisis, investors often move their money into a ___ ___ asset.',      distractors:['tangible asset','neutral asset','geopolitical asset'] },
      { word:'neutral',       definition:'Not controlled by or loyal to any single country.',                        example:'Gold is popular with central banks partly because it stays politically ___.', distractors:['tangible','surging','stockpiled'] },
      { word:'surge',         definition:'To rise or jump up very quickly.',                                         example:'Gold prices tend to ___ whenever global tension rises.',                       distractors:['stockpile','reserve','currency'] },
      { word:'reserve',       definition:'A supply of money or gold saved for future emergency use.',                 example:'Central banks are building bigger gold ___s to protect their wealth.',         distractors:['currency','surge','tangible'] },
      { word:'tangible',      definition:'Real and physical — something you can actually touch.',                    example:'Unlike a bank balance, gold is a ___ asset you can hold in your hand.',        distractors:['neutral','surging','geopolitical'] },
      { word:'geopolitical',  definition:'Connected to international politics and relationships between countries.', example:'Rising ___ tension often pushes investors toward gold.',                       distractors:['tangible','neutral','surging'] },
      { word:'stockpile',     definition:'To buy and store large amounts of something.',                             example:'Countries continue to ___ gold in case of future emergencies.',                distractors:['reserve','currency','surge'] },
    ],

    true_false: [
      { statement:'All gold on Earth originally formed deep inside volcanoes.',                          correct:false, reveal:'❌ FALSE! Gold actually arrived on Earth from space, carried by meteorites billions of years ago.' },
      { statement:'A "safe haven" asset is something investors trust during economic trouble.',          correct:true,  reveal:'✅ TRUE! That\u2019s exactly why gold gets so popular whenever markets feel risky.' },
      { statement:'US citizens could always freely buy and own physical gold during the 20th century.',  correct:false, reveal:'❌ FALSE! Private gold ownership was actually illegal in the US between 1933 and 1974.' },
      { statement:'Gold is called "neutral" because no single country controls its value.',              correct:true,  reveal:'✅ TRUE! That neutrality is a big part of why central banks love holding it.' },
      { statement:'President Nixon said ending the gold standard in 1971 would be permanent.',           correct:false, reveal:'❌ FALSE! Nixon originally described it as temporary — it just never went back.' },
      { statement:'Gold hit a record price of around $5,500 per ounce.',                                 correct:true,  reveal:'✅ TRUE! An all-time high, driven by central banks and nervous investors alike.' },
    ],

    fix_mistakes: [
      { sentence:'"Investors trust gold because it isn\'t <u>depend of</u> any single government."', hint:'Fix the preposition error after "depend".', opts:['depend of → DEPENDENT ON','depend of → DEPENDING WITH','depend of → DEPENDENT WITH'], correct:0, fb:'✅ DEPENDENT ON — something "is dependent on" (or "depends on") something else.' },
      { sentence:'"When crisis hits, gold prices usually <u>rises</u> very quickly."', hint:'Check subject-verb agreement — "prices" is plural!', opts:['rises → IS RISING','rises → RISE','rises → HAS RISEN'], correct:1, fb:'✅ RISE — "prices" is plural, so it needs the plural verb "rise", not "rises".' },
      { sentence:'"Central banks hold gold in order to <u>preventing</u> assets from being frozen."', hint:'What form follows "in order to"?', opts:['preventing → PREVENT','preventing → PREVENTION','preventing → PREVENTTING'], correct:0, fb:'✅ PREVENT — use the base verb (infinitive) after "in order to".' },
      { sentence:'"If inflation increases, investors <u>would have buy</u> more gold."', hint:'Fix the conditional for a real future possibility.', opts:['would have buy → ARE BOUGHT','would have buy → BUYED','would have buy → WILL BUY'], correct:2, fb:'✅ WILL BUY — First Conditional: "If inflation increases, investors will buy more gold."' },
    ],

    sentences: [
      { words:['is','Gold','seen','as','a','haven','safe','because','isn\'t','it','tied','to','one','government.'], answer:'Gold is seen as a safe haven because it isn\'t tied to one government.', hint:'🛡️ About gold\'s reputation...' },
      { words:['announced','Nixon','that','the','dollar','would','no','longer','be','linked','to','gold.'],         answer:'Nixon announced that the dollar would no longer be linked to gold.',          hint:'📜 About the end of the gold standard...' },
      { words:['Central','banks,','which','want','more','security,','have','been','buying','record','amounts','of','gold.'], answer:'Central banks, which want more security, have been buying record amounts of gold.', hint:'🏦 About central banks...' },
    ],

    word_builder: [
      { word:'safe haven',   definition:'An asset investors trust when markets feel risky' },
      { word:'neutral',      definition:'Not controlled by or loyal to any single country' },
      { word:'stockpile',    definition:'To buy and store large amounts of something' },
      { word:'geopolitical', definition:'Connected to international politics between countries' },
      { word:'tangible',     definition:'Real and physical — something you can touch' },
    ],
  },

   'ai-surveillance-pricing-advanced': {
  id:    'ai-surveillance-pricing-advanced',
  title: 'The Invisible Price Tag: How AI Charges You More',
  level: 'Advanced',
  track: 'advanced',
  emoji: '🏷️',
  badge: 'Rate Watcher',

  vocab: [
    { word:'surveillance', definition:'The close watching or monitoring of someone\u2019s behaviour or data, often for commercial use', example:'Welcome to ___ pricing, where your own data can quietly shape what you pay.', distractors:['occupancy','deregulation','surge'] },
    { word:'affluent', definition:'Having a lot of money; wealthy', example:'The same item can cost more for shoppers seen as more ___ than others.', distractors:['inflated','surge','take rate'] },
    { word:'deregulation', definition:'The removal of government rules that used to control an industry', example:'Modern surveillance pricing dates back to the 1978 ___ of the US airline industry.', distractors:['occupancy','surge','take rate'] },
    { word:'occupancy', definition:'How full a place, like a hotel, is at a given time', example:'Hotels began comparing real-time ___ against demand before setting their prices.', distractors:['surveillance','inflated','take rate'] },
    { word:'inflated', definition:'Made artificially higher than it really should be', example:'Some travellers suspect today\u2019s ___ hotel rates aren\u2019t really about demand at all.', distractors:['affluent','surge','shocker'] },
    { word:'surge', definition:'A sudden, powerful increase', example:'Uber popularised ___ pricing in 2012, letting fares rise sharply when demand is high.', distractors:['occupancy','deregulation','take rate'] },
    { word:'take rate', definition:'The percentage or cut a company keeps from each transaction', example:'Uber\u2019s ___ ___ climbed from 32% to 42% between 2022 and 2025.', distractors:['surveillance','affluent','inflated'] },
    { word:'in the spotlight', definition:'Being closely watched or criticised publicly', example:'A Belgian newspaper put Uber ___ ___ ___ over its battery-level pricing claims.', distractors:['at the push of a button','shocker','surge'] },
    { word:'at the push of a button', definition:'Very easily and instantly, with almost no effort', example:'___ ___ ___ ___ ___ ___, digital price tags can update instantly across a whole store.', distractors:['in the spotlight','shocker','deregulation'] },
    { word:'shocker', definition:'Used sarcastically to mean "what a surprise" — usually when something isn\u2019t surprising at all', example:'Prices rise right before a holiday weekend — ___, right?', distractors:['surge','occupancy','affluent'] },
  ],

  grammar: {
    topic: 'Passive Voice — present and past passive in business/tech reporting',
    rule:  'Present passive: is/are + past participle. Past passive: was/were + past participle. In reporting on pricing and technology, passive voice focuses on what happened, not who did it. "The same product is priced differently." "Surge pricing was introduced in 2012."',
    exercises: [
      { sentence:'The same product ___ differently depending on a shopper\u2019s zip code.', answer:'is priced', wrong:['prices','was pricing','has price'], explain:'Present passive: is + past participle. The product receives the action of being priced.' },
      { sentence:'Uber\u2019s surge pricing ___ back in 2012, and fares can still multiply today.', answer:'was introduced', wrong:['introduced','is introduced','has introduce'], explain:'Past passive: was + past participle. A completed historical event.' },
      { sentence:'Digital price tags ___ across thousands of stores right now.', answer:'are being rolled out', wrong:['roll out','rolled out','has rolled out'], explain:'Present continuous passive: are being + past participle, for a change happening right now.' },
      { sentence:'Some airlines\u2019 revenue ___ by up to 20% once pricing was handed to AI.', answer:'was boosted', wrong:['boosted','is boosting','has boost'], explain:'Past passive: was + past participle. A completed, measurable result.' },
    ],
  },

  grammar2: {
    topic: 'Despite vs Although/Even though — expressing contrast',
    rule:  'DESPITE + noun or gerund (-ing) — no subject or verb follows. ALTHOUGH / EVEN THOUGH + a full clause (subject + verb). A common error is "despite it is unfair" — despite can never be followed by a subject and verb directly.',
    exercises: [
      { sentence:'___ the criticism, companies keep expanding AI pricing systems.', answer:'Despite', wrong:['Although','Even though','Because'], explain:'"Despite" + noun phrase (the criticism). No subject or verb needed after "despite".' },
      { sentence:'___ these systems are often called efficient, critics call them unfair.', answer:'Although', wrong:['Despite','Despite of','Because of'], explain:'"Although" + full clause (subject + verb) — "despite" cannot be followed by a clause like this.' },
      { sentence:'Hotel rates stayed high ___ falling demand.', answer:'despite', wrong:['although','even though','because'], explain:'"Despite" + noun phrase (falling demand).' },
      { sentence:'___ she checked three different apps, the price was still different for the same item.', answer:'Even though', wrong:['Despite','Despite of','Because of'], explain:'"Even though" + full clause (subject + verb).' },
    ],
  },

  sentences: [
    { words:['product','same','can','cost','The','more','depending','your','on','code','zip'], answer:'The same product can cost more depending on your zip code', hint:'🏷️ About zip-code pricing...' },
    { words:['take','climbed','32%','to','rate','from','42%','Uber\u2019s'], answer:'Uber\u2019s take rate climbed from 32% to 42%', hint:'🚕 About Uber\u2019s growing cut...' },
    { words:['used','have','since','surveillance','pricing','the','Airlines','late','1970s'], answer:'Airlines have used surveillance pricing since the late 1970s', hint:'✈️ About how long this has been going on...' },
    { words:['instantly','change','can','tags','Digital','prices','price'], answer:'Digital price tags can change prices instantly', hint:'🛒 About Walmart\u2019s new labels...' },
  ],

  word_builder: [
    { word:'surveillance', definition:'The close watching of someone\u2019s behaviour or data' },
    { word:'affluent',     definition:'Having a lot of money; wealthy' },
    { word:'deregulation', definition:'The removal of government rules on an industry' },
    { word:'occupancy',    definition:'How full a place is at a given time' },
    { word:'inflated',     definition:'Made artificially higher than it should be' },
    { word:'surge',        definition:'A sudden, powerful increase' },
  ],

  true_false: [
    { statement:'AI-based pricing can lift a company\u2019s revenue by up to 15%, according to one study.', correct:true, reveal:'✅ TRUE! A McKinsey study estimated AI-based pricing can boost revenue by up to 15%.' },
    { statement:'"Surveillance pricing" means every shopper always pays exactly the same price.', correct:false, reveal:'❌ FALSE! It means the opposite — the price is set using data about the individual shopper, so prices can differ from person to person.' },
    { statement:'Modern surveillance pricing dates back to airline deregulation in the 1970s.', correct:true, reveal:'✅ TRUE! The 1978 deregulation of the US airline industry let carriers set their own fares — and build the first dynamic pricing systems.' },
    { statement:'Uber\u2019s surge pricing can never multiply a fare by more than 10%.', correct:false, reveal:'❌ FALSE! Surge pricing can multiply fares by up to 200% during high demand.' },
    { statement:'Uber\u2019s take rate fell from 42% to 32% between 2022 and 2025.', correct:false, reveal:'❌ FALSE! It went the other way — Uber\u2019s take rate climbed from 32% to 42% over that period.' },
    { statement:'A Belgian newspaper alleged that Uber fares rise slightly when a rider\u2019s phone battery is low.', correct:true, reveal:'✅ TRUE! The claim put Uber in the spotlight, even though the company denies deliberately using battery data this way.' },
    { statement:'Some grocery apps have shown different prices to different shoppers looking at the same item at the same time.', correct:true, reveal:'✅ TRUE! Research into apps like Instacart found exactly this kind of personalised pricing.' },
    { statement:'Digital price tags cannot be changed once they are installed in a store.', correct:false, reveal:'❌ FALSE! That\u2019s the whole point — digital labels let stores change prices instantly, at the push of a button.' },
  ],
},

   'exit-tax-file-tax': {
 
  id:    'exit-tax-file-tax',
  title: 'The Exit Tax File',
  level: 'Tax English',
  track: 'tax',
  emoji: '🛂',
  badge: 'Border Crosser',
 
  vocab: [
    { word:'exit tax',                 definition:'A tax charged on unrealized gains when a taxpayer ceases tax residence in a country, before any actual sale',            example:'Mira thought that selling nothing meant there was no ___ ___ to pay.',                          distractors:['trailing tax liability','deferral','installment payment'] },
    { word:'deemed disposal',          definition:'The legal fiction that an asset was sold at market value on a certain date, even though no real sale took place',        example:'Tax law treats the shares as sold — a so-called ___ ___.',                                       distractors:['step-up in basis','latent capital gain','deferral'] },
    { word:'unrealized gains',         definition:'An increase in the value of an asset that has not yet been cashed in through an actual sale',                             example:'Exit tax is charged on ___ ___, sale or no sale.',                                               distractors:['installment payment','trailing tax liability','deferral'] },
    { word:'substantial shareholding', definition:'An ownership stake large enough to trigger special tax rules on relocation (in Germany, generally 1% or more)',          example:'Mira\'s 35% stake is clearly a ___ ___.',                                                       distractors:['latent capital gain','deemed disposal','exit tax'] },
    { word:'deferral',                 definition:'Postponing the payment of a tax bill to a later date, sometimes on request and sometimes under conditions',              example:'Tobias asked whether ___ would apply to a move to Switzerland.',                                distractors:['installment payment','step-up in basis','exit tax'] },
    { word:'installment payment',      definition:'Paying a tax bill in a series of smaller payments over time rather than as one lump sum',                                 example:'Since 2022, ___ ___ over several years is generally possible.',                                   distractors:['deferral','deemed disposal','trailing tax liability'] },
    { word:'step-up in basis',         definition:'Adjusting an asset\'s recorded cost upward to its current market value, so future gains are calculated from the new figure', example:'The exit value should become Mira\'s ___-___ ___ ___ abroad.',                                distractors:['latent capital gain','deemed disposal','deferral'] },
    { word:'latent capital gain',      definition:'A gain that exists on paper because an asset has increased in value, but has not yet been realized through a sale',      example:'A ___ ___ ___ is a paper profit that nobody has cashed in yet.',                                 distractors:['unrealized loss','trailing tax liability','installment payment'] },
    { word:'trailing tax liability',   definition:'A tax obligation from a previous period or event that continues to follow a taxpayer even after they have left the country', example:'An old assessment can become a ___ ___ ___ that follows her to Zurich.',                       distractors:['exit tax','deferral','step-up in basis'] },
    { word:'place of effective management', definition:'The location where the key management and commercial decisions of a company are actually made',                     example:'The ___ ___ ___ ___ decides which country treats a company as tax resident.',                   distractors:['substantial shareholding','deemed disposal','latent capital gain'] },
  ],
 
  grammar: {
    topic: 'Passive Voice in exit tax and relocation advice',
    rule:  'Present passive: is/are + past participle. Past passive: was/were + past participle. In tax advice, passive voice focuses on what happens to the shares, the gain or the bill — not who acts. "The shares are treated as sold." "The bill was calculated."',
    exercises: [
      { sentence:'On the day she leaves, Mira\'s shares ___ as sold at market value.',          answer:'are treated',    wrong:['treat','was treating','have treat'],       explain:'Present passive: are + past participle. The shares receive the action of being treated as sold.' },
      { sentence:'The tax on unrealized gains ___ even though no shares were sold.',            answer:'is charged',     wrong:['charges','was charge','has charge'],       explain:'Present passive for a general rule: is + past participle.' },
      { sentence:'Mira\'s old valuation ___ by the tax office last month.',                     answer:'was rejected',   wrong:['rejected','is reject','has rejecting'],    explain:'Past passive: was + past participle. A completed event.' },
      { sentence:'Under the 2022 reform, the bill can generally ___ in installments.',          answer:'be paid',        wrong:['pay','be paying','been paid'],             explain:'Modal passive: can + be + past participle.' },
    ],
  },
 
  grammar2: {
    topic: 'First Conditional — predicting exit tax outcomes for clients',
    rule:  'First conditional: If + present simple → will + infinitive. Used to advise clients about real, likely outcomes. "If you sell the shares, you will lose the option to reverse the assessment."',
    exercises: [
      { sentence:'If Mira ___ to Germany in time, the assessment ___ potentially be reversed.',  answer:'returns / will', wrong:['returned / would','will return / will','returns / would'],            explain:'First conditional: if + present simple (returns) → will + infinitive.' },
      { sentence:'If she ___ her shares abroad, the option to reverse ___ disappear.',           answer:'sells / will',   wrong:['sold / would','will sell / will','sells / would'],                    explain:'First conditional for a real, likely consequence.' },
      { sentence:'If the valuation ___ unsupported, the tax office ___ a higher figure.',        answer:'is / will use',  wrong:['was / would use','will be / will use','is / would use'],              explain:'First conditional: a real risk with a predictable outcome.' },
      { sentence:'If Tobias ___ the exit value properly, Mira ___ double taxation later.',       answer:'documents / will avoid', wrong:['documented / would avoid','will document / avoids','documents / would avoid'], explain:'First conditional describing a beneficial outcome of good planning.' },
    ],
  },
 
  sentences: [
    { words:['exit','tax','applies','even','without','a','real','sale'],                          answer:'exit tax applies even without a real sale',                      hint:'🛂 What surprises Mira most?' },
    { words:['the','shares','are','treated','as','sold','at','market','value'],                   answer:'the shares are treated as sold at market value',                 hint:'⚖️ What does deemed disposal mean in practice?' },
    { words:['a','proper','valuation','protects','against','a','higher','assessment'],            answer:'a proper valuation protects against a higher assessment',        hint:'📊 Why should Mira hire an independent valuer?' },
    { words:['the','exit','value','becomes','the','new','cost','basis'],                          answer:'the exit value becomes the new cost basis',                      hint:'🔁 How is double taxation avoided?' },
  ],
 
  word_builder: [
    { word:'deferral',    definition:'Postponing a tax payment to a later date' },
    { word:'disposal',    definition:'Selling or otherwise getting rid of an asset' },
    { word:'installment', definition:'One of several smaller payments that make up a larger bill' },
    { word:'unrealized',  definition:'Existing only on paper — not yet sold' },
    { word:'latent',      definition:'Present but not yet visible or realized' },
    { word:'trailing',    definition:'Following behind, continuing after the event' },
  ],
 
  true_false: [
    { statement:'Exit tax can only apply if a shareholder actually sells the shares before leaving.',                 correct:false, reveal:'❌ FALSE! It applies to a deemed disposal — the shares are treated as sold at market value on the departure date.' },
    { statement:'In Germany, a stake of around 1% or more can already bring a relocating shareholder into scope.',   correct:true,  reveal:'✅ TRUE! The substantial-shareholding threshold is low, so even modest stakes can trigger the rules.' },
    { statement:'Mira\'s own two-year-old estimate of the company\'s value is a safe basis for the tax office.',      correct:false, reveal:'❌ FALSE! Without a market price, an unsupported guess will likely be replaced by a higher official figure.' },
    { statement:'The 2022 reform generally opened the door to paying exit tax in installments over several years.',  correct:true,  reveal:'✅ TRUE! Conditions, including collateral, can still differ for destinations outside the EU/EEA.' },
    { statement:'A move to Switzerland automatically gets exactly the same deferral terms as a move within the EU.',  correct:false, reveal:'❌ FALSE! Switzerland is not in the EU/EEA — conditions need a proper check, not an assumption.' },
    { statement:'If Mira returns within the statutory window without touching her shares, the assessment can potentially be reversed.', correct:true, reveal:'✅ TRUE! That is the return clause. Selling or pledging the shares removes the option.' },
    { statement:'Using her original purchase price for a later sale in Zurich is always safe.',                       correct:false, reveal:'❌ FALSE! It ignores the value already taxed at exit and risks double taxation.' },
    { statement:'Exit tax rules mainly exist to stop shareholders from avoiding tax by moving abroad before selling.', correct:true, reveal:'✅ TRUE! That is the anti-avoidance logic behind the whole regime.' },
  ],
 
},

   'weekly-drop-issue-021': {
  id:    'weekly-drop-issue-021',
  title: 'The Weekly Drop - Issue 021 - The Domicile Trial',
  level: 'All Levels',
  track: 'weekly-drop',
  emoji: '🛂',
  badge: 'Domicile Detective',

  vocab: [
    { word:'domicile',        definition:'The one country a person treats, in law, as their permanent home — even if they live somewhere else.', example:'Griffin claimed that Ireland, not England, was his ___.',                    distractors:['tribunal','worldwide income','self-assessment'] },
    { word:'non-dom',         definition:'Short for "non-domiciled": someone who lives in the UK but whose legal home (domicile) is another country.', example:'As a ___, he said he did not have to pay UK tax on foreign income.',  distractors:['settled','besotted','tribunal'] },
    { word:'tribunal',        definition:'A special court that decides disputes, often between a person or company and a government body.', example:'A ___ ruled that Griffin owes £20.5m in extra tax.',                         distractors:['domicile','self-assessment','crystallise'] },
    { word:'self-assessment', definition:'The UK system where you calculate and report your own tax, instead of your employer doing it.', example:'Griffin\'s tax returns were filed through ___.',                                 distractors:['domicile','worldwide income','non-dom'] },
    { word:'worldwide income',definition:'All the money a person earns anywhere in the world, not just in the country they live in.', example:'Non-dom status meant no UK tax on his ___ ___.',                                distractors:['self-assessment','tribunal','domicile'] },
    { word:'besotted',        definition:'Extremely fond of someone or something — almost like being in love with it.', example:'He told the judges: "I was and am ___ with Ireland."',                              distractors:['settled','crystallised','assessed'] },
    { word:'crystallise',     definition:'To become clear and definite, like a vague idea finally turning into a real, solid plan.', example:'His hopes about Ireland never ___ into a real plan to move.',                 distractors:['settle','assess','dissolve'] },
    { word:'settled',         definition:'(legally) Properly established somewhere as your permanent home, with no real plan to leave.', example:'The tribunal said he had ___ in England in every meaningful sense.',            distractors:['besotted','crystallised','domiciled'] },
  ],

  true_false: [
    { statement:'Griffin lived in Ireland until he was nine years old.',                          correct:true,  reveal:'✅ TRUE! His parents were Irish, and he moved to London at age nine.' },
    { statement:'The tribunal ruled in Griffin\u2019s favour and confirmed his non-dom status.',   correct:false, reveal:'❌ FALSE! The tribunal ruled against him, in HMRC\u2019s favour.' },
    { statement:'Non-dom status is still available to claim in the UK today.',                    correct:false, reveal:'❌ FALSE! Non-dom status was scrapped by the UK government in April 2025.' },
    { statement:'Griffin spent just 8 nights in Ireland in 2015, a year he claimed as "Irish".',  correct:true,  reveal:'✅ TRUE! The tribunal said that was far too little to count as living there.' },
    { statement:'HMRC challenged Griffin\u2019s tax returns from 2013 to 2020.',                  correct:true,  reveal:'✅ TRUE! That seven-year window is what the £20.5m bill covers.' },
  ],

  fix_mistakes: [
    { sentence:'"The tribunal judges <u>says</u> the ruling is final."', hint:'"Judges" is plural — check the verb form.', opts:['says → SAY','says → SAYING','says → HAS SAID'], correct:0, fb:'✅ SAY — "Judges" is plural, so the verb must be plural too.' },
    { sentence:'"Griffin claimed that he <u>lived</u> in Ireland for most of his life."', hint:'Reported speech about the past — shift the tense back.', opts:['lived → is living','lived → have lived','lived → had lived'], correct:2, fb:'✅ HAD LIVED — reported speech shifts a past claim back to the past perfect.' },
    { sentence:'"Griffin was <u>accused for</u> hiding his true tax home."', hint:'Check the preposition after "accused".', opts:['accused for → ACCUSED WITH','accused for → ACCUSED OF','accused for → ACCUSED BY'], correct:1, fb:'✅ ACCUSED OF — we say someone is "accused of" doing something.' },
    { sentence:'"If Griffin <u>spent</u> more time in Ireland, he would have won the case."', hint:'An unreal past situation — use the Third Conditional.', opts:['spent → would spend','spent → will spend','spent → had spent'], correct:2, fb:'✅ HAD SPENT — Third Conditional: "If he had spent more time there, he would have won."' },
  ],

  sentences: [
    { words:['HMRC','won','the','case','because','Griffin','had','settled','in','England.'],                 answer:'HMRC won the case because Griffin had settled in England.',              hint:'⚖️ About the tribunal\u2019s decision...' },
    { words:['A','person\u2019s','domicile,','which','can','follow','their','father\u2019s,','can','still','change','over','time.'], answer:'A person\u2019s domicile, which can follow their father\u2019s, can still change over time.', hint:'📜 About UK domicile law...' },
    { words:['Non-dom','status,','which','once','allowed','tax-free','foreign','income,','was','abolished','in','2025.'], answer:'Non-dom status, which once allowed tax-free foreign income, was abolished in 2025.', hint:'📬 About the end of non-dom status...' },
  ],

  word_builder: [
    { word:'domicile',  definition:'The country you treat in law as your permanent home' },
    { word:'tribunal',  definition:'A special court that decides disputes' },
    { word:'besotted',  definition:'Extremely fond of someone or something' },
    { word:'settled',   definition:'Properly established somewhere as your permanent home' },
    { word:'crystallise', definition:'To turn from a vague idea into a clear plan' },
  ],
},

   'the-midnight-chase-cocaine-speedboats-intermediate': {

  id:    'the-midnight-chase-cocaine-speedboats-intermediate',
  title: 'The Midnight Chase: Europe\'s Cocaine Gateway',
  level: 'Intermediate',
  track: 'intermediate',
  emoji: '🚤',
  badge: 'Radar Runner',

  // ── VOCAB ────────────────────────────────────────────────
  vocab: [
    {
      word:        'vessel',
      definition:  'A formal word for a ship or boat — not a blood vessel',
      example:     'This ___ can carry three tons of cargo.',
      distractors: ['gateway', 'authorities', 'tarpaulin'],
    },
    {
      word:        'authorities',
      definition:  'Officials with legal power to enforce the law',
      example:     '___ seized 51 tons in 2024.',
      distractors: ['vessel', 'tarpaulin', 'gateway'],
    },
    {
      word:        'disrupt',
      definition:  'To interrupt something and stop it working normally',
      example:     'Police have ___ed parts of the supply chain.',
      distractors: ['flooded', 'seized', 'become'],
    },
    {
      word:        'tarpaulin',
      definition:  'A large waterproof sheet used as a cover or shelter',
      example:     'The crew shelters under a ___.',
      distractors: ['vessel', 'gateway', 'authorities'],
    },
    {
      word:        'keep up with',
      definition:  'To move at the same speed as someone or something',
      example:     'Patrol boats can\'t ___ ___ ___ narcolanchas.',
      distractors: ['disrupt', 'become', 'flooded with'],
    },
    {
      word:        'gateway',
      definition:  'A route or place that gives access to somewhere else',
      example:     'The Strait has become a ___ into Europe.',
      distractors: ['vessel', 'tarpaulin', 'authorities'],
    },
   {
     word:        'become',
      definition:  'To start being something — NOT the same as German "bekommen" (to get)',
      example:     'It has ___ one of the busiest routes.',
      distractors: ['keep up with', 'disrupt', 'seized'],
    },
    {
      word:        'flooded with',
      definition:  'Overwhelmed by a huge amount of something',
      example:     'Europe has been ___ ___ record amounts of cocaine.',
      distractors: ['become', 'gateway', 'disrupt'],
    },
  ],

  // ── GRAMMAR 1: Present Perfect ────────────────────────────
  grammar: {
    topic: 'Present Perfect — describing trends up to now',
    rule:  'Present perfect: have/has + past participle. Used for something that started in the past and is still relevant now. "Seizures HAVE GROWN seven-fold." Often paired with "since" + a point in time.',
    exercises: [
      { sentence:'EU authorities ___ seven times more cocaine since 2013.', answer:'have seized', wrong:['seize','seized','are seizing'], explain:'Present perfect: have + past participle, for a trend up to now.' },
      { sentence:'The Strait ___ one of the busiest gateways into Europe.', answer:'has become',   wrong:['become','was becoming','becomes'], explain:'"The Strait" = it → has + past participle.' },
      { sentence:'Traffickers ___ from containers to speedboats in recent years.', answer:'have shifted', wrong:['shift','shifted','are shifting'], explain:'Present perfect for a change that is still ongoing.' },
      { sentence:'Police ___ parts of the supply chain, but traffickers adapt.', answer:'have disrupted', wrong:['disrupt','disrupted','are disrupting'], explain:'Present perfect: have + past participle, for a result still relevant now.' },
    ],
  },

  // ── GRAMMAR 2: Subject-Verb Agreement ─────────────────────
  grammar2: {
    topic: 'Subject-Verb Agreement — plural and singular nouns in news English',
    rule:  'Plural subjects (agents, seizures) take plural verbs: have/are. Singular/uncountable subjects (consumption, a vessel) take singular verbs: has/is. Easy to trip up on in fast-moving news writing.',
    exercises: [
      { sentence:'Spanish customs agents ___ confiscated dozens of boats this year.', answer:'have', wrong:['has','is','was'], explain:'"Agents" is plural, so it takes "have", not "has".' },
      { sentence:'Cocaine consumption ___ booming across Europe.', answer:'is', wrong:['are','have','were'], explain:'"Consumption" is singular/uncountable, so it takes "is", not "are".' },
      { sentence:'If customs officers ___ a narcolancha, they board it at once.', answer:'catch', wrong:['catches','caught','catching'], explain:'Zero conditional: both clauses use the base form.' },
      { sentence:'Since 2013, EU seizures ___ risen sharply.', answer:'have', wrong:['has','is','was'], explain:'"Seizures" is plural, so it takes "have risen", not "has risen".' },
    ],
  },

  // ── SENTENCE BUILDER ──────────────────────────────────────
  sentences: [
    { words:['Most','narcolanchas','are','too','fast','for','patrol','boats','to','catch.'], answer:'Most narcolanchas are too fast for patrol boats to catch', hint:'🚤 Why can\'t patrol boats catch them?' },
    { words:['Traffickers','have','shifted','from','big','containers','to','fast,','powerful','speedboats.'], answer:'Traffickers have shifted from big containers to fast, powerful speedboats', hint:'📦 How have smuggling tactics changed?' },
    { words:['EU','cocaine','seizures','have','grown','seven','times','over','in','a','decade.'], answer:'EU cocaine seizures have grown seven times over in a decade', hint:'📈 What has happened to EU seizure numbers?' },
  ],

  // ── WORD BUILDER ──────────────────────────────────────────
  word_builder: [
    { word:'vessel',      definition:'A formal word for a ship or boat' },
    { word:'authorities', definition:'Officials with power to enforce the law' },
    { word:'disrupt',     definition:'To interrupt and stop something working' },
    { word:'tarpaulin',   definition:'A large waterproof sheet used as shelter' },
    { word:'gateway',     definition:'A route that gives access to somewhere' },
  ],

  // ── TRUE / FALSE ───────────────────────────────────────────
  true_false: [
    { statement:'One single seizure near the Canary Islands topped 30 tons of cocaine.', correct:true,  reveal:'✅ TRUE! It was the largest single shipment ever confiscated anywhere.' },
    { statement:'Narcolanchas can reach around 60 knots, or roughly 70 mph.',              correct:true,  reveal:'✅ TRUE! That speed is exactly why patrol boats struggle to keep up.' },
    { statement:'Every narcolancha is caught within its first week at sea.',               correct:false, reveal:'❌ FALSE! Many run undetected for weeks, sometimes up to a month.' },
    { statement:'A fully loaded boat can carry cocaine worth about $200 million.',         correct:true,  reveal:'✅ TRUE! That\'s the estimated street value once it reaches northern Europe.' },
    { statement:'Customs agents always know exactly where a boat will land.',              correct:false, reveal:'❌ FALSE! That unpredictability is exactly what makes these boats so hard to stop.' },
    { statement:'Crews sometimes live on top of the cargo for up to a month.',             correct:true,  reveal:'✅ TRUE! They shelter under tarpaulins while waiting to unload.' },
  ],

},
      'weekly-drop-issue-022': {
    id:    'weekly-drop-issue-022',
    title: 'The Weekly Drop - Issue 022 - Red Card for the Books',
    level: 'All Levels',
    track: 'weekly-drop',
    emoji: '🟥',
    badge: 'Rule Referee',

    vocab: [
      { word:'sham',       definition:'Fake. It looks real, but it is not.',                       example:'The Commission called the sponsor contracts a ___ — they looked real, but were fake.', distractors:['sanction','loophole','turnover'] },
      { word:'breach',     definition:'Breaking a rule or a law.',                                 example:'It was a serious ___ of the financial rules.',                                          distractors:['sham','sanction','auditor'] },
      { word:'inflate',    definition:'Make a number bigger than it really is.',                   example:'The deals were designed to ___ the club\u2019s income.',                                distractors:['conceal','circumvent','vindicate'] },
      { word:'conceal',    definition:'Hide something on purpose.',                                example:'The club tried to ___ the real numbers from its auditors.',                             distractors:['inflate','appeal','vindicate'] },
      { word:'circumvent', definition:'Find a way around a rule instead of following it.',         example:'The Commission said City clearly meant to ___ the rules.',                              distractors:['appeal','conceal','frustrate'] },
      { word:'frustrate',  definition:'Stop something from working.',                              example:'The Commission also said City tried to ___ the investigation.',                         distractors:['vindicate','inflate','sanction'] },
      { word:'vindicate',  definition:'Show that someone was right.',                              example:'Masters said the ruling would ___ the League\u2019s decision to bring the case.',       distractors:['frustrate','circumvent','appeal'] },
      { word:'sanction',   definition:'A punishment for breaking rules.',                          example:'The ___ will be decided later, in a private hearing.',                                  distractors:['appeal','breach','loophole'] },
    ],

    true_false: [
      { statement:'The Commission checked City\u2019s finances for nine seasons.',                          correct:true,  reveal:'✅ TRUE! Nine seasons, from 2009/10 to 2017/18.' },
      { statement:'The sponsors paid the full fee themselves in every deal.',                                correct:false, reveal:'❌ FALSE! The sponsors paid only part of the fee. The owner\u2019s company paid the rest — in secret.' },
      { statement:'City can no longer appeal the ruling.',                                                   correct:false, reveal:'❌ FALSE! The club can still appeal until Friday 2 October.' },
      { statement:'The punishment (sanction) was announced together with the verdict.',                      correct:false, reveal:'❌ FALSE! The sanction will be decided later, in a private hearing.' },
      { statement:'The Premier League investigated the case for four years.',                                correct:true,  reveal:'✅ TRUE! Four years of investigation before the ruling.' },
      { statement:'League boss Richard Masters said the ruling vindicates the League\u2019s decision to bring the case.', correct:true, reveal:'✅ TRUE! "Vindicate" = show that someone was right.' },
      { statement:'The Commission said City tried to frustrate the investigation.',                          correct:true,  reveal:'✅ TRUE! "Frustrate" here means stop it from working properly — not just "make angry".' },
      { statement:'In English, "sanction" can only mean a punishment.',                                      correct:false, reveal:'❌ FALSE! It can also mean official approval. Always check the context!' },
    ],

    fix_mistakes: [
      { sentence:'"The Commission said City signed <u>genuine</u> sponsorship contracts."', hint:'The deals only looked real. They were fake.', opts:['genuine → LEGAL','genuine → ANNUAL','genuine → SHAM'], correct:2, fb:'✅ SHAM — the contracts looked real, but they were fake.' },
      { sentence:'"City <u>revealed</u> the real numbers from its auditors."', hint:'The club did not want the auditors to see the real numbers.', opts:['revealed → CONFIRMED','revealed → CONCEALED','revealed → ANNOUNCED'], correct:1, fb:'✅ CONCEALED — City hid the real numbers on purpose.' },
      { sentence:'"The club has the right to <u>ignore</u> the ruling until Friday 2 October."', hint:'Which word means: ask a higher body to change a decision?', opts:['ignore → APPEAL','ignore → SIGN','ignore → DELAY'], correct:0, fb:'✅ APPEAL — the club has until Friday 2 October to appeal.' },
      { sentence:'"Wenger said sport means winning by <u>ignoring</u> the rules."', hint:'His message in the video: respect the rules.', opts:['ignoring → SKIPPING','ignoring → BREAKING','ignoring → OBEYING'], correct:2, fb:'✅ OBEYING — Wenger\u2019s point is to respect the rules, not get around them.' },
    ],

    sentences: [
      { words:['guilty','City','of','The','all','found','Commission','charges'],                answer:'The Commission found City guilty of all charges',        hint:'⚖️ What was the verdict?' },
      { words:['only','The','part','sponsors','fee','paid','of','the'],                          answer:'The sponsors paid only part of the fee',                 hint:'💷 About the sham deals...' },
      { words:['has','until','City','appeal','to','Friday','2','October'],                       answer:'City has until Friday 2 October to appeal',              hint:'📅 What can City still do?' },
      { words:['sanction','private','will','The','hearing','decided','in','a','be','later'],     answer:'The sanction will be decided later in a private hearing', altAnswers:['The sanction will be decided in a private hearing later'], hint:'🔒 What happens next?' },
    ],

    word_builder: [
      { word:'sham',     definition:'Fake — it looks real, but it is not' },
      { word:'breach',   definition:'Breaking a rule or a law' },
      { word:'inflate',  definition:'Make a number bigger than it really is' },
      { word:'conceal',  definition:'Hide something on purpose' },
      { word:'sanction', definition:'A punishment for breaking rules' },
      { word:'auditor',  definition:'A person who checks a company\u2019s accounts' },
    ],
  },

   /* ═══════════════════════════════════════════════════════════════
   PASTE INTO lesson-data-registry.js
   Place it inside LESSON_DATA_REGISTRY, directly after the
   'weekly-drop-issue-022' entry (which already ends with a comma).
═══════════════════════════════════════════════════════════════ */

'tax-passport-control-information-exchange-tax': {

  id:    'tax-passport-control-information-exchange-tax',
  title: 'Passport Control for Tax Data',
  level: 'Tax English',
  track: 'tax',
  emoji: '🛂',
  badge: 'Data Diplomat',

  // ── VOCAB ────────────────────────────────────────────────
  vocab: [
    { word:'exchange of information', definition:'Tax offices in different countries share data about taxpayers', example:'Automatic ___ between tax offices is now standard practice.', distractors:['double taxation','paper trail','arbitration'] },
    { word:'on request',              definition:'Only when another country asks for details about one case',     example:'Germany asked Spain for details about one client, so the data was sent ___.', distractors:['spontaneous','automatic','in advance'] },
    { word:'spontaneous',             definition:'Done without being asked',                                       example:'A ___ exchange happens when a country shares useful news without a request.', distractors:['on request','compulsory','annual'] },
    { word:'disclose',                definition:'To tell the authorities something that was hidden or private',  example:'Clients must ___ their foreign income to the tax office.', distractors:['comply','assess','impose'] },
    { word:'taxpayer',                definition:'A person or company that pays tax',                              example:'The ___ filed an objection against the assessment.', distractors:['intermediary','auditor','competent authority'] },
    { word:'double taxation',         definition:'The same income is taxed in two countries',                      example:'The treaty is designed to prevent ___ of the same income.', distractors:['penalty','audit','deadline'] },
    { word:'mutual agreement procedure', definition:'Two countries talk to solve a tax dispute (MAP)',             example:'A ___ helps two countries to solve a tax dispute.', distractors:['arbitration','audit','exchange on request'] },
    { word:'competent authority',     definition:'The office with official power to decide a treaty case',         example:'The request goes to the ___ of the home country.', distractors:['intermediary','taxpayer','auditor'] },
    { word:'arbitration',             definition:'An independent panel decides when two sides cannot agree',       example:'If the countries cannot agree, the case may go to ___.', distractors:['penalty','disclosure','deadline'] },
    { word:'intermediary',            definition:'An advisor, bank or lawyer who designs or sells a tax arrangement', example:'Under DAC6, an ___ must report certain cross-border arrangements.', distractors:['taxpayer','competent authority','auditor'] },
    { word:'reportable arrangement',  definition:'A cross-border structure that must be reported to the tax office (DAC6)', example:'The structure counted as a ___ and had to be reported.', distractors:['paper trail','double taxation','audit'] },
    { word:'deadline',                definition:'The last day you can do something',                              example:'The reporting ___ is 30 days after the arrangement is made available.', distractors:['penalty','audit','treaty'] },
    { word:'penalty',                 definition:'Money you pay for breaking a rule',                              example:'A late report can lead to a ___.', distractors:['deadline','refund','allowance'] },
    { word:'comply with',             definition:'To follow a rule or law',                                        example:'Advisors must ___ the reporting rules.', distractors:['disclose','impose','assess'] },
    { word:'paper trail',             definition:'Documents that show what happened and when',                     example:'In an audit, a clear ___ is your best friend.', distractors:['red tape','loophole','deadline'] },
    { word:'audit',                   definition:'An official check of accounts or tax returns',                   example:'The tax office announced an ___ of the company\'s accounts.', distractors:['penalty','arbitration','refund'] },
  ],

  // ── GRAMMAR 1: Prepositions ───────────────────────────────
  grammar: {
    topic: 'Prepositions after verbs, adjectives and with deadlines',
    rule:  'Learn prepositions together with the word they follow: comply WITH, responsible FOR, subject TO. For deadlines use BY (not later than): "by Friday". UNTIL means for the whole time up to that moment. German "bis" can mean both, so be careful.',
    exercises: [
      { sentence:'We must report the income ___ Friday.',          answer:'by',   wrong:['until','on','at'],  explain:'A deadline = BY Friday (not later than). "Until" means for the whole time up to Friday.' },
      { sentence:'She is responsible ___ the filing.',             answer:'for',  wrong:['of','to','with'],   explain:'responsible FOR something. "Responsible of" is a common slip.' },
      { sentence:'Our client is subject ___ a tax audit.',         answer:'to',   wrong:['of','at','by'],     explain:'subject TO an audit.' },
      { sentence:'Advisors must comply ___ the reporting rules.',  answer:'with', wrong:['to','of','at'],     explain:'comply WITH a rule. "Comply to" is a common slip.' },
    ],
  },

  // ── GRAMMAR 2: Tenses, uncountable nouns, inversion ───────
  grammar2: {
    topic: 'Past simple, uncountable nouns and formal inversion',
    rule:  'With a finished time word (yesterday, last month) use the past simple, not the present perfect. "Information" is uncountable: no plural, no "an". In formal English, "Should + subject + verb" can replace "If": "Should the client fail to file, a penalty applies."',
    exercises: [
      { sentence:'The tax office ___ the letter yesterday.',                 answer:'sent',         wrong:['has sent','is sending','sends'],            explain:'"Yesterday" is a finished time, so we use the past simple: sent.' },
      { sentence:'The authority needs more ___.',                            answer:'information',  wrong:['informations','an information','informative'], explain:'"Information" is uncountable: no plural form.' },
      { sentence:'___ the client fail to file, a penalty applies.',          answer:'Should',       wrong:['Would','Did','Were'],                       explain:'Formal inversion: "Should the client fail…" = "If the client fails…".' },
      { sentence:'Germany ___ Spain for details last month.',                answer:'asked',        wrong:['has asked','asks','is asking'],             explain:'"Last month" is a finished time, so we use the past simple: asked.' },
    ],
  },

  // ── SENTENCE BUILDER ──────────────────────────────────────
  sentences: [
    { words:['banks','report','foreign','accounts','automatically','under','the','CRS'], answer:'banks report foreign accounts automatically under the CRS', hint:'🏦 What happens to foreign accounts under the CRS?' },
    { words:['two','countries','talk','to','solve','a','tax','dispute'],                  answer:'two countries talk to solve a tax dispute',                 hint:'🤝 What happens in a mutual agreement procedure?' },
    { words:['advisors','must','comply','with','the','reporting','rules'],               answer:'advisors must comply with the reporting rules',             hint:'📋 What must advisors do under DAC6?' },
    { words:['a','late','report','may','lead','to','a','penalty'],                       answer:'a late report may lead to a penalty',                       hint:'⏰ What is the risk of missing a deadline?' },
  ],

  // ── WORD BUILDER ──────────────────────────────────────────
  word_builder: [
    { word:'disclose',     definition:'To tell the authorities something that was hidden' },
    { word:'deadline',     definition:'The last day you can do something' },
    { word:'penalty',      definition:'Money you pay for breaking a rule' },
    { word:'intermediary', definition:'An advisor or bank who designs a tax arrangement' },
    { word:'arbitration',  definition:'An independent panel decides a dispute' },
    { word:'taxpayer',     definition:'A person or company that pays tax' },
  ],

  // ── TRUE / FALSE ──────────────────────────────────────────
  true_false: [
    { statement:'Under the CRS, a bank reports foreign clients\' accounts to the local tax office.', correct:true,  reveal:'✅ TRUE! The local tax office then passes the data on to the client\'s home country, automatically.' },
    { statement:'Bank secrecy still protects foreign accounts from automatic exchange.',           correct:false, reveal:'❌ FALSE! Bank secrecy no longer blocks automatic exchange of information between participating countries.' },
    { statement:'A spontaneous exchange of information happens only when another country asks for it.', correct:false, reveal:'❌ FALSE! That describes exchange ON REQUEST. Spontaneous means a country shares useful information without being asked.' },
    { statement:'A mutual agreement procedure is meant to remove double taxation.',                correct:true,  reveal:'✅ TRUE! Two countries talk to agree which one taxes the income, so the taxpayer is not taxed twice.' },
    { statement:'In arbitration, an independent panel makes the decision.',                         correct:true,  reveal:'✅ TRUE! Some treaties allow arbitration when the two authorities cannot agree.' },
    { statement:'Under DAC6, an intermediary may have to report a cross-border arrangement.',      correct:true,  reveal:'✅ TRUE! Advisors and banks who design or sell reportable arrangements can have their own reporting duty.' },
    { statement:'"Tax avoidance" and "tax evasion" mean exactly the same thing.',                   correct:false, reveal:'❌ FALSE! Avoidance is legal tax planning. Evasion is illegal: hiding income or facts from the tax office.' },
    { statement:'A good paper trail can help you in a tax audit.',                                  correct:true,  reveal:'✅ TRUE! Clear documents show what happened and when, which makes an audit much easier.' },
  ],

},

   'young-faithful-sikh-britain-advanced': {

  id:    'young-faithful-sikh-britain-advanced',
  title: 'Young & Faithful: A Young Sikh in Britain',
  level: 'Advanced',
  track: 'advanced',
  emoji: '🧡',
  badge: 'Seva Spirit',

  vocab: [
    { word:'grounded',      definition:'Calm, stable and sensible; with your feet on the earth.',          example:'Prayer keeps her calm and ___.',                              distractors:['devout','chaste','selfless'] },
    { word:'melt away',     definition:'To slowly disappear, like ice in the sun.',                        example:'When the music starts, my worries ___ ___.',                  distractors:['transcend','observe','hold on'] },
    { word:'devout',        definition:'Very religious; takes faith seriously.',                           example:'Her grandmother is a very ___ woman who prays daily.',        distractors:['observant','chaste','communal'] },
    { word:'scripture',     definition:'The holy writings of a religion.',                                 example:'The ___ is recited aloud during the service.',                distractors:['hymn','pilgrimage','reincarnation'] },
    { word:'hymn',          definition:'A religious song or poem of praise.',                              example:'The whole congregation sang a ___ together.',                 distractors:['scripture','pilgrimage','asceticism'] },
    { word:'transcend',     definition:'To go beyond a limit, like the ego or everyday life.',             example:'To sense God, you must ___ your ego.',                        distractors:['observe','recite','melt away'] },
    { word:'omnipresent',   definition:'Present everywhere at the same time.',                             example:'Sikhs believe in an ___ God who is in everything.',           distractors:['monumental','observant','communal'] },
    { word:'communal',      definition:'Shared by a whole group or community.',                            example:'After the service, a free ___ meal is served to everyone.',   distractors:['selfless','devout','chaste'] },
    { word:'selfless',      definition:'Putting other people first, without wanting a reward.',            example:'Seva means ___ service, with no reward expected.',            distractors:['devout','communal','omnipresent'] },
    { word:'pilgrimage',    definition:'A journey to a holy place for religious reasons.',                 example:'Her family makes a ___ to the Golden Temple.',                distractors:['scripture','hymn','reincarnation'] },
    { word:'monumental',    definition:'Hugely important or impressive.',                                  example:'The Golden Temple is a ___ place in Sikh history.',           distractors:['omnipresent','observant','chaste'] },
    { word:'observant',     definition:'Following the rules of your religion carefully.',                  example:'An ___ Sikh may wear a turban over uncut hair.',              distractors:['communal','monumental','chaste'] },
    { word:'asceticism',    definition:'A strict life without pleasure or comfort, for religious reasons.', example:'There is no ___ in Sikhism: believers can enjoy life.',      distractors:['reincarnation','pilgrimage','scripture'] },
    { word:'chaste',        definition:'Not having sex before marriage; pure (a formal word).',            example:'She wants to stay ___ until she meets the right partner.',    distractors:['devout','observant','selfless'] },
    { word:'reincarnation', definition:'The belief that a soul is born again in a new body.',              example:'Sikhs believe in ___: souls are born again and again.',       distractors:['pilgrimage','asceticism','scripture'] },
    { word:'in tune with',  definition:'Aware of, and connected to, something or someone.',                example:'I feel ___ ___ my emotions after prayer.',                    distractors:['grounded in','devout to','selfless of'] },
  ],

  grammar: {
    topic: 'Subject-verb agreement and prepositions',
    rule:  'Everybody, everyone and nobody are singular: "Everybody IS welcome." Learn prepositions with their words: present IN something. Use FOR + a period of time (for three years) and SINCE + a starting point (since 2019). After "be used to", use the -ing form.',
    exercises: [
      { sentence:'Everybody ___ welcome at the table.',               answer:'is',      wrong:['are','be','were'],              explain:'"Everybody" is singular, so we use "is".' },
      { sentence:'God is present ___ everything and everyone.',       answer:'in',      wrong:['on','at','by'],                 explain:'present IN something.' },
      { sentence:'She has lived in Reading ___ three years.',         answer:'for',     wrong:['since','from','during'],        explain:'FOR + a period of time. German "seit" covers both for and since!' },
      { sentence:'He is used to ___ every morning.',                  answer:'praying', wrong:['pray','prayed','prays'],        explain:'be used to + -ing form.' },
    ],
  },

  grammar2: {
    topic: 'Wishes about the present; since vs for',
    rule:  'A wish about the present uses the past simple: "I wish I HAD more time." For a formal or unreal "be", use "were": "I wish he WERE calmer." SINCE + a point in time, FOR + a length of time.',
    exercises: [
      { sentence:'I wish I ___ more time to pray.',                   answer:'had',     wrong:['have','will have','having'],    explain:'wish + past simple for an unreal present situation.' },
      { sentence:'She has worked at the bank ___ 2025.',              answer:'since',   wrong:['for','from','during'],          explain:'SINCE + a starting point in time.' },
      { sentence:'I wish my brother ___ calmer.',                     answer:'were',    wrong:['is','would','will be'],         explain:'After "wish", we use "were" for an unreal present state.' },
      { sentence:'Everybody ___ the right to feel calm.',             answer:'has',     wrong:['have','having','are'],          explain:'"Everybody" is singular, so "has", not "have".' },
    ],
  },

  sentences: [
    { words:['Everybody','is','welcome','at','the','table'],                       answer:'Everybody is welcome at the table',                  hint:'🍛 About the free meal...' },
    { words:['Sikhism','is','the','youngest','of','the','major','religions'],       answer:'Sikhism is the youngest of the major religions',     hint:'📅 About its age...' },
    { words:['Her','worries','melt','away','when','she','prays'],                  answer:'Her worries melt away when she prays',               hint:'🫧 About how she feels...' },
    { words:['Volunteers','do','selfless','service','called','seva'],              answer:'Volunteers do selfless service called seva',         hint:'🤲 About the volunteers...' },
  ],

  word_builder: [
    { word:'grounded',   definition:'Calm and stable' },
    { word:'devout',     definition:'Very religious' },
    { word:'hymn',       definition:'A religious song of praise' },
    { word:'scripture',  definition:'The holy writings of a religion' },
    { word:'pilgrimage', definition:'A journey to a holy place' },
    { word:'selfless',   definition:'Putting others first' },
  ],

  true_false: [
    { statement:'Damandeep visits the gurdwara once a week.',                                       correct:true,  reveal:'✅ TRUE! She goes at least once a week to de-stress and feel connected.' },
    { statement:'Sikhism is the oldest of the major world religions.',                               correct:false, reveal:'❌ FALSE! It is the YOUNGEST, emerging in the 15th century.' },
    { statement:'The communal meal after the service is vegetarian and free of charge.',            correct:true,  reveal:'✅ TRUE! Everyone is welcome, whatever their religion or background.' },
    { statement:'Britain has the largest Sikh community in Europe.',                                correct:true,  reveal:'✅ TRUE! About 550,000 Sikhs live in Britain.' },
    { statement:'Most of the 25–30 million Sikhs in the world live in Britain.',                    correct:false, reveal:'❌ FALSE! The overwhelming majority live in India.' },
    { statement:'Sikhism teaches that believers must give up all pleasure and comfort.',            correct:false, reveal:'❌ FALSE! There is no asceticism in Sikhism. Believers are free to enjoy life.' },
    { statement:'"Devout" means the same as the German word "devot" (submissive).',                correct:false, reveal:'❌ FALSE! "Devout" means deeply religious. German "devot" means unterwürfig. A false friend!' },
    { statement:'In Sikh belief, a human life is the highest form of life.',                        correct:true,  reveal:'✅ TRUE! The goal is to leave the cycle of rebirth and become one with God.' },
  ],

},

    'tax-invoice-inspector-tax': {

  id:    'tax-invoice-inspector-tax',
  title: 'The Invoice Inspector',
  level: 'Tax',
  track: 'tax',
  emoji: '🧾',
  badge: 'Invoice Inspector',

  vocab: [
    { word:'purchase order',      definition:'A document from the buyer that says what to buy and at what price.', example:'No ___ ___, no payment: that is our rule.',                 distractors:['payment terms','credit note','remittance'] },
    { word:'payment terms',       definition:'The rules for when and how an invoice must be paid.',               example:'Our ___ ___ say you must pay within 30 days.',              distractors:['purchase order','reminder','receipt'] },
    { word:'receipt',             definition:'A paper that shows you have paid.',                                 example:'Keep the ___ for the tax office.',                          distractors:['reminder','remittance','duplicate'] },
    { word:'supporting document', definition:'A paper that proves a booking, like an invoice, a contract or a receipt.', example:'Every booking needs a ___ ___.',                      distractors:['payment terms','reminder','remittance'] },
    { word:'duplicate',           definition:'An exact second copy of something.',                                example:'We found a ___ invoice and paid it only once.',             distractors:['reminder','overdue','outstanding'] },
    { word:'overdue',             definition:'Not paid, and the due date has passed.',                            example:'The invoice is two weeks ___.',                             distractors:['deductible','spoofed','duplicate'] },
    { word:'outstanding',         definition:'Not paid yet. (In daily English it can also mean "excellent".)',    example:'The ___ amount is €480.',                                   distractors:['spoofed','deductible','duplicate'] },
    { word:'reminder',            definition:'A polite letter or email that says: "Please pay."',                 example:'We sent a ___ because the invoice was not paid.',           distractors:['receipt','credit note','remittance'] },
    { word:'spoofed',             definition:'Faked to look real, for example an email with a false sender.',     example:'It was a ___ email with a false sender.',                   distractors:['duplicate','overdue','deductible'] },
    { word:'remittance',          definition:'Money you send to pay someone.',                                    example:'We sent the ___ to the supplier’s bank on Friday.',         distractors:['deductible','overdue','spoofed'] },
    { word:'reconcile',           definition:'Check that two sets of numbers match.',                             example:'Please ___ the bank account every month.',                  distractors:['chase','write off','receipt'] },
    { word:'settle',              definition:'Pay a bill completely.',                                            example:'Please ___ the invoice by Friday.',                         distractors:['chase','write off','duplicate'] },
    { word:'chase',               definition:'Contact someone again and again to get a payment.',                 example:'We ___ late payers every week.',                            distractors:['settle','reconcile','deductible'] },
    { word:'credit note',         definition:'A document that cancels all or part of an invoice.',                example:'The goods were broken, so the supplier sent a ___ ___.',    distractors:['purchase order','reminder','remittance'] },
    { word:'write off',           definition:'Remove a debt from the books because it will not be paid.',         example:'After two years we had to ___ ___ the debt.',               distractors:['reconcile','receipt','overdue'] },
    { word:'deductible',          definition:'Allowed to be taken off your taxable income.',                      example:'Travel costs are ___ if they are for work.',                distractors:['outstanding','overdue','spoofed'] },
  ],

  grammar: {
    topic: 'must, mustn’t and don’t have to',
    rule:  'MUST = a strong rule: "You must keep the receipt." MUSTN’T = it is forbidden. DON’T HAVE TO = it is not necessary (German "nicht müssen"). Must has no past form: use HAD TO.',
    exercises: [
      { sentence:'You ___ show the original. A scan is enough.',                      answer:'don’t have to', wrong:['mustn’t','must','can’t'],              explain:'Not necessary = don’t have to. "Mustn’t" would mean forbidden.' },
      { sentence:'You ___ copy client files to a private USB stick. It is forbidden.', answer:'mustn’t',       wrong:['don’t have to','needn’t to','have to'], explain:'Forbidden = mustn’t.' },
      { sentence:'Last year we ___ send every credit note by post.',                  answer:'had to',        wrong:['must','musted','have to'],             explain:'Must has no past form. Use had to.' },
      { sentence:'Bookkeepers ___ keep a receipt for every payment.',                 answer:'must',          wrong:['mustn’t','don’t must','are must'],     explain:'A strong rule = must.' },
    ],
  },

  grammar2: {
    topic: 'Time prepositions for deadlines',
    rule:  'ON + a date: due on 30 June. BY + a deadline: by Friday = on or before Friday. WITHIN + a period: within 14 days. FOR + a length of time: overdue for three weeks.',
    exercises: [
      { sentence:'The invoice is due ___ 30 June.',                       answer:'on',     wrong:['in','at','to'],              explain:'due ON + a date.' },
      { sentence:'Please pay ___ 14 days of the invoice date.',           answer:'within', wrong:['until','during','since'],    explain:'WITHIN + a period of time.' },
      { sentence:'Payment is due ___ Friday at the latest.',              answer:'by',     wrong:['within','since','for'],      explain:'BY + a deadline = on or before.' },
      { sentence:'The invoice has been overdue ___ three weeks.',         answer:'for',    wrong:['since','by','on'],           explain:'FOR + a length of time. German "seit" covers both for and since!' },
    ],
  },

  sentences: [
    { words:['Please','settle','the','invoice','within','14','days'],                         answer:'Please settle the invoice within 14 days',                 hint:'💶 About paying on time...' },
    { words:['Ben','checks','every','purchase','order','before','paying'],                    answer:'Ben checks every purchase order before paying',            hint:'🔍 About a careful bookkeeper...' },
    { words:['The','spoofed','email','had','a','false','sender'],                             answer:'The spoofed email had a false sender',                     hint:'🎭 About a fake message...' },
    { words:['Sabine','issued','a','credit','note','for','the','broken','goods'],             answer:'Sabine issued a credit note for the broken goods',         hint:'📦 About returned goods...' },
  ],

  word_builder: [
    { word:'receipt',     definition:'A paper that shows you paid' },
    { word:'overdue',     definition:'Not paid after the due date' },
    { word:'spoofed',     definition:'Faked to look real' },
    { word:'reconcile',   definition:'Check that two sets of numbers match' },
    { word:'remittance',  definition:'Money you send to pay someone' },
    { word:'deductible',  definition:'Allowed to be taken off your taxable income' },
  ],

  true_false: [
    { statement:'A credit note reduces or cancels an invoice.',                                                  correct:true,  reveal:'✅ TRUE! A credit note cancels all or part of an invoice (Gutschrift).' },
    { statement:'When we talk about invoices, "outstanding" always means "excellent".',                          correct:false, reveal:'❌ FALSE! An outstanding invoice is not paid yet.' },
    { statement:'"Receipt" is the English word for a cooking recipe.',                                           correct:false, reveal:'❌ FALSE! A receipt shows you paid. A cooking recipe is "recipe", a doctor’s note is "prescription".' },
    { statement:'A spoofed email pretends to come from a real sender.',                                          correct:true,  reveal:'✅ TRUE! The sender is not who he says he is.' },
    { statement:'If a supplier emails "our bank details have changed", call them on a number you already know.', correct:true,  reveal:'✅ TRUE! Never trust the email alone.' },
    { statement:'Payment terms of 30 days mean you must pay within 30 days.',                                    correct:true,  reveal:'✅ TRUE! Counted from the invoice date.' },
    { statement:'To "write off" a debt means to chase it every week.',                                           correct:false, reveal:'❌ FALSE! Write off = remove the debt from the books because it will not be paid. Chase = ask again and again.' },
    { statement:'English "You mustn’t" means the same as German "Du musst nicht".',                              correct:false, reveal:'❌ FALSE! "Mustn’t" = forbidden. For "nicht müssen" say "don’t have to".' },
  ],

},

    'weekly-drop-issue-023': {

  id:    'weekly-drop-issue-023',
  title: 'The Weekly Drop - Issue 023 - Home-Made Money',
  level: 'Weekly Drop',
  track: 'weeklydrop',
  emoji: '💶',
  badge: 'Money Maker',

  vocab: [
    { word:'legal tender',  definition:'Money that the law says everybody must accept.',          example:'Only the euro is ___ ___ in Germany.',                  distractors:['tax return','bank loan','voucher'] },
    { word:'currency',      definition:'The money system of a country or a region.',              example:'The euro is the official ___ of Germany.',              distractors:['voucher','deduction','reward'] },
    { word:'complementary', definition:'Added to something, so the two work together.',           example:'A ___ currency lives next to the euro.',                distractors:['counterfeit','valid','complimentary'] },
    { word:'authorise',     definition:'To give official permission.',                            example:'Only the central bank can ___ new banknotes.',          distractors:['expire','circulate','offset'] },
    { word:'regulate',      definition:'To control something with rules.',                        example:'The state can ___ the banks with new rules.',           distractors:['expire','offset','reward'] },
    { word:'deduction',     definition:'An amount that is taken away from a total.',              example:'Shops pay a 5% ___ when they swap notes for euros.',    distractors:['voucher','incentive','supplier'] },
    { word:'expire',        definition:'To end, because the time is over.',                       example:'After three years, the old notes ___.',                distractors:['circulate','regulate','authorise'] },
    { word:'valid',         definition:'Accepted by the rules, so you can use it.',               example:'The note is only ___ in this region.',                  distractors:['counterfeit','complementary','authorised'] },
    { word:'voucher',       definition:'A paper or code you can use instead of money in a shop.', example:'I paid for the cinema with a ___.',                     distractors:['deduction','supplier','currency'] },
    { word:'incentive',     definition:'Something that gives you a reason to do something.',      example:'A 5% discount is a good ___ to shop locally.',          distractors:['deduction','supplier','voucher'] },
    { word:'offset',        definition:'To balance something bad with something good.',           example:'Local firms pay into a fund to ___ their CO2.',         distractors:['expire','regulate','circulate'] },
    { word:'supplier',      definition:'A company that sells goods to another company.',          example:'My ___ brings fresh flour every Monday.',               distractors:['voucher','incentive','currency'] },
    { word:'supply chain',  definition:'All the steps from making a product to selling it.',      example:'Local shopping makes the ___ ___ shorter.',             distractors:['legal tender','deduction','reward'] },
    { word:'reward',        definition:'Something you get for good behaviour.',                   example:'You get a small ___ for sharing a car.',                distractors:['deduction','supplier','currency'] },
    { word:'counterfeit',   definition:'Fake money, made to look real.',                          example:'Watermarks make it hard to ___ banknotes.',             distractors:['circulate','authorise','expire'] },
    { word:'circulate',     definition:'To move around from person to person.',                   example:'Money must ___ from hand to hand.',                     distractors:['expire','offset','regulate'] },
  ],

  grammar: {
    topic: 'Countable and uncountable nouns: much/many, less/fewer',
    rule:  'Money, cash and income are uncountable: use MUCH and LESS ("not much money", "less cash"). Coins, euros and businesses are countable: use MANY and FEWER ("many coins", "fewer businesses").',
    exercises: [
      { sentence:'There is not ___ money in my wallet.',        answer:'much',  wrong:['many','few','a few'],     explain:'Money is uncountable, so we use "much".' },
      { sentence:'How ___ coins do you have?',                  answer:'many',  wrong:['much','less','little'],   explain:'Coins are countable, so we use "many".' },
      { sentence:'Today people carry ___ coins than before.',   answer:'fewer', wrong:['less','lesser','little'], explain:'Countable nouns take "fewer".' },
      { sentence:'I have ___ cash than my brother.',            answer:'less',  wrong:['fewer','many','few'],     explain:'Cash is uncountable, so we use "less".' },
    ],
  },

  grammar2: {
    topic: 'Relative clauses: who, which, whose',
    rule:  'Use WHO for people, WHICH or THAT for things, and WHOSE to show belonging: "the teacher who invented it", "the note which is valid here", "Gelleri, whose students helped him".',
    exercises: [
      { sentence:'The teacher ___ invented the Chiemgauer lives in Bavaria.', answer:'who',   wrong:['which','whose','what'], explain:'WHO for people.' },
      { sentence:'The note, ___ is only valid here, has a watermark.',        answer:'which', wrong:['who','whose','what'],   explain:'WHICH for things.' },
      { sentence:'Gelleri, ___ students helped him, taught economics.',       answer:'whose', wrong:['who','which','that'],   explain:'WHOSE shows belonging: his students.' },
      { sentence:'The shop ___ accepts Chiemgauers is next door.',            answer:'that',  wrong:['who','whose','what'],   explain:'THAT (or which) for things.' },
    ],
  },

  sentences: [
    { words:['Money','must','circulate','from','hand','to','hand'],             answer:'Money must circulate from hand to hand',        hint:'🔄 About the cash...' },
    { words:['The','notes','expire','after','three','years'],                   answer:'The notes expire after three years',            hint:'⏳ About time...' },
    { words:['Local','shopping','shortens','the','supply','chain'],             answer:'Local shopping shortens the supply chain',      hint:'🚚 About the shops...' },
    { words:['The','Chiemgauer','is','a','complementary','currency'],           answer:'The Chiemgauer is a complementary currency',    hint:'💶 About the money...' },
  ],

  word_builder: [
    { word:'voucher',   definition:'A paper to use instead of money' },
    { word:'currency',  definition:'The money system of a country' },
    { word:'expire',    definition:'To end, because time is over' },
    { word:'reward',    definition:'Something you get for good behaviour' },
    { word:'supplier',  definition:'A company that sells to a business' },
    { word:'circulate', definition:'To move around from person to person' },
  ],

  true_false: [
    { statement:'The Chiemgauer is legal tender in Germany.',                          correct:false, reveal:'❌ FALSE! Only the euro is legal tender.' },
    { statement:'One Chiemgauer is worth one euro.',                                   correct:true,  reveal:'✅ TRUE! They have the same value.' },
    { statement:'Chiemgauer notes expire after three years.',                          correct:true,  reveal:'✅ TRUE! You also buy a sticker every six months to keep a note valid.' },
    { statement:'Ordinary customers can swap Chiemgauers for euros.',                  correct:false, reveal:'❌ FALSE! Only businesses can, and they pay a 5% deduction.' },
    { statement:'The Chiemgauer started as a school experiment.',                      correct:true,  reveal:'✅ TRUE! A teacher and his students invented it 24 years ago.' },
    { statement:'More than half of the local people use the Chiemgauer.',              correct:false, reveal:'❌ FALSE! Fewer than 1% of locals use it.' },
    { statement:'"Complementary" means the same as "complimentary" (free).',           correct:false, reveal:'❌ FALSE! Complementary = ergänzend. Complimentary = gratis. A false friend!' },
    { statement:'The climate bonus rewards people for green behaviour.',               correct:true,  reveal:'✅ TRUE! For example solar panels, shared cars and repaired jeans.' },
  ],

},

    'weekly-drop-issue-024': {

  id:    'weekly-drop-issue-024',
  title: 'The Weekly Drop - Issue 024 - Robot Trainers',
  level: 'All Levels',
  track: 'weekly-drop',
  emoji: '🤖',
  badge: 'Robot Wrangler',

  vocab: [
    { word:'gig worker',      definition:'Someone who takes short, separate jobs and has no fixed contract.', example:'A ___ ___ chooses when to work.',                       distractors:['footage','incentive','supervision'] },
    { word:'footage',         definition:'Video that a camera has recorded.',                                 example:'The ___ goes to a tech company.',                        distractors:['incentive','bottleneck','supervision'] },
    { word:'incentive',       definition:'A reason or reward that makes you want to do something.',           example:'Double pay was a big ___.',                              distractors:['footage','bottleneck','supervision'] },
    { word:'gung ho',         definition:'Very excited and eager, sometimes without thinking enough.',        example:'Dre was ___ ___ about the cameras.',                     distractors:['nimble','get left behind','stick around'] },
    { word:'get left behind', definition:'Fail to keep up while everybody else moves forward.',               example:'I do not want to ___ ___ ___.',                          distractors:['gung ho','stick around','deploy'] },
    { word:'rig',             definition:'A set of equipment for a special job.',                             example:'Ed wears a camera ___ with five lenses.',                distractors:['footage','incentive','bottleneck'] },
    { word:'nimble',          definition:'Quick and flexible in your movements.',                             example:'Robots are getting more ___ than ever.',                 distractors:['gung ho','annotate','deploy'] },
    { word:'bottleneck',      definition:'The one slow point that holds up the whole process.',               example:'Good data is the ___ for robots.',                       distractors:['incentive','supervision','footage'] },
    { word:'annotate',        definition:'Add notes or labels to data, so a computer can learn from it.',     example:'Workers ___ the video with labels.',                     distractors:['deploy','wrangle','stick around'] },
    { word:'minimum wage',    definition:'The lowest hourly pay that the law allows.',                        example:'The job pays above ___ ___.',                            distractors:['incentive','supervision','gig worker'] },
    { word:'deploy',          definition:'Put something into use, ready for work.',                           example:'Companies can ___ robots for every job.',                distractors:['annotate','wrangle','stick around'] },
    { word:'stick around',    definition:'Stay for a long time; not go away.',                                example:'The robots will ___ ___ forever.',                       distractors:['deploy','annotate','get left behind'] },
    { word:'supervision',     definition:'Watching and controlling work to keep it safe and correct.',        example:'Robots still need human ___.',                           distractors:['incentive','footage','bottleneck'] },
    { word:'wrangle',         definition:'Look after and control animals or difficult things.',               example:'A new job: to ___ robots for a living.',                 distractors:['deploy','annotate','stick around'] },
  ],

  grammar: {
    topic: 'Present continuous: now and changing trends',
    rule:  'Use the present continuous (am/is/are + verb-ing) for things happening right now and for changes around us: "Dre IS WEARING a vest right now." "Robots ARE GETTING smarter." Use the simple present for habits: "Dre CUTS hair every day."',
    exercises: [
      { sentence:'Look! Dre ___ a vest right now.',                   answer:'is wearing',  wrong:['wears','wear','is wear'],          explain:'Right now = present continuous: is wearing.' },
      { sentence:'Today, robots ___ smarter and smarter.',            answer:'are getting', wrong:['gets','is getting','got'],         explain:'A change that is happening now: are getting.' },
      { sentence:'Virginia ___ her work at the moment.',              answer:'is recording',wrong:['records','record','recorded'],     explain:'At the moment = present continuous: is recording.' },
      { sentence:'Dre ___ hair every day.',                           answer:'cuts',        wrong:['is cutting','cutting','cut'],      explain:'A habit (every day) = simple present: cuts.' },
    ],
  },

  grammar2: {
    topic: 'Comparatives: -er than, more than, as … as',
    rule:  'Short adjectives take -er + than: "cheaper than". Use "more" + longer adjectives: "more nimble than". Always say THAN after a comparative (German "als"). For "equally", use as … as: "as hard AS coding" (German "wie").',
    exercises: [
      { sentence:'Robots are ___ than people at some jobs.',          answer:'cheaper', wrong:['more cheap','cheap','cheapest'],      explain:'Short adjective + -er + than.' },
      { sentence:'She earns more ___ minimum wage.',                  answer:'than',    wrong:['as','then','that'],                   explain:'more … THAN. German "als" = than.' },
      { sentence:'Cutting hair is as hard ___ coding.',               answer:'as',      wrong:['than','that','like'],                 explain:'as … AS for "equally".' },
      { sentence:'The new robot is ___ than the old one.',            answer:'faster',  wrong:['more fast','fastest','fast'],         explain:'Short adjective + -er + than.' },
    ],
  },

  sentences: [
    { words:['Dre','is','wearing','a','vest','with','five','cameras'],        answer:'Dre is wearing a vest with five cameras',      hint:'🎥 About the barber...' },
    { words:['Robots','are','getting','more','nimble','than','ever'],         answer:'Robots are getting more nimble than ever',     hint:'🤖 About the machines...' },
    { words:['Virginia','earns','more','than','minimum','wage'],              answer:'Virginia earns more than minimum wage',        hint:'💰 About the pay...' },
    { words:['Robots','still','need','human','supervision'],                  answer:'Robots still need human supervision',          hint:'👀 About the future...' },
  ],

  word_builder: [
    { word:'nimble',     definition:'Quick and flexible' },
    { word:'footage',    definition:'Video from a camera' },
    { word:'deploy',     definition:'Put into use' },
    { word:'annotate',   definition:'Add labels to data' },
    { word:'incentive',  definition:'A reason to act' },
    { word:'bottleneck', definition:'The slow point' },
  ],

  true_false: [
    { statement:'Dre is a barber near Dallas.',                                          correct:true,  reveal:'✅ TRUE! He cuts hair and records himself at the same time.' },
    { statement:'Dre wears a vest with three cameras.',                                  correct:false, reveal:'❌ FALSE! The vest has FIVE cameras.' },
    { statement:'Dre was worried about the cameras, but Ed was gung ho.',                correct:false, reveal:'❌ FALSE! Dre was gung ho. Ed was worried at first.' },
    { statement:'Virginia is a nail tech.',                                              correct:true,  reveal:'✅ TRUE! She recorded about 10 hours of footage.' },
    { statement:'The money paid for two weeks of groceries.',                            correct:true,  reveal:'✅ TRUE! It also helped with back-to-school shopping.' },
    { statement:'Instawork says it pays below minimum wage.',                            correct:false, reveal:'❌ FALSE! It says it pays well ABOVE minimum wage.' },
    { statement:'A critic says the pay is close to the real value of the data.',         correct:false, reveal:'❌ FALSE! He says it is not close to the real value.' },
    { statement:'In everyday English, "Supervision" means coaching.',   correct:false, reveal:'❌ FALSE! It means Aufsicht: watching and controlling work. A false friend!' },
  ],

},

    'weekly-drop-issue-025': {

  id:    'weekly-drop-issue-025',
  title: 'The Weekly Drop - Issue 025 - Cattle Crash',
  level: 'All Levels',
  track: 'weeklydrop',
  emoji: '🐄',
  badge: 'Auction Ace',

  vocab: [
    { word:'rancher',     definition:'A person who owns or runs a cattle farm (a ranch).', example:'The ___ sold forty calves at the auction.', distractors:['calf','head','grocery'] },
    { word:'calf',        definition:'A young cow.', example:'The ___ drinks milk from its mother.', distractors:['rancher','head','grocery'] },
    { word:'head',        definition:'The word for counting cattle. After a number it stays "head".', example:'He sold 69 ___ of cattle.', distractors:['calf','rancher','nosedive'] },
    { word:'import',      definition:'Bring goods into a country to sell them.', example:'The US decided to ___ beef from Brazil.', distractors:['garner','nosedive','midterms'] },
    { word:'ground beef', definition:'Beef cut into tiny pieces, used for burgers.', example:'We cook ___ ___ for dinner.', distractors:['grocery','calf','head'] },
    { word:'grocery',     definition:'Food and drink for your home. A grocery store is a food shop.', example:'We buy bread at the ___ store.', distractors:['ground beef','rancher','midterms'] },
    { word:'nosedive',    definition:'A sudden, steep fall, like a plane dropping nose-first.', example:'Prices took a ___ after the news.', distractors:['toss-up','betrayal','garner'] },
    { word:'steep',       definition:'Very big and sudden (a loss or a price change).', example:'The farmer suffered a ___ loss.', distractors:['toss-up','betrayal','nosedive'] },
    { word:'betrayal',    definition:'When someone you trusted lets you down.', example:'She felt a sense of ___.', distractors:['toss-up','nosedive','midterms'] },
    { word:'toss-up',     definition:'A situation where either side can win.', example:'The race is a ___, so nobody knows the winner.', distractors:['betrayal','nosedive','midterms'] },
    { word:'midterms',    definition:'US elections halfway through a president’s four-year term.', example:'The ___ are on Tuesday 3 November.', distractors:['toss-up','grocery','import'] },
    { word:'garner',      definition:'Gain or collect something, for example votes or praise.', example:'She hopes to ___ thousands of votes.', distractors:['import','nosedive','steep'] },
    { word:'at a loss for words', definition:'So surprised that you cannot find anything to say.', example:'I was ___ ___ ___ ___ ___ when I saw the bill.', distractors:['at a lack for words','in a loss for words','at a loss of words'] },
    { word:'adding insult to injury', definition:'Adding a second problem to a situation that is already bad.', example:'It rained and, ___ ___ ___ ___, the bus was late.', distractors:['adding injury to insult','adding insult for injury','adding salt to injury'] },
  ],

  grammar: {
    topic: 'Past habits: used to / didn’t use to',
    rule:  'Use USED TO + base verb for a past habit: "Ranchers used to sell calves every fall." The negative is DIDN’T USE TO (no -d): "Kansas didn’t use to be a toss-up." BE USED TO + -ing means "familiar with": "He is not used to losing money."',
    exercises: [
      { sentence:'Ranchers ___ to sell calves every fall.',          answer:'used',    wrong:['use','is used','using'],   explain:'used to + base verb = a past habit.' },
      { sentence:'Kansas didn’t ___ to be a toss-up.',               answer:'use',     wrong:['used','using','uses'],     explain:'After didn’t the verb stays in its base form: "didn’t use to".' },
      { sentence:'He is not used to ___ money at auctions.',         answer:'losing',  wrong:['lose','lost','loses'],     explain:'be used to + -ing form.' },
      { sentence:'It takes time to get ___ to new prices.',          answer:'used',    wrong:['use','using','uses'],      explain:'get USED to = sich gewöhnen an.' },
    ],
  },

  grammar2: {
    topic: 'Be used to vs get used to',
    rule:  'BE used to = you already know something well. GET used to = you slowly become familiar with it. Both are followed by a noun or the -ing form. German "gewöhnt sein" = be used to, "sich gewöhnen" = get used to.',
    exercises: [
      { sentence:'After ten years on the ranch, he ___ used to early mornings.', answer:'is',      wrong:['gets','does','has'],     explain:'Already familiar = BE used to.' },
      { sentence:'Prices fell, and ranchers must ___ used to it.',               answer:'get',     wrong:['be','are','have'],       explain:'Becoming familiar = GET used to.' },
      { sentence:'She is used to ___ before sunrise.',                           answer:'working', wrong:['work','worked','works'], explain:'be used to + -ing form.' },
      { sentence:'I can’t get used to ___ so much for burgers.',                 answer:'paying',  wrong:['pay','paid','pays'],     explain:'get used to + -ing form.' },
    ],
  },

  sentences: [
    { words:['Ranchers','used','to','sell','calves','every','fall'],   answer:'Ranchers used to sell calves every fall',   hint:'🐄 About the old habit...' },
    { words:['Kansas','didn’t','use','to','be','a','toss-up'],         answer:'Kansas didn’t use to be a toss-up',         hint:'🗳️ About the Senate race...' },
    { words:['Prices','took','a','nosedive','in','August'],            answer:'Prices took a nosedive in August',          hint:'📉 About the auction...' },
    { words:['Shoppers','saved','only','thirteen','cents','per','pound'], answer:'Shoppers saved only thirteen cents per pound', altAnswers:['Shoppers only saved thirteen cents per pound'], hint:'🛒 About the shops...' },
  ],

  word_builder: [
    { word:'rancher',  definition:'A person who runs a cattle farm' },
    { word:'nosedive', definition:'A sudden, steep fall' },
    { word:'betrayal', definition:'When someone you trusted lets you down' },
    { word:'midterms', definition:'Elections halfway through a presidency' },
    { word:'grocery',  definition:'Food for your home' },
    { word:'garner',   definition:'Gain or collect, like votes' },
  ],

  true_false: [
    { statement:'Cattle prices at the auction fell after the import plan.',   correct:true,  reveal:'✅ TRUE! Cattle sold for up to $600 a head below the old price.' },
    { statement:'One farmer lost $28,047 on 69 head of cattle.',              correct:true,  reveal:'✅ TRUE! That was one single sale.' },
    { statement:'Shoppers saved a lot of money on ground beef.',              correct:false, reveal:'❌ FALSE! The price fell by only about 13 cents per pound.' },
    { statement:'The Kansas Senate race is now a toss-up.',                   correct:true,  reveal:'✅ TRUE! For the first time in decades.' },
    { statement:'Trump promised $8 billion in support for farmers.',          correct:true,  reveal:'✅ TRUE! He said so at a rally in Kansas.' },
    { statement:'The midterms are the elections for the president.',          correct:false, reveal:'❌ FALSE! They happen halfway through a president’s term.' },
    { statement:'After a number we say "69 heads of cattle".',                correct:false, reveal:'❌ FALSE! It is "69 head": no -s after a number.' },
    { statement:'Ranchers bought calves for around $2,800 each in the spring.', correct:true, reveal:'✅ TRUE! They hoped to sell at around $3,300 in the fall.' },
  ],

},

    'weekly-drop-issue-026': {

  id:    'weekly-drop-issue-026',
  title: 'The Weekly Drop - Issue 026 - Where Did My Money Go?',
  level: 'All Levels',
  track: 'weeklydrop',
  emoji: '👛',
  badge: 'Wallet Wizard - Issue 026',

  vocab: [
    { word:'transaction',    definition:'One payment or one money move on your account.',        example:'Claude sorts each ___ into a category.',                distractors:['balance','income','bill'] },
    { word:'balance',        definition:'The amount of money in your account right now.',        example:'I check my ___ every Friday.',                          distractors:['expenses','interest','fee'] },
    { word:'read-only',      definition:'You can look, but you cannot change anything.',         example:'The access is ___: Claude cannot move your money.',     distractors:['overdraft','in the red','afford'] },
    { word:'duplicate charge', definition:'The same payment leaves your account twice.',         example:'I found a ___ ___ on my card.',                         distractors:['credit limit','subscription','overdraft'] },
    { word:'fee',            definition:'A small payment to a bank or company for a service.',   example:'The bank adds a ___ for each transfer.',                distractors:['bill','income','balance'] },
    { word:'APR',            definition:'The yearly cost of a loan, shown as a percentage.',     example:'The ___ on this credit card is 19%.',                   distractors:['fee','balance','income'] },
    { word:'interest',       definition:'Money you pay for a loan, or earn on savings.',         example:'The ___ on the loan adds up every month.',              distractors:['income','expenses','fee'] },
    { word:'credit limit',   definition:'The top amount a card lets you spend.',                 example:'My ___ ___ is 2,000 euros.',                            distractors:['underdraft','balance','APR'] },
    { word:'subscription',   definition:'A payment every month or year for a service.',          example:'I cancelled my music ___.',                             distractors:['transaction','bill','fee'] },
    { word:'overdraft',      definition:'The bank lets you spend below zero.',                   example:'She is using her ___ again this month.',                distractors:['credit limit','income','subscription'] },
    { word:'bill',           definition:'A note asking you to pay for something.',               example:'The phone ___ arrives on Monday.',                      distractors:['fee','transaction','balance'] },
    { word:'income',         definition:'The money you earn or receive.',                        example:'Her ___ is steady, so she can plan ahead.',             distractors:['expenses','interest','balance'] },
    { word:'expenses',       definition:'The money you spend on things.',                        example:'Rent is one of my biggest monthly ___.',                       distractors:['income','interest','fees'] },
    { word:'in the red',     definition:'Your account is below zero.',                           example:'After the holiday, my account was ___ ___ ___.',        distractors:['make ends meet','read-only','in tune with'] },
    { word:'make ends meet', definition:'Have just enough money to pay for your life.',          example:'Many families struggle to ___ ___ ___.',                distractors:['in the red','afford','break even'] },
    { word:'afford',         definition:'Have enough money to buy something.',                   example:'I cannot ___ a new phone right now.',                   distractors:['offer','earn','spend'] },
  ],

  grammar: {
    topic: 'Possessive pronouns (mine, yours, hers, ours, theirs)',
    rule:  'When no noun follows, use the pronoun: mine, yours, his, hers, ours, theirs. Never add an apostrophe: "yours", not "your\'s". Only "it\'s" (= it is) has one.',
    exercises: [
      { sentence:'This card is mine and that one is ___.',                  answer:'yours',  wrong:['your','you','yourself'],      explain:'No noun after it, so we use "yours". No apostrophe!' },
      { sentence:'My bank is in Berlin and ___ is in Vienna.',              answer:'theirs', wrong:['their','they','theirselves'], explain:'"Theirs" replaces "their bank".' },
      { sentence:'I pay my bills and my sister pays ___.',                  answer:'hers',   wrong:['her','she','herself'],        explain:'"Hers" = her bills. No noun, so no "her".' },
      { sentence:'Their flat is big, but ___ is tiny.',                     answer:'ours',   wrong:['our','we','ourselves'],       explain:'"Ours" = our flat. Never "our\'s".' },
    ],
  },

  grammar2: {
    topic: 'Money verbs: spend ON, uncountable information, the -s ending',
    rule:  'Say "spend money ON something". "Information" is uncountable: no plural, no "an". With he / she / it, the present simple verb takes -s: "the bill rises", "she checks".',
    exercises: [
      { sentence:'I spent too much money ___ coffee.',                      answer:'on',          wrong:['for','at','by'],                         explain:'spend money ON something.' },
      { sentence:'The bank gave me useful ___.',                            answer:'information', wrong:['informations','an information','informative'], explain:'"Information" is uncountable. No plural!' },
      { sentence:'The price of coffee ___ up every week.',                  answer:'goes',        wrong:['go','going','gone'],                     explain:'"The price" = it, so the verb takes -s.' },
      { sentence:'She ___ her balance every Friday.',                       answer:'checks',      wrong:['check','checking','have checked'],       explain:'she + present simple = verb + s.' },
    ],
  },

  sentences: [
    { words:['Claude','cannot','move','a','single','cent'],                          answer:'Claude cannot move a single cent',              hint:'🔒 About read-only access...' },
    { words:['Cancel','the','subscription','you','never','use'],                     answer:'Cancel the subscription you never use',         hint:'📺 About a money leak...' },
    { words:['Claude','spots','a','duplicate','charge','on','your','card'],          answer:'Claude spots a duplicate charge on your card',  hint:'🧾 About a red flag...' },
    { words:['Her','bills','are','high','but','mine','are','low'], answer:'Her bills are high but mine are low', altAnswers:['Her bills are low but mine are high'], hint:'👛 About two wallets...' },
  ],

  word_builder: [
    { word:'balance',   definition:'The money in your account now' },
    { word:'income',    definition:'Money you earn or receive' },
    { word:'expenses',  definition:'Money you spend' },
    { word:'interest',  definition:'The cost of a loan (Zinsen)' },
    { word:'afford',    definition:'Have enough money to buy it' },
    { word:'overdraft', definition:'Spending below zero' },
  ],

  true_false: [
    { statement:'Claude can move money between your accounts.',                              correct:false, reveal:'❌ FALSE! The access is read-only. Claude cannot move, manage or invest your money.' },
    { statement:'Claude sees the last four digits of your account number.',                  correct:true,  reveal:'✅ TRUE! Never the full number or your PIN.' },
    { statement:'Claude can look at up to two years of transactions.',                       correct:true,  reveal:'✅ TRUE! Two years of transactions, plus balances and credit limits.' },
    { statement:'"Interest" on a loan means the same as German "Interesse".',               correct:false, reveal:'❌ FALSE! In banking, interest = Zinsen. A false friend!' },
    { statement:'A duplicate charge means the same payment is taken twice.',                 correct:true,  reveal:'✅ TRUE! Doppelte Abbuchung. Claude can spot it.' },
    { statement:'Chats in the Personal Finance hub are used to train Claude.',               correct:false, reveal:'❌ FALSE! Chats in the hub do not train Claude models.' },
    { statement:'The beta is open to all users worldwide.',                                  correct:false, reveal:'❌ FALSE! It starts in the US for Pro, Max and Ultra users.' },
    { statement:'"Read-only" means you can look but you cannot change anything.',            correct:true,  reveal:'✅ TRUE! Nur lesend. Look, but do not touch.' },
  ],

},

    'weekly-drop-issue-027': {

  id:    'weekly-drop-issue-027',
  title: 'The Weekly Drop - Issue 027 - Be Ready',
  level: 'Weekly Drop',
  track: 'weeklydrop',
  emoji: '🔦',
  badge: 'Torch Bearer',

  vocab: [
    { word:'stockpile',             definition:'A big store of things you keep for an emergency.',          example:'The family keeps a small ___ of water and tins.',            distractors:['resilience','heatwave','torch'] },
    { word:'stock up on',           definition:'Buy a lot of something so you do not run out.',             example:'Before the storm, we ___ ___ ___ water.',                    distractors:['tick off','scramble','take the sting out of'] },
    { word:'power outage',          definition:'A time with no electricity.',                               example:'A long ___ ___ means no lights and no heating.',             distractors:['heatwave','stockpile','panic buying'] },
    { word:'torch',                 definition:'A small light you carry in your hand (UK word).',           example:'It is dark. Switch on the ___!',                             distractors:['stockpile','adversary','resilience'] },
    { word:'resilience',            definition:'The power to cope with trouble and bounce back.',           example:'Small daily steps build ___.',                               distractors:['stockpile','heatwave','torch'] },
    { word:'vulnerable',            definition:'Easy to hurt; needing extra protection.',                   example:'Older people can be very ___ in a power outage.',            distractors:['stockpile','torch','heatwave'] },
    { word:'panic buying',          definition:'Everybody rushes to buy too much, all at once.',            example:'Shops are empty because of ___ ___.',                        distractors:['first aid','stockpile','heatwave'] },
    { word:'heatwave',              definition:'Many very hot days in a row.',                              example:'A ___ brings many very hot days in a row.',                  distractors:['power outage','stockpile','resilience'] },
    { word:'adversary',             definition:'An enemy or opponent.',                                     example:'The security chiefs warn about a foreign ___.',              distractors:['torch','stockpile','heatwave'] },
    { word:'first aid',             definition:'Basic medical help before the doctor arrives.',             example:'She learns ___ ___ to help in an emergency.',                distractors:['panic buying','resilience','torch'] },
    { word:'scramble',              definition:'Rush around in a hurry to fix something.',                  example:'When the site breaks, the team must ___ to fix it.',         distractors:['tick off','fluff','stockpile'] },
    { word:'situational awareness', definition:'Seeing what is happening around you, and seeing problems early.', example:'Good ___ ___ means you see problems early.',           distractors:['first aid','panic buying','resilience'] },
    { word:'kept in the dark',      definition:'Nobody tells you what is going on.',                        example:'Nobody tells us anything. We are ___ ___ ___ ___.',          distractors:['taken to the sting','stocked up on','ticked off'] },
    { word:'take the sting out of', definition:'Make a problem hurt less.',                                 example:'A hot tea can ___ ___ ___ ___ ___ a cold night.',            distractors:['stock up on','tick off','scramble'] },
    { word:'fluff',                 definition:'Do something badly; make a mess of it.',                    example:'Do not ___ your message!',                                    distractors:['panic','tick off','stockpile'] },
    { word:'tick off',              definition:'Mark a job on a list as done (UK).',                        example:'Please ___ ___ each job on the list.',                       distractors:['stock up on','scramble','fluff'] },
  ],

  grammar: {
    topic: 'Modal verbs: should, don\u2019t have to, mustn\u2019t',
    rule:  'After a modal verb, use the base verb with no “to”: “You should keep a torch.” “Mustn’t” means it is forbidden. “Don’t have to” means it is not necessary (German “muss nicht”). There is no “will can”: use “will be able to”.',
    exercises: [
      { sentence:'You ___ keep a torch at home.',                         answer:'should',         wrong:['should to','shoulds','to should'],     explain:'should + base verb. No “to”.' },
      { sentence:'You ___ be an expert to stock up on water.',            answer:'don\u2019t have to', wrong:['mustn\u2019t','can\u2019t to','not must'], explain:'Not necessary = don’t have to. German “muss nicht”.' },
      { sentence:'Tomorrow we will ___ to tick off the list.',            answer:'be able',        wrong:['can','able','could'],                  explain:'No “will can”. Use “will be able to”.' },
      { sentence:'You ___ use a camping stove inside the flat. It is dangerous.', answer:'mustn\u2019t', wrong:['don\u2019t have to','needn\u2019t to','not can'], explain:'mustn’t = forbidden.' },
    ],
  },

  grammar2: {
    topic: 'First conditional: if + present simple, will + verb',
    rule:  'For real, possible future situations, use if + present simple, then will + base verb: “If the power goes out, we will need a torch.” Never use “will” directly after “if”.',
    exercises: [
      { sentence:'If the power goes out, we ___ a torch.',                answer:'will need',   wrong:['would need','need to','are needing'], explain:'if + present simple → will + verb.' },
      { sentence:'If the heatwave ___ this week, we will need more water.', answer:'continues',  wrong:['will continue','would continue','continued'], explain:'After “if”, use the present simple.' },
      { sentence:'If people start panic buying, shops ___ run out of water.', answer:'will',     wrong:['would','did','are'],                  explain:'“will” in the main clause.' },
      { sentence:'If the government fluffs its message, people ___ confused.', answer:'will be', wrong:['would be','are being','were'],        explain:'if + present simple → will + verb.' },
    ],
  },

  sentences: [
    { words:['Everybody','should','keep','a','torch','at','home'],                  answer:'Everybody should keep a torch at home',                 hint:'🔦 About the number one tip...' },
    { words:['If','the','power','goes','out','we','will','need','light'],           answer:'If the power goes out we will need light',             hint:'💡 About a power outage...' },
    { words:['Ray','says','the','government','keeps','people','in','the','dark'],   answer:'Ray says the government keeps people in the dark',      hint:'🙈 About the survivalist...' },
    { words:['Small','steps','build','resilience','every','day'],                   answer:'Small steps build resilience every day', altAnswers:['Small steps every day build resilience'],                hint:'💪 About being ready...' },
  ],

  word_builder: [
    { word:'torch',      definition:'A small light you carry (UK)' },
    { word:'stockpile',  definition:'A big store for an emergency' },
    { word:'heatwave',   definition:'Many very hot days in a row' },
    { word:'vulnerable', definition:'Needing extra protection' },
    { word:'adversary',  definition:'An enemy or opponent' },
    { word:'scramble',   definition:'Rush around in a hurry' },
  ],

  true_false: [
    { statement:'The Be Ready advice is to keep food and water for three days.',            correct:true,  reveal:'✅ TRUE! Three days = 72 hours.' },
    { statement:'Ray Mears says the government explains everything very clearly.',          correct:false, reveal:'❌ FALSE! He says people are kept in the dark.' },
    { statement:'Dr Easthope says research shows lots of panic buying.',                    correct:false, reveal:'❌ FALSE! She says the research does not show panic buying.' },
    { statement:'Ray also wants more people to learn first aid.',                           correct:true,  reveal:'✅ TRUE! It is something that is always in short supply.' },
    { statement:'In British English, a “torch” is a Taschenlampe.',                         correct:true, reveal:'✅ TRUE! In the UK, a torch is a Taschenlampe. It is also a Fackel.' },
    { statement:'Lucy says the 72 hours give the state time to help the vulnerable first.', correct:true,  reveal:'✅ TRUE! Then help, water and food will come.' },
    { statement:'To “scramble” can mean to rush around in a hurry.',                        correct:true,  reveal:'✅ TRUE! And scrambled eggs are Rührei!' },
    { statement:'The Be Ready campaign says to stockpile food for a whole year.',           correct:false, reveal:'❌ FALSE! Three days is the advice, not twelve months.' },
  ],

},

    'weekly-drop-issue-028': {

  id:    'weekly-drop-issue-028',
  title: 'The Weekly Drop - Issue 028 - The Billionaire Tax',
  level: 'All Levels',
  track: 'weeklydrop',
  emoji: '🗳️',
  badge: 'Ballot Boss - Issue 028',

  vocab: [
    { word:'billionaire',       definition:'A person with more than a billion dollars.',                  example:'The ___ gave money to the campaign.',                  distractors:['opponent','ballot','measure'] },
    { word:'ballot',            definition:'A secret vote, or the paper you vote on.',                    example:'She cast her ___ on Tuesday.',                         distractors:['measure','campaign','wealth'] },
    { word:'measure',           definition:'A proposed law or plan that people vote on.',                 example:'The ballot ___ failed.',                               distractors:['ballot','campaign','cuts'] },
    { word:'reject',            definition:'Say no to something.',                                        example:'Voters ___ the plan.',                                 distractors:['impose','put up','drive out'] },
    { word:'wealth',            definition:'All the money and things a person owns.',                     example:'A tax on ___ hits what you own.',                      distractors:['cuts','campaign','ballot'] },
    { word:'impose',            definition:'Make people pay or obey by law.',                             example:'The state wants to ___ a new tax.',                    distractors:['reject','put up','drive out'] },
    { word:'one-time',          definition:'Happening only once.',                                        example:'It was a ___ payment, not a yearly one.',              distractors:['yearly','federal','opponent'] },
    { word:'federal',           definition:'Of the national government of the USA, not of one state.',    example:'The ___ government is in Washington.',                 distractors:['one-time','opponent','billionaire'] },
    { word:'cuts',              definition:'Less money for something; reductions.',                       example:'Budget ___ in healthcare worry many people.',          distractors:['wealth','measure','ballot'] },
    { word:'no-brainer',        definition:'A very easy, obvious decision.',                              example:'Taking the free ticket was a ___.',                    distractors:['campaign','measure','one-time'] },
    { word:'drive out',         definition:'Make people leave a place.',                                  example:'High rents ___ ___ young families.',                   distractors:['put up','call the race','reject'] },
    { word:'at a disadvantage', definition:'In a worse position than others.',                            example:'Small shops are ___ ___ ___ against big chains.',      distractors:['in a hurry','at a loss','on a budget'] },
    { word:'campaign',          definition:'Organised activity to win a vote.',                           example:'Both sides ran an expensive ___.',                     distractors:['ballot','measure','opponent'] },
    { word:'opponent',          definition:'A person or group on the other side.',                        example:'Her ___ spent more money.',                            distractors:['billionaire','ballot','federal'] },
    { word:'put up',            definition:'Give money for something.',                                   example:'He ___ ___ $1 million.',                               distractors:['drive out','call the race','reject'] },
    { word:'call the race',     definition:'Announce who has won an election.',                           example:'The news will ___ ___ ___ tonight.',                   distractors:['put up','drive out','impose'] },
  ],

  grammar: {
    topic: 'Reported speech',
    rule:  'In reported speech the verb goes one step back: will becomes would, and the past becomes the past perfect. Use SAY THAT (no person) and TELL SOMEONE THAT: "They said they would try again in 2028."',
    exercises: [
      { sentence:'Supporters said they ___ try again in 2028.',                   answer:'would', wrong:['will','are','did'],          explain:'will goes back to would in reported speech.' },
      { sentence:'The governor ___ reporters that the tax was bad.',              answer:'told',  wrong:['said','spoke','talked'],     explain:'tell + a person; say has no person after it.' },
      { sentence:'Supporters said that the billionaires ___ bought a victory.',   answer:'had',   wrong:['have','has','would'],        explain:'The present perfect goes back to the past perfect (had bought).' },
      { sentence:'He ___ that the vote was unfair.',                              answer:'said',  wrong:['told','asked','spoke'],      explain:'say + that, with no person after it.' },
    ],
  },

  grammar2: {
    topic: 'Conditionals (2nd and 3rd) and inversion',
    rule:  'Second conditional: If + past simple, would + verb. Third conditional: If + past perfect, would have + past participle. Never use would after if. Formal: "Had the measure passed, ..." means "If the measure had passed, ...".',
    exercises: [
      { sentence:'If the tax ___, billionaires would leave.',                     answer:'passed',            wrong:['would pass','will pass','passes'],     explain:'Second conditional: if + past simple, never would.' },
      { sentence:'If Prop 40 had passed, millions ___ their care.',               answer:'would have kept',   wrong:['would keep','will keep','had kept'],   explain:'Third conditional: would have + past participle.' },
      { sentence:'___ the measure passed, billionaires would have paid.',         answer:'Had',               wrong:['Would','Were','Did'],                  explain:'Inversion: Had the measure passed = If the measure had passed.' },
      { sentence:'If I ___ a billionaire, I would give money to schools.',        answer:'were',              wrong:['am','would be','will be'],             explain:'Unreal present: if I were (not if I am).' },
    ],
  },

  sentences: [
    { words:['Opponents','raised','ten','times','as','much','money'],            answer:'Opponents raised ten times as much money',        hint:'💰 About the campaign...' },
    { words:['Supporters','said','they','would','try','again','in','2028'],       answer:'Supporters said they would try again in 2028',    hint:'📅 About the future...' },
    { words:['The','tax','would','have','paid','for','healthcare'],               answer:'The tax would have paid for healthcare',          hint:'🏥 About the plan...' },
    { words:['California','would','be','at','a','disadvantage'],                  answer:'California would be at a disadvantage',           hint:'⚖️ About the governor...' },
  ],

  word_builder: [
    { word:'ballot',     definition:'A secret vote, or the paper you vote on' },
    { word:'reject',     definition:'Say no to something' },
    { word:'impose',     definition:'Make people pay or obey by law' },
    { word:'wealth',     definition:'All the money and things a person owns' },
    { word:'measure',    definition:'A proposed law that people vote on' },
    { word:'campaign',   definition:'Organised activity to win a vote' },
  ],

  true_false: [
    { statement:'California voters approved Prop 40.',                                          correct:false, reveal:'❌ FALSE! They rejected it. No led with 52%.' },
    { statement:'The tax would have been a one-time 5% tax.',                                   correct:true,  reveal:'✅ TRUE! A one-time 5% tax on wealth over a billion dollars.' },
    { statement:'Most of the money would have gone to healthcare.',                             correct:true,  reveal:'✅ TRUE! It was meant to make up for federal cuts.' },
    { statement:'Governor Newsom supported the tax.',                                           correct:false, reveal:'❌ FALSE! He opposed it and said California would be at a disadvantage.' },
    { statement:'Opponents raised about the same amount as supporters.',                        correct:false, reveal:'❌ FALSE! Opponents raised 10 times as much.' },
    { statement:'An AP poll found that most voters under 30 supported the tax.',                correct:true,  reveal:'✅ TRUE! About 70% of people over 65 opposed it.' },
    { statement:'The English "billion" is the same as the German "Billion".',                   correct:false, reveal:'❌ FALSE! English billion = German Milliarde. A false friend!' },
    { statement:'Supporters said they could put a new tax on the ballot in 2028.',              correct:true,  reveal:'✅ TRUE! "This is only round one," they said.' },
  ],

},

    'gta6-launch-intermediate': {

  id:    'gta6-launch-intermediate',
  title: 'GTA 6: The Biggest Entertainment Launch Ever',
  level: 'Intermediate',
  track: 'intermediate',
  emoji: '🎮',
  badge: 'Launch Legend',

  vocab: [
    { word:'launch',      definition:'The moment a new product goes on sale for the first time.',         example:'The ___ broke every sales record.',                 distractors:['estimate','perk','delay'] },
    { word:'release',     definition:'To make a game, film or product available to the public.',          example:'The game’s ___ date is 19 November.',               distractors:['perk','surge','estimate'] },
    { word:'revenue',     definition:'All the money a company earns from sales, before costs.',           example:'The game brings in huge ___ for Rockstar.',         distractors:['predecessor','perk','delay'] },
    { word:'gross',       definition:'The total amount before costs. A “highest-grossing” film earns the most money.', example:'The film will ___ over $2bn in cinemas.', distractors:['hail','delay','approve'] },
    { word:'instalment',  definition:'One part of a series. (Also: one payment in a payment plan.)',      example:'This is the latest ___ of the series.',             distractors:['predecessor','perk','surge'] },
    { word:'franchise',   definition:'A big brand with many games, films or products.',                   example:'GTA is a huge ___ with many games.',                distractors:['perk','estimate','surge'] },
    { word:'predecessor', definition:'The person or thing that came before.',                             example:'GTA 5 is the ___ of GTA 6.',                        distractors:['instalment','franchise','perk'] },
    { word:'delay',       definition:'To make something happen later than planned.',                      example:'The studio may ___ the game again.',                distractors:['approve','hail','peak'] },
    { word:'surge',       definition:'A sudden, big increase.',                                           example:'There is a ___ in traffic at midnight.',            distractors:['perk','estimate','predecessor'] },
    { word:'peak',        definition:'To reach the highest point.',                                       example:'Traffic will ___ at midnight.',                     distractors:['delay','smash','hail'] },
    { word:'hail',        definition:'To praise something as great.',                                     example:'Critics ___ the game as a masterpiece.',            distractors:['delay','approve','gross'] },
    { word:'approve',     definition:'To officially say yes to something.',                               example:'China does not ___ the game for sale.',             distractors:['hail','peak','gross'] },
    { word:'estimate',    definition:'A careful guess about a number. Not an exact figure!',              example:'These sales figures are only an ___.',              distractors:['perk','surge','launch'] },
    { word:'pre-sell',    definition:'To sell something before it is released.',                          example:'Take-Two can ___ millions of copies.',              distractors:['approve','hail','peak'] },
    { word:'perk',        definition:'A small extra benefit or bonus.',                                   example:'Players buy extra ___ inside the game.',            distractors:['predecessor','surge','delay'] },
    { word:'smash',       definition:'To break something completely. “Smash a record” = beat it by a lot.', example:'GTA 6 may ___ every sales record.',              distractors:['hail','approve','estimate'] },
  ],

  grammar: {
    topic: 'so / such … that',
    rule:  'Use SO + adjective: "so big". Use SUCH + (a) + adjective + noun: "such a huge launch". Plural nouns have no "a": "such amazing graphics". Add THAT for the result: "so big that servers crashed".',
    exercises: [
      { sentence:'The launch was ___ big that servers crashed.',      answer:'so',   wrong:['such','such a','very'],   explain:'so + adjective (big).' },
      { sentence:'It was ___ a huge launch.',                         answer:'such', wrong:['so','very','too'],        explain:'such + a + adjective + noun.' },
      { sentence:'Fans are ___ excited that they take the day off.',  answer:'so',   wrong:['such','such an','too'],   explain:'so + adjective (excited).' },
      { sentence:'The game has ___ amazing graphics.',                answer:'such', wrong:['so','such an','too'],     explain:'such + adjective + plural noun. No “a”!' },
    ],
  },

  grammar2: {
    topic: 'Countable and uncountable nouns',
    rule:  'Countable (copies, games, players): many, fewer, a few. Uncountable (money, revenue, information, news): much, less, a little. Information, news and advice have no plural: "The news is great."',
    exercises: [
      { sentence:'How ___ money does the game make?',                 answer:'much',        wrong:['many','few','a few'],                 explain:'Money is uncountable: much.' },
      { sentence:'How ___ copies did they pre-sell?',                 answer:'many',        wrong:['much','less','a little'],             explain:'Copies are countable: many.' },
      { sentence:'That is great ___!',                                answer:'news',        wrong:['a news','newses','new'],              explain:'News is uncountable: no “a”, no plural.' },
      { sentence:'Analysts need more ___.',                           answer:'information', wrong:['informations','an information','informative'], explain:'Information is uncountable: no -s.' },
    ],
  },

  sentences: [
    { words:['The','launch','was','so','big','that','servers','crashed'],               answer:'The launch was so big that servers crashed',        hint:'💥 About the traffic...' },
    { words:['GTA','6','smashes','the','record','of','its','predecessor'],             answer:'GTA 6 smashes the record of its predecessor',       hint:'🏆 About the record...' },
    { words:['Critics','hail','the','game','as','a','masterpiece'],                     answer:'Critics hail the game as a masterpiece',            hint:'👏 About the reviews...' },
    { words:['Players','spend','real','money','on','cars','and','perks'],               answer:'Players spend real money on cars and perks',        hint:'🎁 About the extras...' },
  ],

  word_builder: [
    { word:'revenue',     definition:'Money a company earns from sales' },
    { word:'franchise',   definition:'A big brand with many games' },
    { word:'predecessor', definition:'The one that came before' },
    { word:'instalment',  definition:'One part of a series' },
    { word:'surge',       definition:'A sudden, big increase' },
    { word:'launch',      definition:'The first day a product is on sale' },
  ],

  true_false: [
    { statement:'GTA 6 makes about $3.8bn on its first day.',                                    correct:true,  reveal:'✅ TRUE! Take-Two calls it the biggest entertainment launch in history.' },
    { statement:'Spider-Man: Brand New Day makes more money than GTA 6 on day one.',             correct:false, reveal:'❌ FALSE! Spider-Man made $2.5bn in its whole run. GTA 6 made $3.8bn in one day.' },
    { statement:'Take-Two pre-sold 32.5 million copies.',                                        correct:true,  reveal:'✅ TRUE! Millions of copies were sold before the release.' },
    { statement:'GTA 6 is estimated to cost more than $1bn to make.',                            correct:true,  reveal:'✅ TRUE! That would make it the most expensive game in history.' },
    { statement:'Fans wait 13 years after GTA 5.',                                               correct:true,  reveal:'✅ TRUE! The wait grows longer with several delays.' },
    { statement:'The $3.8bn figure is exact.',                                                   correct:false, reveal:'❌ FALSE! It is an estimate, based on figures until the end of Thursday.' },
    { statement:'China approves GTA 6 for sale.',                                                correct:false, reveal:'❌ FALSE! It is not approved for sale in mainland China.' },
    { statement:'In the UK, PS5 downloads peak at 8.6 times normal levels.',                     correct:true,  reveal:'✅ TRUE! Cloudflare measured this around the launch.' },
  ],

},

     'language-learning-age-of-ai-advanced': {

  id:    'language-learning-age-of-ai-advanced',
  title: 'Language Learning in the Age of AI',
  level: 'Advanced',
  track: 'Advanced',
  emoji: '🗣️',
  badge: 'Human Touch',

  vocab: [
    { word:'converse',           definition:'To have a conversation; to talk with someone.',                               example:'She can ___ with customers in three languages.',            distractors:['imply','antidote','bond'] },
    { word:'outdated',           definition:'Too old to be useful or modern.',                                             example:'Paper maps are ___ now that everyone has a phone.',          distractors:['niche','sustainable','transactional'] },
    { word:'niche',              definition:'A small, special area of interest with few people in it.',                    example:'Horse riding is now a ___ hobby.',                           distractors:['outdated','workforce','transactional'] },
    { word:'in decline',         definition:'Getting smaller, weaker or less popular.',                                    example:'Newspaper sales have been ___ ___ for years.',               distractors:['in fashion','on holiday','at home'] },
    { word:'advent',             definition:'The arrival of something important or new.',                                  example:'Before the ___ of the internet, people wrote letters.',      distractors:['bond','niche','workforce'] },
    { word:'sustainable',        definition:'Able to continue for a long time, with enough money, people or resources.',   example:'A shop that loses money every month is not ___.',            distractors:['outdated','transactional','niche'] },
    { word:'workforce',          definition:'All the people who work for a company or in a country.',                      example:'The company has a young and skilled ___.',                   distractors:['employer','bond','antidote'] },
    { word:'employer',           definition:'A person or company that gives people jobs.',                                 example:'My ___ pays me on the 25th of the month.',                   distractors:['workforce','antidote','bond'] },
    { word:'transactional',      definition:'Only about a simple exchange, with no deeper feelings.',                      example:'AI is useful, but too ___ to build a friendship.',           distractors:['sustainable','outdated','niche'] },
    { word:'imply',              definition:'To suggest something without saying it directly.',                            example:'Her silence seemed to ___ that she was unhappy.',            distractors:['converse','antidote','bond'] },
    { word:'shortcoming',        definition:'A weak point or flaw.',                                                       example:'The app has one big ___: it only works online.',             distractors:['niche','advent','bond'] },
    { word:'bond',               definition:'A strong emotional connection between people.',                               example:'The two friends share a strong ___.',                        distractors:['employer','antidote','workforce'] },
    { word:'sense of belonging', definition:'The feeling that you are part of a group.',                                   example:'The club gave her a ___ ___ ___.',                           distractors:['sign of loyalty','piece of luck','kind of party'] },
    { word:'antidote',           definition:'Something that helps fight a problem.',                                       example:'A walk in nature is an ___ to stress.',                      distractors:['advent','employer','imply'] },
    { word:'get the job done',   definition:'To do the task well enough.',                                                 example:'It is not pretty, but it will ___ ___ ___ ___.',             distractors:['make the job done','do the job finish','get the done job'] },
    { word:'shut down',          definition:'To close a business or school for good.',                                     example:'Many language departments have ___ ___.',                    distractors:['been outdated','got workforce','made bond'] },
  ],

  grammar: {
    topic: 'Indirect questions',
    rule:  "In an indirect question the subject comes BEFORE the verb, with no do/does: \"I wonder why employers need a workforce.\" Not: \"why do employers need\". Direct: Why do employers need a workforce? Use whether or if for yes/no questions.",
    exercises: [
      { sentence:'I wonder why employers ___ a multilingual workforce.',  answer:'need',                      wrong:['do need','does need','needing'],                                         explain:'No do/does in an indirect question: "why employers need".' },
      { sentence:'Can you tell me ___?',                                  answer:'where the station is',      wrong:['where is the station','where does the station','where the station does'], explain:'Normal word order: where + subject + verb.' },
      { sentence:'Do you know how many languages Yuji ___?',              answer:'speaks',                    wrong:['does speak','speak','is speaking'],                                      explain:'No "does": "Yuji speaks".' },
      { sentence:'I wonder ___ AI can build a real bond.',                answer:'whether',                   wrong:['that','what','which'],                                                   explain:'Yes/no question inside a sentence: whether (or if).' },
    ],
  },

  grammar2: {
    topic: 'Verb patterns: -ing or to + verb',
    rule:  "Some verbs take -ing: enjoy, keep, avoid, and \"be worth\". Others take to + verb: decide, hope, want, and \"be afraid\". Learn the verb together with its pattern.",
    exercises: [
      { sentence:"Don't be afraid ___ mistakes.",                         answer:'to make',                   wrong:['making','make','for making'],                                            explain:'afraid + to + verb.' },
      { sentence:'Yuji keeps ___ new languages.',                         answer:'learning',                  wrong:['to learn','learn','for learn'],                                          explain:'keep + -ing.' },
      { sentence:'Some universities decided ___ their departments.',      answer:'to shut down',              wrong:['shutting down','shut down','for shutting down'],                         explain:'decide + to + verb.' },
      { sentence:'It is worth ___ a second language.',                    answer:'learning',                  wrong:['to learn','learn','for learning'],                                       explain:'worth + -ing.' },
    ],
  },

  sentences: [
    { words:['I','wonder','why','employers','need','a','multilingual','workforce'],        answer:'I wonder why employers need a multilingual workforce',  hint:'🏢 About jobs...' },
    { words:['Can','you','tell','me','why','so','many','departments','shut','down'],       answer:'Can you tell me why so many departments shut down',     hint:'🏫 About universities...' },
    { words:['Do','you','know','how','many','languages','Yuji','speaks'],                  answer:'Do you know how many languages Yuji speaks',            hint:'🌍 About Yuji...' },
    { words:['AI','is','useful','but','too','transactional'],                              answer:'AI is useful but too transactional',                    hint:'🤖 About AI...' },
  ],

  word_builder: [
    { word:'outdated',    definition:'Too old to be useful' },
    { word:'employer',    definition:'A person or company that gives jobs' },
    { word:'workforce',   definition:'All the people who work for a company' },
    { word:'antidote',    definition:'Something that fights a problem' },
    { word:'shortcoming', definition:'A weak point or flaw' },
    { word:'sustainable', definition:'Able to continue for a long time' },
  ],

  true_false: [
    { statement:'The best AI translation devices have a delay of only one second.',          correct:true,  reveal:'✅ TRUE! They are faster and cheaper than a human interpreter.' },
    { statement:'Professor Al-Hoorie compares language learning to cycling.',                correct:false, reveal:'❌ FALSE! He compares it to horse riding, which became a niche hobby.' },
    { statement:'In the US, over 650 language departments have shut down since 2013.',       correct:true,  reveal:'✅ TRUE! Language study was already in decline before AI.' },
    { statement:'Most people learn a foreign language just for fun.',                        correct:false, reveal:'❌ FALSE! Most learn it for a job.' },
    { statement:'Dr Ushioda says AI is good at building emotional bonds.',                   correct:false, reveal:'❌ FALSE! AI is transactional. It cannot build a real bond.' },
    { statement:'In Japanese, a lot of the meaning is left unspoken.',                       correct:true,  reveal:'✅ TRUE! That is why AI often misses the real message.' },
    { statement:'Yuji says beginners should avoid making mistakes.',                         correct:false, reveal:'❌ FALSE! His advice: make mistakes and have fun!' },
    { statement:'"Employer" means the same as "employee".',                                  correct:false, reveal:'❌ FALSE! Employer = Arbeitgeber. Employee = Arbeitnehmer.' },
  ],

},

    'weekly-drop-issue-029': {

  id:    'weekly-drop-issue-029',
  title: 'The Weekly Drop - Issue 029 - Everything for a Pound… Until Now',
  level: 'All Levels',
  track: 'weekly-drop',
  emoji: '💷',
  badge: 'Penny Pro - Issue 029',

  vocab: [
    { word:'administration',      definition:'When a failing company is taken over by outside experts who try to save it or sell it.', example:'The chain went into ___ in November.',                      distractors:['redundancy','turnaround','piecemeal'] },
    { word:'administrator',       definition:'An expert who takes control of a failing company to sell it or pay its debts.',        example:'The ___ will try to sell the whole company.',               distractors:['supplier','creditor','lender'] },
    { word:'bidder',              definition:'A person or company that offers money to buy something.',                              example:'Every ___ wants the best stores.',                          distractors:['supplier','creditor','lender'] },
    { word:'rescue deal',         definition:'A last-minute agreement that saves a company from failing.',                           example:'The government wants a ___ ___ to save jobs.',              distractors:['high street','break up','turnaround'] },
    { word:'lender',              definition:'A bank or company that gives money and expects it back later.',                        example:'The ___ wants its money back first.',                       distractors:['bidder','supplier','administrator'] },
    { word:'creditor',            definition:'A person or company that is owed money.',                                              example:'The biggest ___ is owed millions.',                         distractors:['bidder','administrator','high street'] },
    { word:'solvent',             definition:'Having enough money to pay all your debts.',                                           example:'A ___ firm can pay all its bills.',                         distractors:['piecemeal','redundancy','creditor'] },
    { word:'redundancy',          definition:'Losing your job because the company no longer needs your position.',                   example:'Staff may get a ___ payment if they lose their jobs.',      distractors:['turnaround','administration','supplier'] },
    { word:'turnaround',          definition:'A big change from bad results to good results.',                                       example:'After years of losses, the shop made a strong ___.',        distractors:['redundancy','squeeze','piecemeal'] },
    { word:'squeeze',             definition:'Put a business under pressure, for example with rising costs.',                        example:'Rising costs began to ___ the chain’s profits.',            distractors:['trade','break up','supplier'] },
    { word:'supplier',            definition:'A company that sells goods or materials to another business.',                         example:'The ___ is waiting to be paid for the goods.',              distractors:['bidder','lender','administrator'] },
    { word:'piecemeal',           definition:'A little at a time, in separate parts.',                                               example:'The stores may be sold ___, one by one.',                   distractors:['solvent','turnaround','redundancy'] },
    { word:'break up',            definition:'To divide a company into smaller parts, often to sell them.',                          example:'The owner may ___ ___ the chain and sell the parts.',       distractors:['squeeze','trade','turn around'] },
    { word:'high street',         definition:'The main shopping street of a British town.',                                          example:'Many shops on the ___ ___ are closing.',                    distractors:['rescue deal','piecemeal','turnaround'] },
    { word:'trade',               definition:'To do business, to sell goods or services (often under a name).',                      example:'Poundland will ___ under the Dealz name in Ireland.',       distractors:['squeeze','break up','supply'] },
    { word:'hang in the balance', definition:'To be in a risky position; the result is not decided yet.',                            example:'Thousands of jobs could ___ ___ ___ ___ for weeks.',        distractors:['break up','rescue deal','high street'] },
  ],

  grammar: {
    topic: 'Present perfect and contrast connectors',
    rule:  'Use the present perfect (has/have + past participle) for news that matters now: "Poundland HAS GONE into administration." Use ALTHOUGH + a full clause and DESPITE + a noun. Never use "although" and "but" together. There IS + singular, there ARE + plural.',
    exercises: [
      { sentence:'Poundland ___ into administration.',                 answer:'has gone',  wrong:['has went','have gone','is going'],  explain:'Present perfect = has + past participle: "has gone".' },
      { sentence:'___ the chain made a profit, it went bust.',         answer:'Although',  wrong:['Despite','However','Because'],      explain:'ALTHOUGH + a full clause (the chain made a profit).' },
      { sentence:'___ the profit, the chain went bust.',               answer:'Despite',   wrong:['Although','But','Because'],         explain:'DESPITE + a noun (the profit).' },
      { sentence:'There ___ 600 stores on the high street.',           answer:'are',       wrong:['is','has','be'],                    explain:'There ARE + a plural noun.' },
    ],
  },

  grammar2: {
    topic: 'Future with will; subject-verb agreement',
    rule:  'Use WILL + base verb for predictions and decisions: "The administrators will look for bidders." Never add -ing or -s after will. A plural subject needs a plural verb: "Suppliers ARE waiting."',
    exercises: [
      { sentence:'The administrators ___ for a buyer.',                answer:'will look', wrong:['will looking','will looks','are look'],       explain:'will + base verb, no -ing and no -s.' },
      { sentence:'Staff ___ briefings tomorrow.',                      answer:'will have', wrong:['will having','will has','have had'],          explain:'will + base verb: "will have".' },
      { sentence:'Thousands of suppliers ___ waiting for money.',      answer:'are',       wrong:['is','be','has'],                              explain:'"Thousands of suppliers" is plural, so "are".' },
      { sentence:'The stores ___ open until a buyer is found.',        answer:'will stay', wrong:['will staying','stays','stayed'],              explain:'will + base verb: "will stay".' },
    ],
  },

  sentences: [
    { words:['Poundland','has','gone','into','administration'],                          answer:'Poundland has gone into administration',              hint:'💷 About the news...' },
    { words:['The','owner','is','also','the','main','lender'],                            answer:'The owner is also the main lender',                    hint:'🏦 About Gordon Brothers...' },
    { words:['Administrators','will','look','for','bidders'],                              answer:'Administrators will look for bidders',                 hint:'🔎 About what comes next...' },
    { words:['The','future','of','Poundland','hangs','in','the','balance'],               answer:'The future of Poundland hangs in the balance',         hint:'⚖️ About the outcome...' },
  ],

  word_builder: [
    { word:'creditor',  definition:'Someone who is owed money' },
    { word:'solvent',   definition:'Able to pay all your debts' },
    { word:'supplier',  definition:'A company that sells goods to a shop' },
    { word:'bidder',    definition:'Someone who offers money to buy' },
    { word:'lender',    definition:'Someone who gives money to be paid back' },
    { word:'piecemeal', definition:'A little at a time' },
  ],

  true_false: [
    { statement:'Poundland has about 600 stores.',                                        correct:true,  reveal:'✅ TRUE! About 600 stores and 11,000 workers.' },
    { statement:'Shoppers stopped going to Poundland.',                                   correct:false, reveal:'❌ FALSE! Sales were up. It was a funding and ownership problem.' },
    { statement:'Gordon Brothers bought Poundland for £1 in 2025.',                       correct:true,  reveal:'✅ TRUE! It paid just £1 for the chain.' },
    { statement:'Gordon Brothers is only the owner, not a lender.',                       correct:false, reveal:'❌ FALSE! It is the owner AND a lender, so it gets paid back first.' },
    { statement:'In Ireland, Poundland trades as Dealz.',                                 correct:true,  reveal:'✅ TRUE! Same company, different brand name.' },
    { statement:'"Redundancy" means the same as the German "Redundanz".',                 correct:false, reveal:'❌ FALSE! Redundancy = losing your job. A false friend!' },
    { statement:'"Turnover" and "turnaround" mean the same thing.',                       correct:false, reveal:'❌ FALSE! Turnover = Umsatz. Turnaround = a big change for the better.' },
    { statement:'All Poundland stores closed on the night of the announcement.',          correct:false, reveal:'❌ FALSE! Stores and distribution centres stay open as normal for now.' },
  ],

},
   'weekly-drop-issue-030': {
 
  id:    'weekly-drop-issue-030',
  title: 'The Weekly Drop - Issue 030 - The Advent Calendar',
  level: 'All Levels',
  track: 'weekly-drop',
  emoji: '🎄',
  badge: 'Advent Champion',
 
  vocab: [
    { word:'wealthy', definition:'Having a lot of money.', example:'Her uncle is very ___.', distractors:['deductible','stuffed','at Christmas'] },
    { word:'at Christmas', definition:'During the Christmas period.', example:'We eat too much ___ ___.', distractors:['used to','on behalf of','out of office'] },
    { word:'mulled wine', definition:'Warm red wine with spices, drunk in winter.', example:'We drank ___ ___ at the market.', distractors:['sleet','helping','skyline'] },
    { word:'put up', definition:'To fix something in place, such as a tree or lights.', example:'We ___ ___ the tree on Sunday.', distractors:['wrap up','carry forward','sleet'] },
    { word:'Father Christmas', definition:'The British name for Santa Claus.', example:'The children wrote to ___ ___.', distractors:['skyline','stocking filler','resolution'] },
    { word:'snowed under', definition:'Having far too much work to do.', example:'We are ___ ___ at year-end.', distractors:['an arm and a leg','icing on the cake','out of office'] },
    { word:'icing on the cake', definition:'A nice extra on top of something already good.', example:'The free dessert was the ___ ___ ___ ___.', distractors:['snowed under','an arm and a leg','carry forward'] },
    { word:'bank holiday', definition:'A public holiday in the UK, when banks and most offices are closed.', example:'Monday is a ___ ___.', distractors:['mulled wine','Father Christmas','sleet'] },
    { word:'deductible', definition:'Can be subtracted from your taxable profit.', example:'Small business gifts can be ___.', distractors:['wealthy','stuffed','Father Christmas'] },
    { word:'stuffed', definition:'Very full after eating a lot.', example:'I’m ___ after all that turkey!', distractors:['deductible','wealthy','bank holiday'] },
    { word:'sleet', definition:'Rain and snow falling together.', example:'It started to ___ on the way home.', distractors:['helping','skyline','stocking filler'] },
    { word:'helping', definition:'One portion of food on your plate.', example:'Can I have a second ___?', distractors:['skyline','stocking filler','resolution'] },
    { word:'make small talk', definition:'To chat about easy, light topics.', example:'We always ___ ___ ___ at the party.', distractors:['at Christmas','used to','on behalf of'] },
    { word:'skyline', definition:'The shape of a city’s buildings against the sky.', example:'Dresden’s ___ is beautiful at night.', distractors:['resolution','mulled wine','Father Christmas'] },
    { word:'used to', definition:'Something you did regularly in the past but not now.', example:'I ___ ___ believe in Santa.', distractors:['on behalf of','out of office','at Christmas'] },
    { word:'on behalf of', definition:'Representing someone else; speaking for them.', example:'I am writing ___ ___ ___ the whole team.', distractors:['out of office','at Christmas','make small talk'] },
    { word:'an arm and a leg', definition:'A very high price.', example:'That coat cost ___ ___ ___ ___ ___.', distractors:['snowed under','icing on the cake','deductible'] },
    { word:'stocking filler', definition:'A small, cheap present that fits in a Christmas stocking.', example:'A chocolate orange is a classic ___ ___.', distractors:['sleet','helping','skyline'] },
    { word:'out of office', definition:'An automatic email reply when you are away.', example:'I set up my ___ ___ ___ before Christmas.', distractors:['used to','on behalf of','at Christmas'] },
    { word:'regift', definition:'To give an unwanted present to someone else.', example:'Never ___ a present to the same person!', distractors:['helping','make small talk','skyline'] },
    { word:'pro rata', definition:'In proportion: a fair part of the full amount.', example:'Your bonus is paid ___ ___.', distractors:['used to','on behalf of','an arm and a leg'] },
    { word:'carry forward', definition:'To move an amount to the next period.', example:'You can ___ ___ the loss.', distractors:['wrap up','put up','wealthy'] },
    { word:'resolution', definition:'A firm promise to yourself; also a formal decision of a group.', example:'My New Year’s ___ is to learn more English.', distractors:['Father Christmas','bank holiday','sleet'] },
    { word:'wrap up', definition:'To finish something; also to cover a present in paper.', example:'Let’s ___ ___ the meeting.', distractors:['carry forward','put up','bank holiday'] },
  ],
 
  grammar: {
    topic: 'Prepositions of time; much / many / some',
    rule:  'Use ON with a specific day (on Christmas Day, on Boxing Day) and AT for the whole festive time (at Christmas). Money and turkey are uncountable: much money, some turkey. Use many with things you can count: many presents. After "one of the", use a plural noun: one of the oldest markets.',
    exercises: [
      { sentence:'The shops are closed ___ Christmas Day.', answer:'on', wrong:['at','in','by'], explain:'ON + a specific day: on Christmas Day.' },
      { sentence:'We eat too much ___ Christmas.', answer:'at', wrong:['on','by','in'], explain:'AT Christmas = the whole festive time. But ON Christmas Day.' },
      { sentence:'I spent so ___ money on presents.', answer:'much', wrong:['many','few','several'], explain:'Money is uncountable, so we say much money.' },
      { sentence:'The Striezelmarkt is one of the oldest Christmas ___ in Germany.', answer:'markets', wrong:['market','marketplace','marketing'], explain:'one of the + plural noun: one of the oldest markets.' },
    ],
  },
 
  grammar2: {
    topic: 'used to vs be used to; unless and provided that',
    rule:  'USED TO + verb = a past habit: We used to go to church. BE USED TO + -ing = familiar with something: I am used to eating late. UNLESS = if not. PROVIDED THAT = only if.',
    exercises: [
      { sentence:'When I was a child, we ___ go to church on Christmas Eve.', answer:'used to', wrong:['use to','were used to','are used to'], explain:'used to + verb = a past habit.' },
      { sentence:'I am used to ___ late on Christmas Eve.', answer:'eating', wrong:['eat','ate','eaten'], explain:'be used to + -ing form.' },
      { sentence:'You can not deduct the gift ___ it costs less than £50.', answer:'unless', wrong:['if','until','whereas'], explain:'unless = if not. You can only deduct it if it costs less than £50.' },
      { sentence:'Gifts are tax-deductible ___ they stay under the limit.', answer:'provided that', wrong:['even though','in case','whereas'], explain:'provided that = only if.' },
    ],
  },
 
  sentences: [
    { words:['We','put','up','the','tree','on','Sunday'],               answer:'We put up the tree on Sunday',         hint:'🌲 About decorating...' },
    { words:['Money','makes','the','world','go','round'],              answer:'Money makes the world go round',       hint:'💰 A famous saying...' },
    { words:['Boxing','Day','is','a','bank','holiday'],                answer:'Boxing Day is a bank holiday',         hint:'📦 About 26 December...' },
    { words:['I','am','stuffed','after','all','that','turkey'],        answer:'I am stuffed after all that turkey',   hint:'🦃 After dinner...' },
  ],
 
  word_builder: [
    { word:'wealthy',    definition:'Having a lot of money' },
    { word:'sleet',      definition:'Rain and snow together' },
    { word:'skyline',    definition:'The shape of a city against the sky' },
    { word:'regift',     definition:'To give an unwanted present away' },
    { word:'deductible', definition:'Can be taken off your taxable profit' },
    { word:'stuffed',    definition:'Very full after eating' },
  ],
 
  true_false: [
    { statement:'Dresden’s Striezelmarkt dates back to 1434.',                         correct:true,  reveal:'✅ TRUE! It is one of the oldest Christmas markets in Germany.' },
    { statement:'In Britain, Father Christmas is another name for Santa Claus.',       correct:true,  reveal:'✅ TRUE! Father Christmas is the traditional British name.' },
    { statement:'In the UK, Boxing Day is a bank holiday.',                            correct:true,  reveal:'✅ TRUE! 26 December is a bank holiday, famous for sales and football.' },
    { statement:'“Glühwein” in English is “burnt wine”.',                              correct:false, reveal:'❌ FALSE! It is mulled wine. “Burnt” would mean verbrannt!' },
    { statement:'In English you say “on Christmas” for the whole festive time.',       correct:false, reveal:'❌ FALSE! We say AT Christmas. But ON Christmas Day.' },
    { statement:'The Frauenkirche in Dresden was destroyed in 1945 and reopened in 2005.', correct:true, reveal:'✅ TRUE! Its dome is the heart of Dresden’s skyline.' },
    { statement:'The UK personal tax year ends on 31 December.',                        correct:false, reveal:'❌ FALSE! It ends on 5 April.' },
    { statement:'The advent calendar is a German idea.',                                correct:true,  reveal:'✅ TRUE! Now Brits love them too, even with cheese behind the doors!' },
  ],
 
},

    'weekly-drop-issue-031': {

  id:    'weekly-drop-issue-031',
  title: 'The Weekly Drop - Issue 031 - Keep Your Head',
  level: 'All Levels',
  track: 'weekly-drop',
  emoji: '🎩',
  badge: 'Cool Head - Issue 031',

  vocab: [
    { word:'keep your head',   definition:'Stay calm when everybody else panics.',                                   example:'In a crisis, you should try to ___ ___ ___.',               distractors:['make allowances','hold on','stoop'] },
    { word:'make allowances',  definition:'Accept that someone has a reason for acting badly, and be patient with them.', example:'Be kind and ___ ___ for tired colleagues.',              distractors:['keep your head','hold on','stoop'] },
    { word:'impostor',         definition:'Someone or something that pretends to be real.',                          example:'He said he was a doctor, but he was an ___.',                distractors:['knave','foe','sinew'] },
    { word:'knave',            definition:'A dishonest man, a trickster (old word).',                                example:'In the old story, the ___ tricked the farmers.',             distractors:['foe','impostor','sinew'] },
    { word:'twisted',          definition:'Changed so that it means something different.',                           example:'The newspaper ___ my words and made me look foolish.',       distractors:['stooped','unforgiving','Cockney'] },
    { word:'stoop',            definition:'Bend your body down. Also: lower yourself to do something bad.',          example:'He would never ___ to cheating, even to win.',               distractors:['twisted','foe','sinew'] },
    { word:'sinew',            definition:'A strong cord in the body that joins muscle to bone. Also: physical strength.', example:'She strained every ___ to finish the race.',           distractors:['foe','knave','impostor'] },
    { word:'hold on',          definition:'Keep going and do not give up.',                                          example:'When you feel tired, ___ ___ a little longer.',              distractors:['stoop','keep your head','make allowances'] },
    { word:'the common touch', definition:'The skill of staying friendly and normal with ordinary people, even if you are rich or famous.', example:'The star is rich but still has ___ ___ ___.', distractors:['the unforgiving','a foe','a sinew'] },
    { word:'foe',              definition:'An enemy.',                                                               example:'In the film, the hero meets his old ___ on the bridge.',     distractors:['mercy','Cockney','sinew'] },
    { word:'unforgiving',      definition:'Hard. Showing no mercy and giving no second chances.',                    example:'The boss was hard and ___: nobody got a second chance.',     distractors:['twisted','Cockney','foe'] },
    { word:'Cockney',          definition:'A traditional working-class Londoner, or the way they speak.',            example:'Michael Caine spoke with a strong ___ accent.',              distractors:['unforgiving','twisted','impostor'] },
  ],

  grammar: {
    topic: 'Modal verbs: can, could, should, must',
    rule:  'After can, could, should and must we use the bare verb: "You should keep calm." Never add "to" and never add -s. SHOULD = advice. MUST = a strong rule. MUSTN\u2019T = forbidden (not the same as "don\u2019t have to").',
    exercises: [
      { sentence:'You ___ keep your head in a crisis.',               answer:'should',  wrong:['should to','ought','must to'],        explain:'Advice: should + bare verb. No "to"!' },
      { sentence:'Caine ___ speak to crowds without fear.',           answer:'could',   wrong:['could to','coulds','can to'],         explain:'could + bare verb. Modals never take -s or "to".' },
      { sentence:'Sorry, you ___ park here. It is forbidden.',        answer:'mustn\u2019t', wrong:['don\u2019t must','needn\u2019t','mustn\u2019t to'], explain:'mustn\u2019t = forbidden. needn\u2019t = not necessary.' },
      { sentence:'She ___ finish the report today, or the boss will be angry.', answer:'must', wrong:['must to','musts','is must'], explain:'must = a strong rule. No "to".' },
    ],
  },

  grammar2: {
    topic: 'both … and, neither … nor, either … or',
    rule:  'BOTH … AND adds two things. NEITHER … NOR says no to two things (German: weder … noch). EITHER … OR gives a choice. After neither … nor the verb agrees with the closer noun: "Neither Dad nor his brothers WERE angry."',
    exercises: [
      { sentence:'She is ___ calm and kind.',                         answer:'both',    wrong:['either','neither','each'],            explain:'both … and (sowohl … als auch).' },
      { sentence:'Neither his foes ___ his friends could stop him.',  answer:'nor',     wrong:['or','and','but'],                     explain:'neither … nor (weder … noch).' },
      { sentence:'He is ___ rich nor famous.',                        answer:'neither', wrong:['either','both','not only'],            explain:'neither … nor.' },
      { sentence:'You can ___ stay calm or panic. Your choice!',      answer:'either',  wrong:['both','neither','nor'],               explain:'either … or = a choice between two.' },
    ],
  },

  sentences: [
    { words:['Keep','your','head','when','others','panic'],                      answer:'Keep your head when others panic',                  hint:'🎩 About staying calm...' },
    { words:['Neither','foes','nor','friends','can','hurt','you'],               answer:'Neither foes nor friends can hurt you',             hint:'📜 A line from the poem...' },
    { words:['Hold','on','when','your','body','is','finished'],                  answer:'Hold on when your body is finished',                hint:'💪 About willpower...' },
    { words:['Caine','says','forty','instead','of','sixty'],                     answer:'Caine says forty instead of sixty',                 hint:'🎬 About the small surprise...' },
  ],

  word_builder: [
    { word:'impostor', definition:'Someone who pretends to be real' },
    { word:'twisted',  definition:'Changed to mean something else' },
    { word:'stoop',    definition:'Bend down' },
    { word:'sinew',    definition:'Strong cord joining muscle to bone' },
    { word:'knave',    definition:'An old word for a dishonest man' },
    { word:'cockney',  definition:'A traditional working-class Londoner' },
  ],

  true_false: [
    { statement:'Sir Michael Caine died in December 2026 at the age of 93.',                         correct:true,  reveal:'✅ TRUE! He died peacefully at home on 1 December 2026.' },
    { statement:'Kipling\u2019s poem "If" is advice from a father to his son.',                      correct:true,  reveal:'✅ TRUE! "…you\u2019ll be a Man, my son!"' },
    { statement:'Caine played Scrooge in The Muppet Christmas Carol.',                               correct:true,  reveal:'✅ TRUE! Completely seriously, next to Kermit and Miss Piggy.' },
    { statement:'Kipling says success and failure are both impostors.',                              correct:true,  reveal:'✅ TRUE! "Treat those two impostors just the same."' },
    { statement:'Caine says "forty seconds" where Kipling wrote "sixty".',                           correct:true,  reveal:'✅ TRUE! A slip or a gift? Nobody knows.' },
    { statement:'Caine grew up rich in the north of England.',                                       correct:false, reveal:'❌ FALSE! He grew up poor in south London.' },
    { statement:'Caine says wars are often started by men too old to fight them.',                   correct:true,  reveal:'✅ TRUE! He was a soldier in Korea at 19.' },
    { statement:'A "knave" is an honest, brave man.',                                                correct:false, reveal:'❌ FALSE! A knave is a dishonest man, a trickster.' },
  ],

},

    'weekly-drop-issue-032': {

  id:    'weekly-drop-issue-032',
  title: 'The Weekly Drop - Issue 032 - On Set with Santa Arnold',
  level: 'All Levels',
  track: 'weekly-drop',
  emoji: '🎅',
  badge: 'Jolly Elf - Issue 032',

  vocab: [
    { word:'festive',          definition:'Happy and ready for a celebration, like at Christmas.',              example:'The whole town looks very ___ with lights and trees.',          distractors:['naughty','ultimate','sleigh'] },
    { word:'jolly',            definition:'Cheerful and happy, always laughing.',                               example:'Santa is a ___ old man who always laughs.',                     distractors:['naughty','ultimate','elf'] },
    { word:'naughty',          definition:'Behaving badly in a cheeky way. Mostly for children.',               example:'Kids on the ___ list may get no gifts.',                        distractors:['jolly','festive','ultimate'] },
    { word:'stocking',         definition:'A long sock you hang up at Christmas to fill with small gifts.',     example:'I hang a ___ by the fireplace for small gifts.',                distractors:['bauble','tinsel','chimney'] },
    { word:'bauble',           definition:'A shiny ball you hang on a Christmas tree.',                         example:'A red ___ fell off the Christmas tree.',                        distractors:['tinsel','stocking','carol'] },
    { word:'tinsel',           definition:'Thin, shiny strings used to decorate a Christmas tree.',             example:'There is shiny ___ on every branch of the tree.',               distractors:['bauble','carol','sleigh'] },
    { word:'sleigh',           definition:'A vehicle pulled over snow, like Santa’s.',                          example:'Santa’s ___ is pulled by reindeer.',                            distractors:['chimney','stocking','elf'] },
    { word:'reindeer',         definition:'A big deer from cold places. Reindeer pull Santa’s sleigh.',         example:'Rudolph is the most famous ___ in the world.',                  distractors:['elf','sleigh','bauble'] },
    { word:'chimney',          definition:'A tall pipe on a roof that lets smoke out.',                         example:'Santa comes down the ___ to get into the house.',               distractors:['sleigh','stocking','reindeer'] },
    { word:'carol',            definition:'A traditional Christmas song.',                                      example:'We sing a ___ together around the tree.',                       distractors:['bauble','stocking','tinsel'] },
    { word:'mulled wine',      definition:'Hot red wine with spices and sugar.',                                example:'At the market I bought a cup of hot ___ ___.',                  distractors:['carol','tinsel','bauble'] },
    { word:'Christmas Eve',    definition:'24 December: the day before Christmas Day.',                         example:'In Germany we open our presents on ___ ___.',                   distractors:['mulled wine','Christmas spirit','jolly'] },
    { word:'elf',              definition:'A small magic helper who makes Santa’s toys.',                       example:'The ___ wrapped a hundred gifts for Santa.',                    distractors:['reindeer','sleigh','carol'] },
    { word:'fire',             definition:'To tell someone to leave their job.',                                example:'The grumpy boss wants to ___ the lazy elf.',                    distractors:['carol','elf','sleigh'] },
    { word:'Christmas spirit', definition:'The happy, kind feeling at Christmas time.',                         example:'Music and lights put me in the ___ ___.',                       distractors:['mulled wine','Christmas Eve','festive'] },
    { word:'ultimate',         definition:'The best or most perfect of its kind.',                              example:'Santa is the ___ character. Everybody knows him.',              distractors:['jolly','festive','naughty'] },
  ],

  grammar: {
    topic: 'Relative clauses: who, which, whose',
    rule:  'Use WHO for people, WHICH (or THAT) for things and WHOSE for belonging: "the man whose beard is white". Careful: WHO\'S means "who is".',
    exercises: [
      { sentence:'Santa is the man ___ brings gifts to kids.',            answer:'who',   wrong:['which','whose','what'],   explain:'A person who does something = WHO.' },
      { sentence:'The sleigh ___ Santa drives is full of gifts.',         answer:'which', wrong:['who','whose','what'],     explain:'Things = WHICH (or THAT). WHO is only for people.' },
      { sentence:'Santa, ___ sleigh is full of gifts, lands on the roof.', answer:'whose', wrong:['who’s','which','who'],  explain:'WHOSE = dessen/deren. WHO\'S = who is.' },
      { sentence:'The elf ___ was fired looked very sad.',                answer:'who',   wrong:['which','whose','what'],   explain:'An elf is a character like a person, so we use WHO.' },
    ],
  },

  grammar2: {
    topic: 'Gerund or infinitive: -ing vs to + verb',
    rule:  'After enjoy, finish and look forward to, use the -ing form. After want, decide and hope, use to + verb. In "look forward to", the word "to" is a preposition, so we say: "look forward to seeing".',
    exercises: [
      { sentence:'I enjoy ___ carols on Christmas Eve.',      answer:'singing', wrong:['to sing','sing','sang'],      explain:'enjoy + -ing.' },
      { sentence:'Arnold decided ___ Santa this year.',       answer:'to play', wrong:['playing','play','played'],    explain:'decide + to + verb.' },
      { sentence:'We look forward to ___ you in 2027!',       answer:'seeing',  wrong:['to see','see','saw'],        explain:'look forward to + -ing. "to" is a preposition here.' },
      { sentence:'The kids hope ___ a lot of presents.',      answer:'to get',  wrong:['getting','get','got'],       explain:'hope + to + verb.' },
    ],
  },

  sentences: [
    { words:['Santa','comes','down','the','chimney','on','Christmas','Eve'],  answer:'Santa comes down the chimney on Christmas Eve',  hint:'🎅 About the big night...' },
    { words:['The','man','whose','beard','is','white','is','Santa'],          answer:'The man whose beard is white is Santa',          hint:'🧔 About his beard...' },
    { words:['We','look','forward','to','seeing','you','in','2027'],          answer:'We look forward to seeing you in 2027',          hint:'🎆 About the new year...' },
    { words:['The','boss','wants','to','fire','the','lazy','elf'],            answer:'The boss wants to fire the lazy elf',            hint:'🧝 About a sleepy helper...' },
  ],

  word_builder: [
    { word:'bauble',   definition:'A shiny ball for the Christmas tree' },
    { word:'tinsel',   definition:'Thin, shiny strings for the tree' },
    { word:'chimney',  definition:'Santa goes down this to enter the house' },
    { word:'reindeer', definition:'The animal that pulls Santa’s sleigh' },
    { word:'naughty',  definition:'Behaving badly in a cheeky way' },
    { word:'stocking', definition:'A long sock hung up for small gifts' },
  ],

  true_false: [
    { statement:'Arnold plays Santa in a Christmas commercial for Prime.',                         correct:true,  reveal:'✅ TRUE! The video shows how Prime made its festive commercial.' },
    { statement:'Santa is the ultimate character because nobody in the world does not know him.',  correct:true,  reveal:'✅ TRUE! Everybody knows Santa.' },
    { statement:'In the video, Santa jokes to the elves: “You’re hired!”',                         correct:false, reveal:'❌ FALSE! He jokes: “Every elf, you’re FIRED!”' },
    { statement:'On Christmas Eve Santa comes down the chimney.',                                  correct:true,  reveal:'✅ TRUE! He puts the gifts in the stockings.' },
    { statement:'Kids on the naughty list always get the biggest presents.',                       correct:false, reveal:'❌ FALSE! Naughty kids may get no gifts at all.' },
    { statement:'The English word “elf” means the number 11.',                                     correct:false, reveal:'❌ FALSE! “elf” = Wichtel. The number 11 is “eleven”.' },
    { statement:'“To fire” someone can mean to tell them to leave their job.',                     correct:true,  reveal:'✅ TRUE! Fire = entlassen.' },
    { statement:'Arnold says a tree lighting in New York gets him into the Christmas spirit.',     correct:true,  reveal:'✅ TRUE! It really gets him into the Christmas spirit.' },
  ],

},
   };

window.LESSON_DATA_REGISTRY = LESSON_DATA_REGISTRY;

if (typeof module !== 'undefined') module.exports = LESSON_DATA_REGISTRY;
/* EFCD-AUTO-START */
/* EFCD-AUTO-END */
