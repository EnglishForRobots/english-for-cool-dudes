/* ═══════════════════════════════════════════════════════════════
   lesson-completion-rewards.js  v3.0
   EFCD — drop this into every lesson page

   What's new in v3.0:
   - Auto-activates class SRS when a class completes a lesson
   - Populates efcd_srs_class_items with first review scheduled
     for the next day — no teacher action required
   - Requires srs-engine.js + lesson-data-registry.js on lesson pages
═══════════════════════════════════════════════════════════════ */

'use strict';

(function () {

  const SUPABASE_URL = 'https://knwgmrgwbpchqyqxbxea.supabase.co';
  const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtud2dtcmd3YnBjaHF5cXhieGVhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI1MDkyODgsImV4cCI6MjA3ODA4NTI4OH0.qnp2ScwSE77_idmPhpLE98sr46WvLpKtg6refFfC7s8';

  /* ═══════════════════════════════════════════════════════════════
     LESSON VOCAB REGISTRY
  ═══════════════════════════════════════════════════════════════ */
  const LESSON_VOCAB_REGISTRY = {

    'royal-corgis-beginner': {
      title:   "The Queen's Corgis",
      level:   'Beginner',
      grammar: 'Past Simple — regular and irregular verbs',
      vocab: [
        { word:'breed',     definition:'A particular type of dog or other animal' },
        { word:'loyal',     definition:'Always supporting and caring about someone' },
        { word:'companion', definition:'A friend or animal that spends a lot of time with you' },
        { word:'palace',    definition:'A very large grand house where a king or queen lives' },
        { word:'inherit',   definition:'To receive something from someone after they die' },
        { word:'pampered',  definition:'Given too much care and comfort — treated like royalty' },
        { word:'royal',     definition:'Connected to a king or queen and their family' },
        { word:'retired',   definition:'Stopped working — usually because of old age' },
      ],
    },

    'london-underground-beginner': {
      title:   'The London Underground',
      level:   'Beginner',
      grammar: 'Superlatives (the oldest), prepositions of time (in/on/at)',
      vocab: [
        { word:'platform',     definition:'The area at a station where you wait for the train' },
        { word:'journey',      definition:'A trip from one place to another by transport' },
        { word:'carriage',     definition:'One section of a train' },
        { word:'delay',        definition:'When something is late' },
        { word:'crowded',      definition:'Full of people — the opposite of empty' },
        { word:'underground',  definition:'Below the ground — tunnels beneath the city' },
        { word:'Oyster card',  definition:'The blue card used to pay for the Tube and buses' },
        { word:'Mind the gap', definition:'Be careful of the space between the train and the platform' },
      ],
    },

    'sandwich-beginner': {
      title: 'The Earl of Sandwich', level: 'Beginner',
      grammar: 'Past simple — regular and irregular verbs',
      vocab: [
        { word:'invention', definition:'Something new that someone creates for the first time' },
        { word:'nobleman',  definition:'A person from a high social class in history' },
        { word:'gambling',  definition:'Playing games for money' },
        { word:'slice',     definition:'A flat piece cut from something larger' },
        { word:'filling',   definition:'The food that goes inside a sandwich' },
        { word:'popular',   definition:'Liked by many people' },
      ],
    },

    'coffee-beginner': {
      title: 'The Legend of Coffee', level: 'Beginner',
      grammar: 'Past simple — regular and irregular verbs',
      vocab: [
        { word:'legend',    definition:'An old story that may or may not be true' },
        { word:'goat',      definition:'A farm animal with horns' },
        { word:'energetic', definition:'Full of energy, very active' },
        { word:'monastery', definition:'A building where monks live and work' },
        { word:'berries',   definition:'Small round fruits that grow on bushes' },
        { word:'trade',     definition:'Buying and selling goods between countries' },
      ],
    },

    'chineserobotsbeginner': {
      title: 'Robots on Chinese TV', level: 'Beginner',
      grammar: 'Passive voice (was made, were shown, is used)',
      vocab: [
        { word:'robot',       definition:'A machine that can move and do tasks automatically' },
        { word:'performance', definition:'An event where people show a skill to an audience' },
        { word:'artificial',  definition:'Made by humans, not natural' },
        { word:'demonstrate', definition:'To show how something works' },
        { word:'advanced',    definition:'At a high level — more developed than others' },
        { word:'technology',  definition:'Scientific knowledge used to make useful things' },
      ],
    },

    'pancakedaybeginner': {
      title: 'Pancake Day', level: 'Beginner',
      grammar: "Can and can't for ability",
      vocab: [
        { word:'Shrove Tuesday', definition:'The day before Lent begins — Pancake Day in Britain' },
        { word:'batter',         definition:'The liquid mixture used to make pancakes' },
        { word:'toss',           definition:'To throw something up in the air and catch it' },
        { word:'tradition',      definition:'A custom passed down through generations' },
        { word:'topping',        definition:'Something you put on top of food' },
        { word:'lemon',          definition:'A yellow citrus fruit with sour juice' },
      ],
    },

    'fuggereibeginner': {
      title: 'The Fuggerei', level: 'Beginner',
      grammar: 'Must and have to, passive voice',
      vocab: [
        { word:'social housing', definition:'Cheap or free homes provided for people who need them' },
        { word:'rent',           definition:'Money paid regularly to live in a building' },
        { word:'condition',      definition:'A rule you must follow to get something' },
        { word:'merchant',       definition:'A person who buys and sells goods for profit' },
        { word:'charity',        definition:'Giving help or money to people who need it' },
        { word:'prayer',         definition:'Words spoken to God — a religious practice' },
      ],
    },

    'carnivalbeginner': {
      title: 'Carnival and Satire', level: 'Beginner',
      grammar: 'Can/must/passive — permission and obligation',
      vocab: [
        { word:'satire',     definition:'Using humour to criticise powerful people' },
        { word:'float',      definition:'A decorated vehicle in a parade' },
        { word:'politician', definition:'A person who works in government' },
        { word:'costume',    definition:'Special clothes worn for a celebration or performance' },
        { word:'parade',     definition:'A public celebration where people march through the streets' },
        { word:'criticise',  definition:'To say what is wrong or bad about something' },
      ],
    },

    'flyingtaxisbeginner': {
      title: 'Flying Cars', level: 'Beginner',
      grammar: 'Future forms — will and going to',
      vocab: [
        { word:'air taxi',  definition:'A small aircraft that carries passengers like a taxi' },
        { word:'prototype', definition:'The first version of something new being tested' },
        { word:'emission',  definition:'Gas or pollution released into the air' },
        { word:'urban',     definition:'Related to cities and towns' },
        { word:'passenger', definition:'A person travelling in a vehicle' },
        { word:'regulate',  definition:'To control something with rules and laws' },
      ],
    },

    'whyeaster': {
      title: 'Why Easter?', level: 'Beginner',
      grammar: 'Present simple for facts and habits',
      vocab: [
        { word:'resurrection',  definition:'Coming back to life after death — in Christian belief' },
        { word:'symbol',        definition:'An object that represents something else' },
        { word:'celebrate',     definition:'To do something special for a happy occasion' },
        { word:'chocolate egg', definition:'An egg-shaped chocolate treat given at Easter' },
        { word:'spring',        definition:'The season after winter when plants start to grow' },
        { word:'religious',     definition:'Connected to belief in God or a religion' },
      ],
    },

    'fiveamazinglives': {
      title: 'Five Amazing Lives', level: 'Beginner',
      grammar: 'Present perfect vs past simple',
      vocab: [
        { word:'lifestyle',   definition:'The way a person lives their life' },
        { word:'adventurous', definition:'Willing to try new and exciting things' },
        { word:'inspire',     definition:'To make someone want to do something great' },
        { word:'challenge',   definition:'Something difficult that requires effort' },
        { word:'achieve',     definition:'To succeed in doing something difficult' },
        { word:'volunteer',   definition:'To do work without being paid, to help others' },
      ],
    },

    'pandas': {
      title: 'Pandas', level: 'Beginner',
      grammar: 'Comparatives and superlatives',
      vocab: [
        { word:'endangered',   definition:'At risk of dying out completely — very few left' },
        { word:'habitat',      definition:'The natural environment where an animal lives' },
        { word:'bamboo',       definition:'A tall plant that giant pandas eat' },
        { word:'conservation', definition:'Protecting animals and nature from harm' },
        { word:'breed',        definition:'To produce babies — especially in a protected programme' },
        { word:'extinct',      definition:'No longer existing — all of a species have died' },
      ],
    },

    'artemis': {
      title: 'Artemis 2: Mission Complete', level: 'Beginner',
      grammar: 'Past simple and past continuous',
      vocab: [
        { word:'spacecraft', definition:'A vehicle designed to travel in space' },
        { word:'orbit',      definition:'To travel in a curved path around a planet or moon' },
        { word:'astronaut',  definition:'A person trained to travel in space' },
        { word:'mission',    definition:'An important task or journey with a specific goal' },
        { word:'launch',     definition:'To send a rocket or spacecraft into space' },
        { word:'gravity',    definition:'The force that pulls objects towards the Earth' },
      ],
    },

    'ikea-effect-intermediate': {
      title:   'Why Do We Love Building IKEA Furniture?',
      level:   'Intermediate',
      grammar: 'Reported speech (backshift), 2nd and 3rd conditionals',
      vocab: [
        { word:'conventional',       definition:'Following the usual or expected way of doing things' },
        { word:'designated',         definition:'Officially assigned or set aside for a particular purpose' },
        { word:'preassembled',       definition:'Already put together before the customer receives it' },
        { word:'phenomena',          definition:'Remarkable or observable events or facts' },
        { word:'mass market appeal', definition:'The quality of being attractive to a very wide range of people' },
        { word:'flat-packed',        definition:'Compressed into a thin flat box for shipping' },
        { word:'democratic design',  definition:'The philosophy that well-designed products should be affordable for everyone' },
        { word:'coined',             definition:'Invented or created a new word or phrase for the first time' },
        { word:'runaway success',    definition:'An overwhelming or unstoppable success' },
        { word:'obsession',          definition:'An extreme all-consuming focus on something' },
      ],
    },

    'wigtown-intermediate': {
      title: 'Running a Bookshop', level: 'Intermediate',
      grammar: 'Present perfect continuous, passive voice',
      vocab: [
        { word:'curate',      definition:'To carefully select and organise a collection' },
        { word:'proceeds',    definition:'Money made from a sale or event' },
        { word:'browsing',    definition:'Looking through things casually without a specific goal' },
        { word:'independent', definition:'Not part of a large chain — owned by one person' },
        { word:'stock',       definition:'The goods a shop has available to sell' },
        { word:'loyal',       definition:'Faithful and consistently supportive' },
      ],
    },

    'cadbury-business': {
      title: 'The Cadbury Story', level: 'Business',
      grammar: 'Reported speech, passive voice in business context',
      vocab: [
        { word:'acquisition', definition:'When one company buys another company' },
        { word:'brand',       definition:'The name, design and reputation of a product or company' },
        { word:'revenue',     definition:'The total money a company earns from its sales' },
        { word:'workforce',   definition:'All the people employed by a company' },
        { word:'merger',      definition:'When two companies join to become one' },
        { word:'shareholder', definition:'A person who owns part of a company' },
      ],
    },

    'saudi-machine-deal-tax': {
      title:   'The Saudi Machine Deal',
      level:   'Tax English',
      grammar: 'Passive Voice — past, present and future passive in cross-border deal English',
      vocab: [
        { word:'customs duty',            definition:'A tax charged by a country on goods imported from abroad' },
        { word:'permanent establishment', definition:'A fixed presence in a country that triggers local corporate tax liability' },
        { word:'withholding tax',         definition:'Tax deducted at source by the payer on payments to a non-resident' },
        { word:'contract splitting',      definition:'Separating a deal into a goods contract and a services contract to manage tax exposure' },
        { word:'VAT',                     definition:'Value Added Tax — a consumption tax charged at each stage of the supply chain' },
        { word:'commissioning',           definition:'The process of testing and verifying that an installed machine works correctly' },
        { word:'title',                   definition:'Legal ownership of goods — when title passes determines when tax obligations arise' },
        { word:'Incoterms',               definition:'International rules defining when risk and responsibility transfer from seller to buyer' },
        { word:'PE threshold',            definition:'The time period after which foreign activity becomes a permanent establishment' },
        { word:'zero-rated',              definition:'VAT category where the rate is 0% — seller can still reclaim input VAT' },
      ],
    },

    'crown-estate-intermediate': {
      title:   'The Crown Estate — Who Really Owns Britain?',
      level:   'Intermediate',
      grammar: 'Passive Voice — present and past passive in financial English',
      vocab: [
        { word:'estate',    definition:'A large area of land or property owned by one person or organisation' },
        { word:'sovereign', definition:'A king or queen — the supreme ruler of a country' },
        { word:'treasury',  definition:"The government department that manages a country's money and taxes" },
        { word:'revenue',   definition:'Income earned by a government or company from taxes, sales or rents' },
        { word:'grant',     definition:'A sum of money given for a specific purpose, usually by a government' },
        { word:'exempt',    definition:'Not required to pay a tax or follow a rule that applies to others' },
        { word:'portfolio', definition:'A collection of investments, properties or financial assets' },
        { word:'surplus',   definition:'An amount left over after all costs and obligations have been met' },
      ],
    },

    'restructuring-tax': {
      title: 'The Restructuring', level: 'Tax',
      grammar: 'Conditional sentences in professional context',
      vocab: [
        { word:'restructuring',   definition:'Reorganising a company to make it more efficient' },
        { word:'withholding tax', definition:'Tax deducted at source before payment reaches you' },
        { word:'liability',       definition:'A legal responsibility to pay money owed' },
        { word:'deductible',      definition:'An expense that can be subtracted from taxable income' },
        { word:'subsidiary',      definition:'A company owned or controlled by a larger company' },
        { word:'compliance',      definition:'Following the rules and laws that apply to you' },
      ],
    },

     'peptides-intermediate': {
  title:   'Why Is Everyone Injecting Peptides?',
  level:   'Intermediate',
  grammar: 'Reported speech (backshift), modal verbs of speculation (might / could / may)',
  vocab: [
    { word:'synthetic',         definition:'Made artificially in a lab, not occurring naturally' },
    { word:'unapproved',        definition:'Not officially authorised or permitted by a regulator' },
    { word:'anecdotal',         definition:'Based on personal stories, not scientific evidence' },
    { word:'gray market',       definition:'A trade in goods that is legal but not officially regulated' },
    { word:'dosing',            definition:'The amount of a drug taken and how often it is taken' },
    { word:'cobbling together', definition:'Putting something together in an improvised, unofficial way' },
    { word:'sterility',         definition:'The condition of being completely free from bacteria and germs' },
    { word:'advisory panel',    definition:'A group of experts brought together to give official recommendations' },
  ],
},

     'phantom-parent-tax': {
  title:   'The Phantom Parent',
  level:   'Tax English',
  grammar: 'Passive voice in legal/tax writing; third conditional for hypothetical case analysis',
  vocab: [
    { word:'withholding tax',  definition:'Tax deducted by the payer at source before a payment reaches the recipient' },
    { word:'refund',           definition:'Money returned after tax has been overpaid or incorrectly withheld' },
    { word:'substance',        definition:'Evidence that a company has genuine economic activity — real staff, real decisions, real premises' },
    { word:'abusive',          definition:'Describes an arrangement set up primarily to obtain a tax benefit not intended by the law' },
    { word:'directive',        definition:'An EU law that member states must incorporate into national legislation' },
    { word:'beneficial owner', definition:'The entity that genuinely receives and controls a payment — not merely a formal intermediary' },
    { word:'shell company',    definition:'A company with no genuine business activity — exists on paper only' },
    { word:'deviation',        definition:'A departure from the normal rule — applying conditions beyond what a directive requires' },
    { word:'reimburse',        definition:'To pay back money that was spent or withheld' },
    { word:'retention',        definition:'The act of keeping back money — withholding tax is a form of retention' },
    { word:'revoked',          definition:'Officially cancelled or taken back — a refund approval can be revoked' },
    { word:'plaintiff',        definition:'The party that brings a legal case — claiming something wrong was done to them' },
  ],
},

     'weekly-drop-issue-006': {
  title:   'The Weekly Drop — Issue 006 — Harry Kane: From Nowhere to Bayern',
  level:   'All Levels',
  grammar: 'Past simple (regular and irregular verbs); reported speech with backshift',
  vocab: [
    { word: 'loan spell',    definition: 'A temporary period when a footballer plays for a different club to gain experience' },
    { word: 'perseverance',  definition: 'Continuing to try despite difficulties, setbacks, or failure — not giving up' },
    { word: 'transfer',      definition: 'The permanent move of a footballer from one club to another, usually for a fee' },
    { word: 'top scorer',    definition: 'The player who scores the most goals in a competition or season' },
    { word: 'penalty spot',  definition: 'The marked point 11 metres from the goal from which a penalty kick is taken' },
    { word: 'hat-trick',     definition: 'Three goals scored by the same player in a single match' },
    { word: 'armband',       definition: 'The band worn on the upper arm to show who is captain of the team' },
    { word: 'resilience',    definition: 'The ability to recover and keep going after setbacks, injuries, or failure' },
  ],
},

     'shepherds-pie-intermediate': {
    title:   "How to Make an Authentic Shepherd's Pie",
    level:   'Intermediate',
    grammar: 'Passive voice in recipe English (is/are + past participle); second conditional for warnings and hypotheticals (If + past simple → would + infinitive)',
    vocab: [
      { word:'mince',        definition:'Meat that has been finely chopped or ground into small pieces' },
      { word:'sear',         definition:'To cook the surface of meat at high heat to brown it and develop flavour' },
      { word:'caramelise',   definition:'To heat food until the natural sugars turn brown and develop a richer flavour' },
      { word:'mash',         definition:'To crush cooked food, especially potatoes, into a soft, smooth mixture' },
      { word:'double cream', definition:'Very thick, rich cream with a high fat content, used in cooking and baking' },
      { word:'authentic',    definition:'Genuine and true to the original — not a copy or a simplified version' },
      { word:'rigmarole',    definition:'A long and unnecessarily complicated process or procedure' },
      { word:'consensus',    definition:'A general agreement among a group of people' },
    ],
  },

     'merger-machine-tax': {
      title:   'The Merger Machine',
      level:   'Tax English',
      grammar: 'Passive voice in deal and tax documentation; third conditional for hypothetical deal analysis',
      vocab: [
        { word:'due diligence',      definition:'The investigation a buyer does before a deal — checking finances, tax, legal issues, and any hidden risks' },
        { word:'indemnity',          definition:'A promise by the seller to pay the buyer if a specific problem arises after the deal closes' },
        { word:'tax covenant',       definition:'A contractual promise about tax — often that the seller will cover any tax liabilities from before the sale' },
        { word:'goodwill',           definition:'The amount paid for a business above the value of its identifiable assets' },
        { word:'deferred tax',       definition:'Tax that is owed but not yet paid — it appears on the balance sheet as a liability' },
        { word:'earn-out',           definition:'A payment to the seller that depends on future performance of the target business' },
        { word:'step-up',            definition:'An increase in the tax value of an asset when it changes ownership — reduces future taxable gains' },
        { word:'hive-down',          definition:'Moving assets from a parent company into a subsidiary before a sale' },
        { word:'completion accounts',definition:'The final accounts prepared on the day a deal closes — show the exact financial position at completion' },
        { word:'warranty',           definition:'A statement made by the seller that something is true — if wrong, the buyer can claim compensation' },
        { word:'carve-out',          definition:'A part of a business that is excluded or separated from a transaction' },
        { word:'uplift',             definition:'An increase in value — tax uplift means the taxable base of an asset is increased, reducing future tax' },
      ],
    },

     'weekly-drop-issue-007': {
  title:   "The Weekly Drop — Issue 007 — The €10M Gift: One Man vs Munich's Housing Crisis",
  level:   'All Levels',
  grammar: 'Passive voice in news English (was donated, are planned); collocations in housing and economics journalism (reach, drive, stand as, make an impact)',
  vocab: [
    { word:'housing crisis',        definition:'A situation where there are not enough affordable homes for people who need them' },
    { word:'donation',              definition:'Something given freely without expecting payment in return' },
    { word:'affordable housing',    definition:'Homes with rents or prices low enough for people on modest incomes' },
    { word:'non-profit',            definition:'An organisation that does not aim to make money for owners or shareholders' },
    { word:'social responsibility', definition:'The duty to act in a way that benefits society, not just yourself' },
    { word:'soaring',               definition:'Rising very fast and steeply — used for prices, demand or costs' },
    { word:'multi-generational',    definition:'Involving people of different ages living or working together' },
    { word:'plot',                  definition:'A piece of land, especially one intended for building on' },
    { word:'priced out',            definition:'When prices rise so high that someone can no longer afford to live somewhere' },
  ],
},

     'worldcup2026-intermediate': {
  title:   'World Cup 2026: Bigger, Bolder, Better?',
  level:   'Intermediate',
  grammar: 'Passive voice (past, present and future passive); future perfect (will have + past participle)',
  vocab: [
    { word:'expand',         definition:'To make something larger or wider in size, scope, or number' },
    { word:'format',         definition:'The way something is organised or arranged — its structure' },
    { word:'knockout phase', definition:'The stage of a tournament where one loss means elimination' },
    { word:'compact',        definition:'Small and efficient — taking up less space than expected' },
    { word:'host city',      definition:'A city officially chosen to hold a major event' },
    { word:'governing body', definition:'The official organisation responsible for controlling a sport or activity' },
    { word:'realistically',  definition:'In a practical way that is actually possible, not just theoretical' },
    { word:'decider',        definition:'The final match or event that determines who wins overall' },
  ],
},

     'worldcup2026-beginner': {
  title:   'World Cup 2026: The Biggest Ever!',
  level:   'Beginner',
  grammar: 'There is / There are; prepositions with dates and places (on / in / at)',
  vocab: [
    { word:'team',      definition:'A group of players who play together' },
    { word:'match',     definition:'A game between two teams' },
    { word:'stadium',   definition:'A large sports ground with seats for people to watch' },
    { word:'final',     definition:'The last and most important match in a competition' },
    { word:'favourite', definition:'The team or person that people think will win' },
    { word:'score',     definition:'The number of goals each team has in a match' },
    { word:'host',      definition:'A country or city that organises a big event' },
    { word:'trophy',    definition:'A prize — usually a cup or medal — for the winner' },
  ],
},

     'worldcup2026-kids': {
  title:   'World Cup 2026: The Biggest Ever!',
  level:   'Kids',
  grammar: 'There is / There are; prepositions with dates and places (on / in / at)',
  vocab: [
    { word:'team',      definition:'A group of players who play together' },
    { word:'match',     definition:'A game between two teams' },
    { word:'stadium',   definition:'A big sports building with seats for fans' },
    { word:'final',     definition:'The last and most important match' },
    { word:'favourite', definition:'The team or person people think will win' },
    { word:'host',      definition:'A country that organises a big event' },
    { word:'trophy',    definition:'A golden prize for the winner' },
    { word:'goal',      definition:'When the ball goes in the net — 1 point!' },
  ],
},


'weekly-drop-issue-008': {
  title:   "The Weekly Drop — Issue 008 — The £1.7bn Bid: Frasers vs Hugo Boss",
  level:   'All Levels',
  grammar: 'True/False statements (beginner → upper-int); Fix the Mistake (word choice in business reporting); Fill the Gap (collocations & idioms in M&A news)',
  vocab: [
    { word:'takeover',             definition:'When one company buys enough shares to gain control of another company.' },
    { word:'shareholder',          definition:'A person or company that owns shares in a business.' },
    { word:'premium',              definition:'An amount paid above the normal or current market price.' },
    { word:'bid',                  definition:'A formal offer to buy shares or a company at a specific price.' },
    { word:'regulators',           definition:'Government bodies that supervise and approve business activity, including mergers.' },
    { word:'supervisory board',    definition:'In German company law, the board that monitors management (Aufsichtsrat).' },
    { word:'conflict of interest', definition:'When personal or professional interests could unfairly influence a decision.' },
    { word:'brand equity',         definition:'The commercial value of a brand based on perception, recognition and trust.' },
  ],
},

     'china-ai-classrooms-advanced': {
  title:   'AI in the Classroom: Smart Schools or Surveillance?',
  level:   'Advanced',
  grammar: 'Reported speech (backshift); modal verbs of speculation (might/could/may)',
  vocab: [
    { word:'surveillance',   definition:'The close watching of someone\u2019s behaviour, often without them having much say in it' },
    { word:'susceptible to', definition:'Easily affected or influenced by something, often in a negative way' },
    { word:'alarmed',        definition:'Made to feel worried or frightened that something might be wrong' },
    { word:'consent',        definition:'Permission for something to happen, given freely and willingly' },
    { word:'algorithm',      definition:'A set of rules a computer follows to process data or solve a problem' },
    { word:'artifact',       definition:'An unwanted error or distortion in a signal or measurement, not a true reading' },
    { word:'anatomize',      definition:'To examine something in extremely fine, separated-out detail, piece by piece' },
    { word:'glimpse',        definition:'A brief or partial view of something, suggesting more than it fully reveals' },
  ],
},

     'e-invoice-era-tax': {
      title:   'The E-Invoice Era',
      level:   'Tax English',
      grammar: 'Modal verbs of obligation (must / have to / don\'t have to); First conditional for compliance predictions',
      vocab: [
        { word:'e-invoice',            definition:'A structured, machine-readable electronic invoice — not a PDF or scan' },
        { word:'XRechnung',            definition:'The German pure-XML e-invoice standard used in B2B and B2G transactions' },
        { word:'ZUGFeRD',              definition:'A hybrid e-invoice format — a readable PDF with embedded XML data' },
        { word:'structured format',    definition:'A file format computers can read and process automatically, like XML' },
        { word:'EN 16931',             definition:'The European standard defining the rules for valid electronic invoices' },
        { word:'receiving obligation', definition:'The legal requirement to be able to receive e-invoices from January 2025' },
        { word:'sending obligation',   definition:'The legal requirement to send e-invoices, phasing in from 2027/2028' },
        { word:'transition period',    definition:'The window where old and new invoicing rules run in parallel' },
        { word:'Wachstumschancengesetz', definition:'The 2024 German law that introduced the B2B e-invoicing mandate' },
        { word:'VAT compliance',       definition:'Making sure invoices meet all required VAT rules and formats' },
      ],
    },

     'weekly-drop-issue-009': {
  title:   "The Weekly Drop — Issue 009 — The Mega-Merger: SpaceX, Tesla and Elon Musk's Empire",
  level:   'All Levels',
  grammar: 'True/False; Fix the Mistake (word choice in business reporting); Word Match (M&A/business terms); Beat the Clock mixed-level quiz',
  vocab: [
    { word:'merger',             definition:'When two companies combine to form one single company.' },
    { word:'speculation',        definition:'Discussion or guessing about something that has not been confirmed.' },
    { word:'conglomerate',       definition:'A large company made up of several different businesses.' },
    { word:'synergies',          definition:'The extra benefits created when two things work together.' },
    { word:'stake',              definition:'A share or percentage of ownership in a company.' },
    { word:'valuation',          definition:'The estimated total worth of a company.' },
    { word:'cash flow positive', definition:'When a company brings in more cash than it spends.' },
    { word:'diluted',            definition:"When a shareholder's ownership percentage decreases." },
  ],
},

     'gut-genug-beginner': {
  title:   'Du bist gut genug — You Are Good Enough!',
  level:   'Beginner',
  grammar: 'Present simple — facts and routines (he/she/it + -s); past simple — regular and irregular verbs',
  vocab: [
    { word:'popular',   definition:'Liked by many people' },
    { word:'share',     definition:'To send something to other people online' },
    { word:'melody',    definition:'The main tune of a song — the part you sing or hum' },
    { word:'mishear',   definition:'To hear words incorrectly and understand the wrong thing' },
    { word:'comment',   definition:'A message you write online about something' },
    { word:'pressure',  definition:'The feeling that you must be perfect or do something difficult' },
    { word:'algorithm', definition:'The rules an app uses to decide what to show you' },
    { word:'message',   definition:'The main idea or meaning of a song, film or book' },
  ],
},

     'gut-genug-intermediate': {
  title:   'Du bist gut genug — You Are Good Enough! (Intermediate)',
  level:   'Intermediate',
  grammar: 'Present simple vs past simple vs present perfect; contrast connectors (despite / even though / without)',
  vocab: [
    { word:'go viral',    definition:'To spread very quickly across the internet, reaching millions of people' },
    { word:'transcend',   definition:'To go beyond the usual limits of something' },
    { word:'traction',    definition:'The process of gaining popularity or making progress' },
    { word:'resonate',    definition:'To have a strong, meaningful personal impact on someone' },
    { word:'mishear',     definition:'To hear words incorrectly, understanding the wrong thing' },
    { word:'algorithm',   definition:'The rules a platform uses to decide what content to show users' },
    { word:'reassurance', definition:'Something that removes doubt and makes someone feel better' },
    { word:'engagement',  definition:'How users interact with content — likes, comments, shares, watch time' },
  ],
},

     'weekly-drop-issue-010': {
      title:   'The Weekly Drop — Issue 010 — The Pizza Wars: Why Pizza Hut Got Sold',
      level:   'All Levels',
      grammar: 'Past simple (regular and irregular verbs); passive voice in business news (was sold, is being sold)',
      vocab: [
        { word:'iconic',         definition:'Very famous and widely recognised — considered a symbol of something' },
        { word:'spin off',       definition:'When a company separates one part of its business into a new, independent company' },
        { word:'private equity', definition:'Investment firms that buy companies to make them more profitable' },
        { word:'divest',         definition:'When a company sells off a part of its business' },
        { word:'stagnate',       definition:'To stop growing — sales become flat' },
        { word:'nimble',         definition:'Quick to adapt to changing conditions' },
        { word:'dilute',         definition:'To weaken something by spreading it thinner' },
        { word:'administration', definition:'UK legal process to rescue or wind down an insolvent company' },
      ],
    },

     'the-office-is-back-business': {
  title:   'The Office Is Back. Whether You Like It or Not.',
  level:   'Intermediate',
  grammar: 'Reported speech (backshifting); mixed conditionals; inversion after negative adverbials; passive infinitive',
  vocab: [
    { word:'mandate',      definition:'An official order or requirement that must be obeyed' },
    { word:'morale',       definition:'The confidence, enthusiasm, and happiness of a group' },
    { word:'hybrid',       definition:'A working model combining office and home days' },
    { word:'pushback',     definition:'Resistance or opposition to a plan or decision' },
    { word:'retention',    definition:'A company\'s ability to keep its employees from leaving' },
    { word:'autonomy',     definition:'The freedom to make your own decisions at work' },
    { word:'productivity', definition:'The amount of useful work achieved in a given time' },
    { word:'commute',      definition:'The regular journey between home and work' },
  ],
},

     'hastings-1066-intermediate': {
  title:   '1066 — The Day England Changed Forever',
  level:   'Intermediate',
  grammar: 'Past Simple (regular & irregular verbs); Passive Voice — past passive in historical narrative',
  vocab: [
    { word:'evenly matched',     definition:'Two sides that are equally strong, so it is hard to predict the winner' },
    { word:'withstand',          definition:'To resist or survive something difficult, like an attack' },
    { word:'assault',            definition:'A violent, forceful attack' },
    { word:'infantry',           definition:'Soldiers who fight on foot, not on horseback' },
    { word:'cavalry',            definition:'Soldiers who fight on horseback' },
    { word:'strengthen',         definition:'To make something stronger or more powerful' },
    { word:'gain the upper hand',definition:'To get an advantage over your opponent' },
    { word:'fearsome',           definition:'Causing fear; frightening because of great power or appearance' },
  ],
},

     'crypto-capital-gains-tax': {
  title:   'The Crypto Capital Gains Trap',
  level:   'Tax English',
  grammar: 'Passive Voice in financial/tax English (is/are/was/were + past participle); First Conditional for client advice (If + present simple → will + infinitive)',
  vocab: [
    { word:'capital gain',          definition:'The profit made when you sell an asset for more than you paid for it' },
    { word:'cost basis',            definition:'The original purchase price of an asset, used to calculate the taxable gain' },
    { word:'taxable event',         definition:'Any transaction that triggers a tax obligation — selling, swapping or spending crypto' },
    { word:'realised gain',         definition:'A profit that has actually become taxable because the asset has been sold or swapped' },
    { word:'unrealised gain',       definition:'A profit that exists only on paper because the asset has not yet been sold' },
    { word:'holding period',        definition:'The length of time you owned an asset before selling — can affect the tax rate' },
    { word:'crypto-to-crypto swap', definition:'Exchanging one cryptocurrency directly for another without converting to regular currency first' },
    { word:'tax-loss harvesting',   definition:'Deliberately selling a losing asset to offset taxable gains made elsewhere in your portfolio' },
    { word:'CARF',                  definition:'The OECD Crypto-Asset Reporting Framework — requires exchanges to report user transactions to tax authorities' },
    { word:'FIFO',                  definition:'"First In, First Out" — accounting method assuming the first units bought are the first ones sold' },
  ],
},

     'weekly-drop-issue-011': {
  title:   "The Weekly Drop — Issue 011 — The Telegraph Gets a New Owner: Axel Springer's £575m Deal",
  level:   'All Levels',
  grammar: 'Past Simple (regular and irregular verbs); Passive Voice — past passive in business news',
  vocab: [
    { word:'acquisition',          definition:'The act of buying a company, or part of a company.' },
    { word:'consortium',           definition:'A group of companies or investors who join together to make one big deal.' },
    { word:'regulatory clearance', definition:'Official permission from government bodies needed before a deal can go ahead.' },
    { word:'stake',                definition:'A share, or percentage of ownership, in a company.' },
    { word:'gazump',               definition:'To beat a buyer to a deal by offering more money at the last moment.' },
    { word:'swoop',                definition:'To arrive suddenly and take fast, decisive action.' },
    { word:'premium',              definition:'An extra amount of money paid above the normal or expected price.' },
    { word:'sacrosanct',           definition:'Too important or valuable to be changed or questioned.' },
  ],
},

     'deal-breaker-clause-legal': {
  title:   'The Deal Breaker Clause',
  level:   'Legal English',
  grammar: 'Modal verbs of obligation and possibility (must/can/could); Third conditional for hypothetical deal analysis',
  vocab: [
    { word:'material adverse change (MAC) clause', definition:'A clause allowing a buyer to walk away from — or renegotiate — a deal if the target suffers a serious, unexpected decline in its business before closing.' },
    { word:'due diligence',            definition:'The detailed investigation a buyer carries out into a company\'s finances, contracts, and risks before agreeing to buy it.' },
    { word:'non-disclosure agreement (NDA)', definition:'A contract that legally binds both sides to keep the deal — and any information shared during negotiations — completely confidential.' },
    { word:'earn-out',                 definition:'A part of the purchase price paid only later, and only if the acquired company hits agreed performance targets after the sale.' },
    { word:'warranties and representations', definition:'Formal promises the seller makes about the true state of the company — if false, the buyer can claim compensation.' },
    { word:'indemnity clause',         definition:'A clause where one party agrees to compensate the other for specific losses.' },
    { word:'closing conditions',       definition:'The specific requirements that must be satisfied before a deal can legally complete.' },
    { word:'breach of contract',       definition:'Failing to do what a contract legally requires.' },
    { word:'good faith negotiation',   definition:'Negotiating honestly and fairly, without deliberately misleading or sabotaging the other side.' },
    { word:'break fee',                definition:'A pre-agreed payment made if a party walks away from a deal without valid legal reason.' },
  ],
},

     'weekly-drop-issue-012': {
      title:   "The Weekly Drop — Issue 012 — Learning Another Language Slows Brain Ageing, Scientists Say",
      level:   'All Levels',
      grammar: 'True/False; Fix the Mistake (word choice); Word Match; Say It Like a Local (language ID mini-game); Beat the Clock mixed-level quiz',
      vocab: [
        { word:'multilingualism',   definition:'The ability to speak more than one language.' },
        { word:'proficiency',       definition:'How skilled or able someone is at a language.' },
        { word:'connectivity',      definition:'How different parts of the brain link and communicate.' },
        { word:'deteriorate',       definition:'To become worse or weaker over time.' },
        { word:'resilience',        definition:'The ability to stay strong or recover from difficulty.' },
        { word:'gradient',          definition:'A gradual scale of change, rather than a strict either/or.' },
        { word:'rule out',          definition:'To say that something is not a possible cause or explanation.' },
        { word:'chronological age', definition:'A person\'s actual age in years, counted from their date of birth.' },
      ],
    },

     'spot-fake-ai-ads-intermediate': {
  title:   'How to Spot Fake AI Ads',
  level:   'Intermediate',
  grammar: 'Passive Voice (present and past); Zero Conditional for warnings and red flags',
  vocab: [
    { word:'aggressively',         definition:'In a forceful, pushy way' },
    { word:'fell for it',          definition:'Believed something false' },
    { word:'legit',                definition:'Genuine and trustworthy (informal)' },
    { word:'malware',              definition:'Harmful software that damages devices' },
    { word:'reverse image search', definition:'Searching the web using a picture, not words' },
    { word:'compromised',          definition:'Stolen, hacked, or exposed' },
    { word:'slip through',         definition:'Pass by unnoticed' },
    { word:'too good to be true',  definition:'So great it\u2019s probably fake' },
  ],
},

     'audit-file-tax': {
      title:   'The Audit File',
      level:   'Tax English',
      grammar: 'Passive voice in audit/compliance documentation; modals of obligation and possibility (must/have to/could) in tax advice',
      vocab: [
        { word:'audit order',                definition:'The official notice from the tax office stating an audit will take place, and which years and taxes it covers' },
        { word:'retention obligation',       definition:'The legal requirement to keep certain business records for a set number of years' },
        { word:'closing meeting',            definition:'The final meeting between auditor and taxpayer to discuss findings before the report is written' },
        { word:'additional assessment',      definition:'Extra tax found to be owed as a direct result of an audit\'s findings' },
        { word:'sampling method',            definition:'Reviewing a representative sample of transactions rather than checking every single one' },
        { word:'voluntary disclosure',       definition:'Proactively informing the tax office of an error before they discover it — often reduces penalties' },
        { word:'audit report',               definition:'The official written document summarising everything the auditor found' },
        { word:'subject to subsequent review', definition:'Describes an assessment that is not yet final and could still be changed later' },
        { word:'plausibility check',         definition:'A check comparing declared figures to see if they logically make sense together' },
        { word:'related-party transaction',  definition:'A business deal between connected parties, which typically gets extra audit scrutiny' },
      ],
    },

     'the-odyssey-2026-advanced': {
      title:   "The Odyssey (2026): Nolan's Epic Homecoming",
      level:   'Advanced',
      grammar: 'Inversion after negative adverbials; cleft sentences; subjunctive after "insist"; dangling participles; journalistic/critical register',
      vocab: [
        { word:'epic',        definition:'A grand-scale work recounting heroic deeds' },
        { word:'adaptation',  definition:'A reworking of an existing text into a new medium' },
        { word:'visceral',    definition:'Felt in a deep, instinctive, physical way' },
        { word:'colossal',    definition:'Extraordinarily large in scale or degree' },
        { word:'steadfast',   definition:'Resolutely firm and unwavering' },
        { word:'hubris',      definition:'Excessive pride, especially toward fate or the gods' },
        { word:'auteur',      definition:'A director whose personal vision defines their films' },
        { word:'anachronism', definition:'Something out of place in its historical setting' },
        { word:'xenia',       definition:'The ancient Greek custom of hospitality to strangers' },
        { word:'sprawling',   definition:'Extending irregularly over a wide, expansive scope' },
      ],
    },

     'weekly-drop-issue-014': {
      title:   "The Weekly Drop — Issue 014 — Are Germany's Mini-Jobs Being Scrapped?",
      level:   'All Levels',
      grammar: 'Number Match (fact recall); True or Myth (timed); Fix the Mistake (word choice in news reporting); Block Builder (sentence reconstruction); The Coalition Vote (mixed-level reading comprehension)',
      vocab: [
        { word:'scrap',         definition:'To officially cancel or get rid of a plan or system.' },
        { word:'threshold',     definition:'The amount or level at which something changes.' },
        { word:'tax-free',      definition:'Not taxed — you keep the full amount you earn.' },
        { word:'flat-rate tax', definition:'A fixed tax rate that stays the same no matter how much you earn.' },
        { word:'staffing gap',  definition:'A shortage of workers, especially during busy periods.' },
        { word:'bridge',        definition:'Something that helps you move smoothly from one stage to the next.' },
        { word:'hurdle',        definition:'An obstacle that makes something harder to achieve.' },
        { word:'coalition',     definition:'A government formed by two or more political parties working together.' },
      ],
    },

     'influencer-exodus-tax': {
      title:   'The Influencer Exodus',
      level:   'Tax English',
      grammar: 'Modal verbs of possibility (might/could/can) in tax advice; Passive Voice in tax and deal documentation',
      vocab: [
        { word:'exit tax',                 definition:'A tax charged when someone moves their tax residency abroad, on unrealised value already built up in their business.' },
        { word:'earn-out',                 definition:"Part of a sale price paid later, once the business hits agreed targets." },
        { word:'IP licensing structure',   definition:"A separate company holding a brand's trademark or image rights, which can license them back." },
        { word:'benefit in kind',          definition:'The taxable value of something received instead of cash, usually assessed at market price.' },
        { word:'trade tax',                definition:'A tax on commercial business activity, separate from income tax.' },
        { word:'VAT registration threshold', definition:"The revenue level below which a small business doesn't have to charge VAT." },
        { word:'withholding tax',          definition:'Tax deducted by the payer and sent to the tax office before the rest reaches you.' },
        { word:'One-Stop-Shop scheme',     definition:'An EU system for reporting cross-border digital VAT through a single return.' },
        { word:'asset deal',               definition:'A sale structured around specific assets and rights rather than the company itself.' },
        { word:'183-day rule',             definition:'A common day-count test for determining tax residency.' },
      ],
    },

     'the-accidental-manager-intermediate': {
      title:   'The Accidental Manager',
      level:   'Intermediate',
      grammar: 'Reported speech (backshifting); Past Simple (regular and irregular verbs) in storytelling English',
      vocab: [
        { word:'accidental',        definition:'Happening by chance, without being planned' },
        { word:'wheeler-dealer',    definition:'Someone skilled — often slyly — at making business deals' },
        { word:'relegation',        definition:'Being moved down to a lower league after poor results' },
        { word:'storm out',         definition:'To leave a place suddenly, in anger' },
        { word:'internship',        definition:'A temporary placement where you learn a job' },
        { word:'elaborate prank',   definition:'A trick that has been carefully, cleverly planned' },
        { word:'overnight',         definition:'Happening suddenly, from one day to the next' },
        { word:'sporting director', definition:'The club role in charge of transfers and building the squad' },
        { word:'a natural',         definition:'Someone who does something with an ease that seems instinctive' },
        { word:'gamble',            definition:'A risky decision or action with an uncertain outcome' },
      ],
    },

     'ichigo-ichie-once-in-a-lifetime-advanced': {
      title:   'Ichigo Ichie — The Japanese Secret to Being Calmer and Happier',
      level:   'Advanced',
      grammar: 'Passive Voice in ritual/process description; Despite vs Even though for contrast',
      vocab: [
        { word:'fleeting',     definition:'Lasting only a very short time' },
        { word:'encounter',    definition:'A meeting with someone, often brief or unplanned' },
        { word:'present',      definition:'Fully paying attention to this exact moment' },
        { word:'appreciation', definition:'A feeling of gratitude for something' },
        { word:'endurance',    definition:'The ability to keep going through something difficult' },
        { word:'discipline',   definition:'Controlled behaviour that comes from practice' },
        { word:'glaze',        definition:'A shiny, sticky coating brushed onto food' },
        { word:'unique',       definition:'Being the only one of its kind' },
        { word:'utensil',      definition:'A tool used for eating, drinking, or cooking' },
        { word:'intention',    definition:'A clear purpose behind what you do' },
      ],
    },

     'weekly-drop-issue-015': {
  title:   "The Weekly Drop — Issue 015 — EasyJet's £5.7bn Takeover",
  level:   'All Levels',
  grammar: 'Number Match (fact recall); True or Myth (timed); Fix the Mistake (word choice in news reporting); Block Builder (sentence reconstruction); Final Boarding Call (mixed-level comprehension)',
  vocab: [
    { word:'takeover',    definition:'When one company buys and takes control of another company.' },
    { word:'bid',         definition:'An offer to buy something, especially a company.' },
    { word:'shareholder', definition:'A person or company that owns shares of a company.' },
    { word:'withdraw',    definition:'To stop being involved in something and pull out.' },
    { word:'rebuff',      definition:'To reject or refuse an offer, often firmly.' },
    { word:'swoop in',    definition:'To arrive suddenly and take action to gain an advantage.' },
    { word:'delist',      definition:'When a company stops being traded on the stock exchange.' },
    { word:'stake',       definition:'The percentage of a company that someone owns.' },
  ],
},

     'the-truth-about-travel-blogging-beginner': {
  title:   "The Truth About Being a Travel Blogger",
  level:   'Beginner',
  grammar: 'Past Simple (regular/irregular verbs); Present Simple for facts and routines',
  vocab: [
    { word:'camera',    definition:'A machine you use to take photos or videos' },
    { word:'auction',   definition:'An event where people buy things by offering money' },
    { word:'followers', definition:'People who follow you on social media' },
    { word:'book',      definition:'To arrange and pay for something, like a hotel' },
    { word:'link',      definition:'A connection to a website that you can click' },
    { word:'honest',    definition:'Telling the truth, not hiding bad things' },
    { word:'company',   definition:'A business' },
    { word:'tired',     definition:'Needing rest, with no energy' },
    { word:'stressed',  definition:'Feeling worried and under pressure' },
    { word:'dream job', definition:'The perfect job you always wanted' },
  ],
},

     'weekly-drop-issue-016': {
  title:   "The Weekly Drop — Issue 016 — The CEO Who Built His Own AI \"Whisperer\"",
  level:   'All Levels',
  grammar: 'True or Myth (timed); Fix the Mistake (word choice in business reporting); Block Builder (sentence reconstruction); AI Under Pressure (mixed-level comprehension & register)',
  vocab: [
    { word: 'nudge',       definition: 'To gently encourage someone to do something.' },
    { word: 'tailor-made', definition: 'Made specially for one particular person or purpose.' },
    { word: 'compare',     definition: 'To look at two or more things together to see how they differ.' },
    { word: 'combine',     definition: 'To join two or more things together to make one.' },
    { word: 'accelerate',  definition: 'To make something happen faster.' },
    { word: 'draft',       definition: 'An early, unfinished version of a speech or document.' },
    { word: 'feedback',    definition: 'Comments about how good, useful, or clear something is.' },
    { word: 'feasible',    definition: 'Possible to do in a realistic, practical way.' },
  ],
},

     'the-truth-about-travel-blogging-intermediate': {
  title:   "The Truth About Being a Travel Blogger - Hannah & Nick's Story",
  level:   'Intermediate',
  grammar: 'Present Perfect with since/for; Passive Voice & Relative Clauses',
  vocab: [
    { word:'framing',        definition:'How a photo is arranged within the shot' },
    { word:'scout',          definition:'To explore a place in advance to plan a shoot' },
    { word:'wow factor',     definition:'A quality that makes people feel amazed' },
    { word:'trained eye',    definition:'A skill for spotting good shots, built with experience' },
    { word:'dedication',     definition:'Strong commitment to something long-term' },
    { word:'affiliate link', definition:'A link that earns a small % when someone books through it' },
    { word:'collaboration',  definition:'Working together with a brand for mutual benefit' },
    { word:'unbiased',       definition:'Fair and honest, not one-sided' },
    { word:'full-time',      definition:'Working at something as your main, complete job' },
    { word:'burnout',        definition:'Extreme exhaustion from taking on too much' },
  ],
},

   'the-ledger-files-bookkeeping-tax': {
  title:   'The Ledger Files',
  level:   'Tax',
  grammar: 'Passive Voice in bookkeeping English (is/are/was/were + past participle); Zero Conditional for general bookkeeping rules',
  vocab: [
    { word:'asset',               definition:'Something valuable that a business owns — cash, equipment, or money it is owed' },
    { word:'liability',           definition:'Money or debt that a business owes to someone else' },
    { word:'invoice',             definition:'A document asking to be paid for goods or services already provided' },
    { word:'accounts receivable', definition:'Money that customers still owe the business' },
    { word:'accounts payable',    definition:'Money the business still owes to its own suppliers' },
    { word:'overdue',             definition:'Past the agreed due date and still not paid' },
    { word:'ledger',              definition:'The main record where every business transaction is written down' },
    { word:'bank reconciliation', definition:'Checking that a business\u2019s own records match the bank statement' },
    { word:'credit note',         definition:'A document that reduces the amount a customer owes' },
    { word:'accrual',             definition:'Recording income or costs when they happen, not when cash moves' },
  ],
},

         'young-faithful-northern-ireland-advanced': {
      title:   'Young & Faithful - Growing Up Catholic in Northern Ireland',
      level:   'Advanced',
      grammar: 'Reported speech (backshifting); Present Perfect for describing change over time',
      vocab: [
        { word:'sectarian',    definition:'Related to conflict or division between different religious groups' },
        { word:'persecuted',   definition:'Treated cruelly, often because of religion, race, or beliefs' },
        { word:'minority',     definition:'A smaller group within a larger population' },
        { word:'colony',       definition:'A country or area controlled by another, more powerful country' },
        { word:'partition',    definition:'The division of a country into separate, independent parts' },
        { word:'segregation',  definition:'The practice of keeping groups of people separate from each other' },
        { word:'integrated',   definition:'Mixed together rather than kept separate' },
        { word:'congregation', definition:'A group of people gathered together for religious worship' },
        { word:'crucifixion',  definition:'Death by being nailed to a cross — central to Christian belief about Jesus' },
        { word:'sacrifice',    definition:'Giving something up, often for a greater or higher purpose' },
        { word:'outnumber',    definition:'To be greater in number than another group' },
        { word:'unification',  definition:'The process of joining separate parts into one' },
        { word:'legacy',       definition:'Something handed down from the past that still has an effect today' },
      ],
    },

      'weekly-drop-issue-017': {
  title:   "The Weekly Drop — Issue 017 — The Premier League: England's Greatest Export?",
  level:   'All Levels',
  grammar: 'True or Myth (timed); Fix the Mistake (word choice in business reporting); Block Builder (sentence reconstruction); one-chance reading comprehension per stop',
  vocab: [
    { word:'newly-promoted',   definition:'Recently moved up into a higher division or league.' },
    { word:'export',           definition:'A product or service that one country sells to other countries.' },
    { word:'reach',            definition:'The number of people or places something can access or influence.' },
    { word:'revenue',          definition:'Money that a business or organisation earns from its activities.' },
    { word:'broadcast rights', definition:'Legal permission to show something on TV or online, usually paid for.' },
    { word:'capitalise on',    definition:'To take advantage of a situation in order to gain a benefit.' },
    { word:'lucrative',        definition:'Producing a lot of money; very profitable.' },
    { word:'expansion',        definition:'The process of becoming larger or growing into new markets.' },
    { word:'soft power',       definition:'The influence a country has through culture and reputation, not force.' },
  ],
},

      'ichigo-ichie-once-in-a-lifetime-beginner': {
      title:   'Ichigo Ichie: One Time, One Meeting',
      level:   'Beginner',
      grammar: 'Used to — talking about repeated past actions; Present Simple — facts about places and customs',
      vocab: [
        { word:'town',       definition:'A small place where people live' },
        { word:'travellers', definition:'People who travel, or move from place to place' },
        { word:'relax',      definition:'To rest and feel calm, not stressed' },
        { word:'guests',     definition:'People who visit a place, like a hotel or someone\u2019s home' },
        { word:'waterfall',  definition:'Water that falls from a high place, like a small cliff' },
        { word:'practice',   definition:'To do something again and again to get better at it' },
        { word:'sweet',      definition:'Tasting like sugar — the opposite of sour or salty' },
        { word:'hand-made',  definition:'Made by a person\u2019s hands, not by a machine' },
        { word:'cup',        definition:'A small container you drink from' },
        { word:'polite',     definition:'Having good manners; showing respect to other people' },
      ],
    },

     'the-audit-files-tax-audit-upper-intermediate': {
      title:   'The Audit Files',
      level:   'Tax English (Upper-Intermediate)',
      grammar: 'Passive Voice in audit and compliance documentation; First Conditional for predicting audit outcomes',
      vocab: [
        { word:'invoice',           definition:'A document sent to a client asking them to pay for goods or services already provided.' },
        { word:'VAT',               definition:'Value Added Tax — a tax added to the price of most goods and services.' },
        { word:'deadline',          definition:'The date by which something must be done.' },
        { word:'liability',         definition:'Money or debt — including tax — that a person or business legally owes.' },
        { word:'tax audit',         definition:'An official examination of a business\u2019s financial records by the tax authorities.' },
        { word:'assessment notice', definition:'The official document from the tax office stating exactly how much tax is owed.' },
        { word:'back taxes',        definition:'Tax from a previous period that was not paid at the time and is now owed.' },
        { word:'provision',         definition:'Money set aside in a company\u2019s accounts for an expected future cost or liability.' },
        { word:'audit trail',       definition:'A clear, documented record of every step in a transaction, used as proof it was handled correctly.' },
        { word:'objection',         definition:'A formal, written request asking the tax office to review a decision you disagree with.' },
        { word:'penalty interest',  definition:'Extra money charged on top of a tax bill because it was paid late.' },
      ],
    },

         'benefit-test-intra-group-services-tax': {
      title:   'The Benefit Test Files',
      level:   'Tax English (B2/C1)',
      grammar: 'Passive voice in transfer pricing documentation; modal verbs of possibility (might/could/can) for benefit-test judgement calls',
      vocab: [
        { word:'benefit test',            definition:'The test used to decide whether an intra-group charge reflects a genuine, identifiable benefit to the recipient' },
        { word:'shareholder activity',    definition:'Something a parent does purely because it owns the subsidiary, bringing no separate benefit to the subsidiary' },
        { word:'duplicate service',       definition:'A centrally-billed service that repeats work the subsidiary already does itself or buys locally' },
        { word:'cost pool',               definition:'The total costs of a shared function gathered together before being split out and charged to entities' },
        { word:'allocation key',          definition:'The metric used to divide a cost pool fairly among the entities that actually benefit from it' },
        { word:'low value-adding intra-group service', definition:'Routine, support-type services that can often use a simplified, lower-scrutiny pricing approach (LVAIS)' },
        { word:'arm\'s length mark-up',   definition:'The profit margin added on top of costs so a charge reflects what unrelated companies would agree to pay' },
        { word:'cost-plus method',        definition:'A transfer pricing method that prices a service at its cost, plus an agreed profit margin' },
        { word:'burden of proof',         definition:'The responsibility to provide evidence supporting a position — often falls on the taxpayer' },
        { word:'disguised dividend',      definition:'A payment dressed up as a service fee that, in substance, just shifts profit to the parent' },
      ],
    },

         'the-year-end-meeting-reporting-intermediate': {
      title:   'The Year-End Meeting',
      level:   'Tax & Financial Reporting English (B1/B2)',
      grammar: 'Passive Voice in financial reporting English; Zero Conditional for general truths about financial statements',
      vocab: [
        { word:'income statement',     definition:'A report that shows a company\'s revenue, costs, and profit or loss over a set period of time.' },
        { word:'balance sheet',        definition:'A snapshot of what a company owns and owes on one specific date.' },
        { word:'revenue',              definition:'The total money a business earns from sales, before any costs are taken away.' },
        { word:'gross profit',         definition:'The profit left after subtracting the direct cost of producing goods or services from revenue.' },
        { word:'working capital',      definition:'The money a business has available for its day-to-day running, after short-term debts are covered.' },
        { word:'cash flow statement',  definition:'A report showing the cash that actually moved in and out of a business during a period.' },
        { word:'liquidity',            definition:'How easily a business can turn its assets into cash to pay short-term bills.' },
        { word:'forecast',             definition:'An estimate of a company\'s future income and costs, based on current trends.' },
        { word:'profit margin',        definition:'The percentage of revenue that is left over as profit after all costs.' },
        { word:'retained earnings',    definition:'Profit from previous years that a business keeps instead of paying out to its owners.' },
        { word:'shareholder equity',   definition:'The value left for the owners after all liabilities are subtracted from all assets.' },
        { word:'net income',           definition:'The final profit figure after every expense, tax, and cost has been subtracted from revenue.' },
        { word:'cost of goods sold',   definition:'The direct costs of producing the goods or services a business sells. Often shortened to COGS.' },
        { word:'operating activities', definition:'The cash flows that come from a company\'s normal day-to-day business, like sales and paying suppliers.' },
      ],
    },

'weekly-drop-issue-018': {
  title:   "The Weekly Drop — Issue 018 — Volkswagen's Reckoning: Angry Workers, Radical Cuts",
  level:   'All Levels',
  grammar: 'Passive voice (are being cut); Reported speech backshift (had been damaged); Relative pronouns (who); Despite for contrast',
  vocab: [
    { word:'restructuring',   definition:'The process of reorganising a company, often to cut costs or become more efficient.' },
    { word:'crunch talks',    definition:'Urgent, high-pressure negotiations that need to reach a decision quickly.' },
    { word:'workforce',       definition:'All the people who work for a company.' },
    { word:'tariff',          definition:'A tax added to goods when they cross a border into another country.' },
    { word:'competitiveness', definition:'The ability of a company to compete successfully against its rivals.' },
    { word:'overheads',       definition:'The regular costs of running a business, such as rent, energy, and admin.' },
    { word:'works council',   definition:'A group elected by employees to represent their interests in talks with management.' },
    { word:'redundancy',      definition:'The loss of a job because a company no longer needs that role.' },
    { word:'viable',          definition:'Able to work successfully and keep going, especially financially.' },
  ],
},


'china-robot-games-beginner': {
  title:   "Robot Race Day - China's Robot Games",
  level:   'Beginner',
  grammar: 'Present simple & past simple (fell, ran); comparatives (faster); present continuous (are working); will for the future',
  vocab: [
    { word:'robot',     definition:'A machine that can move and do things by itself.' },
    { word:'race',      definition:'When people (or robots!) run fast to see who is fastest.' },
    { word:'fall down', definition:'To go down to the ground suddenly, not on purpose.' },
    { word:'crash',     definition:'To hit something hard, by accident.' },
    { word:'carry',     definition:'To hold something and take it somewhere.' },
    { word:'job',       definition:'Work that a person (or a robot!) does.' },
    { word:'factory',   definition:'A big building where people make things.' },
    { word:'future',    definition:'The time that comes after now.' },
    { word:'clever',    definition:'Able to learn and think well.' },
    { word:'help',      definition:'To do something useful for someone.' },
  ],
},

     'china-robot-games-intermediate': {
  title:   "Rise of the Robots - China's Humanoid Robot Games",
  level:   'Intermediate',
  grammar: 'Comparatives & "the more..., the more..."; Modals of deduction (must have) & First Conditional',
  vocab: [
    { word:'humanoid',     definition:'Having a human-like shape or form, especially about a robot' },
    { word:'showcase',     definition:'To display something in order to show off its best qualities' },
    { word:'capabilities', definition:'The abilities or skills something has to perform a task' },
    { word:'automation',   definition:'The use of machines or technology to do work without people' },
    { word:'autonomous',   definition:'Able to act independently, without human control' },
    { word:'haywire',      definition:'Behaving in an uncontrolled or malfunctioning way (informal)' },
    { word:'head start',   definition:'An advantage that lets someone begin early or get ahead of others' },
    { word:'stretcher',    definition:'A flat frame used to carry someone (or something) that cannot walk' },
  ],
},

     'the-vat-frontier-cross-border-intermediate': {
  title:   'The VAT Frontier',
  level:   'Tax English',
  grammar: 'Passive Voice in tax/compliance English; Zero Conditional for general VAT rules',
  vocab: [
    { word:'VAT (Value Added Tax)',      definition:'A tax added to the price of most goods and services, collected by businesses on behalf of the government.' },
    { word:'input tax',                  definition:'VAT a business pays on its own purchases, which it can usually reclaim.' },
    { word:'output tax',                 definition:'VAT a business charges its customers on sales, which it must pay to the tax office.' },
    { word:'VAT registration threshold', definition:'The level of annual turnover at which a business must register for VAT.' },
    { word:'reverse charge',             definition:'A mechanism where the buyer, not the seller, is responsible for reporting the VAT on a transaction.' },
    { word:'zero-rated',                 definition:'Describes goods or services taxable at a VAT rate of 0% — different from being VAT-exempt.' },
    { word:'intra-EU supply',            definition:'The sale of goods from a business in one EU country to a business in another EU country.' },
    { word:'One-Stop-Shop (OSS)',        definition:'A simplified EU system that lets businesses report VAT for several countries through a single return.' },
    { word:'VAT return',                 definition:'A regular report a business submits showing the VAT it has charged and paid.' },
    { word:'place of supply',            definition:'The country whose VAT rules apply to a transaction, which determines where tax is due.' },
    { word:'distance selling',           definition:'Selling goods directly to consumers in another country, often online, subject to specific VAT rules.' },
    { word:'margin scheme',              definition:'A VAT rule allowing certain businesses, like second-hand dealers, to pay tax only on their profit margin.' },
  ],
},


'weekly-drop-issue-019': {
  title:   'The Weekly Drop — Issue 019 — The Aperol Spritz Boom',
  level:   'All Levels',
  grammar: 'One-chance reading comprehension per stop; timed True/False (Fact or Fizz); Fix the Mistake (word choice in business/lifestyle reporting); Block Builder (sentence reconstruction); Advanced grammar finale (passive voice, comparatives, past perfect, relative clauses, first conditional)',
  vocab: [
    { word:'aperitif',         definition:'A small alcoholic drink taken before a meal to open up the appetite.' },
    { word:'liqueur',          definition:'A strong, sweet alcoholic drink, often flavoured with fruit or herbs.' },
    { word:'ritual',           definition:'Something people do the same way every time, almost like a tradition.' },
    { word:'garnish',          definition:'A small piece of food added to decorate a drink or dish.' },
    { word:'brand ambassador', definition:'Someone whose job is to represent and promote a company\u2019s products.' },
    { word:'category',         definition:'In business, a whole group of similar products.' },
    { word:'virality',         definition:'The quality of spreading extremely fast, especially online.' },
    { word:'portfolio',        definition:'The full range of products a company sells.' },
  ],
},

     'guardian-london-housing-hack-advanced': {
  title:   "Key Holders: London's Guardian Housing Hack",
  level:   'Advanced',
  grammar: 'Despite vs Although/Even though (contrast); So vs Such + that; MUST for confident deduction',
  vocab: [
    { word:'smack bang',     definition:'Exactly in a particular place — usually right in the middle' },
    { word:"stone's throw",  definition:'A very short distance away' },
    { word:'quirk',          definition:'An unusual or unexpected feature' },
    { word:'fastidious',     definition:'Extremely careful about small details, especially cleanliness' },
    { word:'trade-off',      definition:'A situation where you give up one thing to gain another' },
    { word:'cheeky',         definition:'Bold or surprising, often used playfully about a price' },
    { word:'rota',           definition:'A list showing whose turn it is to do a job' },
    { word:'loo',            definition:'Toilet (informal British)' },
    { word:'tannoy',         definition:'A loudspeaker system used for announcements in a building' },
    { word:'squatters',      definition:'People who live in an empty building without permission' },
    { word:'vacant',         definition:'Empty; not currently used or lived in' },
    { word:'modular',        definition:'Made of separate sections that can be arranged flexibly' },
    { word:'artillery',      definition:'A large ready supply of something (figurative here)' },
    { word:'privilege',      definition:'A special advantage not everyone has' },
  ],
},

     'who-sold-it-app-store-vat-tax': {
  title:   'Who Sold It?',
  level:   'Tax English',
  grammar: 'Passive Voice in tax/legal English; First Conditional for predicting VAT outcomes',
  vocab: [
    { word:'in-app purchase', definition:'Something a user buys inside an app, such as extra levels or features' },
    { word:'commission',      definition:'The part of the money a platform keeps for handling a sale' },
    { word:'VAT',             definition:'A tax added to the price of most goods and services' },
    { word:'place of supply', definition:'The country whose VAT rules apply to a transaction' },
    { word:'invoice',         definition:'A document that shows what was sold and its price' },
    { word:'deemed supplier', definition:'A company the law treats as the seller, even if it did not make the product itself' },
    { word:'developer',       definition:'A person or company that makes an app' },
    { word:'consumer',        definition:'A private customer who buys something for personal use, not for a business' },
    { word:'platform',        definition:'A company, such as an app store, that lets other businesses sell through it' },
    { word:'ruling',          definition:'An official decision made by a court' },
  ],
},

         'weekly-drop-issue-020': {
      title:   "The Weekly Drop — Issue 020 — Gold's Historic Rise",
      level:   'All Levels',
      grammar: 'Passive voice (past/present); First Conditional for predictions; subject-verb agreement with plural nouns',
      vocab: [
        { word:'currency',     definition:'The official money used in a country.' },
        { word:'safe haven',   definition:'An investment that stays safe during dangerous or shaky economic times.' },
        { word:'neutral',      definition:'Not controlled by or loyal to any single country.' },
        { word:'surge',        definition:'To rise or jump up very quickly.' },
        { word:'reserve',      definition:'A supply of money or gold saved for future emergency use.' },
        { word:'tangible',     definition:'Real and physical — something you can actually touch.' },
        { word:'geopolitical', definition:'Connected to international politics and relationships between countries.' },
        { word:'stockpile',    definition:'To buy and store large amounts of something.' },
      ],
    },

     'ai-surveillance-pricing-advanced': {
  title:   'The Invisible Price Tag: How AI Charges You More',
  level:   'Advanced',
  grammar: 'Passive Voice — present and past passive in business/tech reporting; Despite vs Although for contrast',
  vocab: [
    { word:'surveillance',    definition:'The close watching or monitoring of someone\u2019s behaviour or data, often for commercial use' },
    { word:'affluent',        definition:'Having a lot of money; wealthy' },
    { word:'deregulation',    definition:'The removal of government rules that used to control an industry' },
    { word:'occupancy',       definition:'How full a place, like a hotel, is at a given time' },
    { word:'inflated',        definition:'Made artificially higher than it really should be' },
    { word:'surge',           definition:'A sudden, powerful increase' },
    { word:'take rate',       definition:'The percentage or cut a company keeps from each transaction' },
    { word:'in the spotlight',definition:'Being closely watched or criticised publicly' },
    { word:'at the push of a button', definition:'Very easily and instantly, with almost no effort' },
    { word:'shocker',         definition:'Used sarcastically to mean "what a surprise" — usually when something isn\u2019t surprising at all' },
  ],
},

     'exit-tax-file-tax': {
  title:   'The Exit Tax File',
  level:   'Tax English',
  grammar: 'Passive Voice in exit tax and relocation advice; First Conditional for predicting exit tax outcomes',
  vocab: [
    { word:'exit tax',                 definition:'A tax charged on unrealized gains when a taxpayer ceases tax residence in a country, before any actual sale of the asset' },
    { word:'deemed disposal',          definition:'The legal fiction that an asset was sold at market value on a certain date, even though no real sale took place' },
    { word:'unrealized gains',         definition:'An increase in the value of an asset that has not yet been cashed in through an actual sale' },
    { word:'substantial shareholding', definition:'An ownership stake in a company (in Germany, generally 1% or more) large enough to trigger special tax rules on relocation' },
    { word:'deferral',                 definition:'Postponing the payment of a tax bill to a later date, sometimes on request and sometimes under conditions' },
    { word:'installment payment',      definition:'Paying a tax bill in a series of smaller payments over time rather than as one lump sum' },
    { word:'step-up in basis',         definition:'Adjusting an asset\'s recorded cost upward to its current market value, so future gains are calculated from that new figure' },
    { word:'latent capital gain',      definition:'A gain that exists on paper because an asset has increased in value, but has not yet been realized through a sale' },
    { word:'trailing tax liability',   definition:'A tax obligation from a previous period or event that continues to follow a taxpayer even after they have left the country' },
    { word:'place of effective management', definition:'The location where the key management and commercial decisions of a company are actually made' },
  ],
},

     'weekly-drop-issue-021': {
  title:   'The Weekly Drop — Issue 021 — The Domicile Trial',
  level:   'All Levels',
  grammar: 'Subject-verb agreement with plural nouns; reported speech (backshift); preposition after "accused"; Third Conditional',
  vocab: [
    { word:'domicile',         definition:'The one country a person treats, in law, as their permanent home — even if they live somewhere else.' },
    { word:'non-dom',          definition:'Short for "non-domiciled": someone who lives in the UK but whose legal home (domicile) is another country.' },
    { word:'tribunal',         definition:'A special court that decides disputes, often between a person or company and a government body.' },
    { word:'self-assessment',  definition:'The UK system where you calculate and report your own tax, instead of your employer doing it.' },
    { word:'worldwide income', definition:'All the money a person earns anywhere in the world, not just in the country they live in.' },
    { word:'besotted',         definition:'Extremely fond of someone or something — almost like being in love with it.' },
    { word:'crystallise',      definition:'To become clear and definite, like a vague idea finally turning into a real, solid plan.' },
    { word:'settled',          definition:'(legally) Properly established somewhere as your permanent home, with no real plan to leave.' },
  ],
},

     'the-midnight-chase-cocaine-speedboats-intermediate': {
  title:   'The Midnight Chase: Europe\'s Cocaine Gateway',
  level:   'Intermediate',
  grammar: 'Present Perfect for trends up to now; Subject-Verb Agreement in news English',
  vocab: [
    { word:'vessel',        definition:'A formal word for a ship or boat — also used with blood' },
    { word:'authorities',   definition:'Officials with legal power to enforce the law' },
    { word:'disrupt',       definition:'To interrupt something and stop it working normally' },
    { word:'tarpaulin',     definition:'A large waterproof sheet used as a cover or shelter' },
    { word:'keep up with',  definition:'To move at the same speed as someone or something' },
    { word:'gateway',       definition:'A route or place that gives access to somewhere else' },
    { word:'become',        definition:'To start being something — a false friend with German "bekommen"' },
    { word:'flooded with',  definition:'Overwhelmed by a huge amount of something' },
  ],
},

         'weekly-drop-issue-022': {
      title:   'The Weekly Drop — Issue 022 — Red Card for the Books',
      level:   'All Levels',
      grammar: 'Prepositions after verbs and adjectives (comply with, guilty of); uncountable nouns (information); present perfect continuous with since; inversion in the third conditional (Had the deals been…)',
      vocab: [
        { word:'sham',                definition:'Fake. It looks real, but it is not.' },
        { word:'breach',              definition:'Breaking a rule or a law.' },
        { word:'inflate',             definition:'Make a number bigger than it really is.' },
        { word:'conceal',             definition:'Hide something on purpose.' },
        { word:'circumvent',          definition:'Find a way around a rule instead of following it.' },
        { word:'frustrate',           definition:'Stop something from working.' },
        { word:'vindicate',           definition:'Show that someone was right.' },
        { word:'sanction',            definition:'A punishment for breaking rules. (Careful: it can also mean official approval!)' },
        { word:'turnover',            definition:'All the money a business earns from sales.' },
        { word:'loophole',            definition:'A gap in a rule that lets people avoid it.' },
        { word:'auditor',             definition:'A person who checks a company\u2019s accounts.' },
        { word:'misstated',           definition:'Shown wrongly, with false numbers.' },
        { word:'appeal',              definition:'Ask a higher body to change a decision.' },
        { word:'cook the books',      definition:'Change the accounts to look better than they are.' },
        { word:'level playing field', definition:'A fair situation where everyone has the same chances.' },
        { word:'slap on the wrist',   definition:'A very small punishment.' },
      ],
    },

      'tax-passport-control-information-exchange-tax': {
      title:   'Passport Control for Tax Data',
      level:   'Tax',
      grammar: 'Prepositions after verbs and adjectives (responsible for, subject to, by + deadline); uncountable nouns (information); past simple vs present perfect; inversion in conditionals (Should the client fail…)',
      vocab: [
        { word:'exchange of information',   definition:'Tax offices in different countries share data about taxpayers.' },
        { word:'on request',                definition:'Only when another country asks for details about one case.' },
        { word:'spontaneous',               definition:'Done without being asked.' },
        { word:'disclose',                  definition:'Tell the authorities something that was hidden or private.' },
        { word:'taxpayer',                  definition:'A person or company that pays tax.' },
        { word:'double taxation',           definition:'The same income is taxed in two countries.' },
        { word:'mutual agreement procedure',definition:'Two countries talk to solve a tax dispute (MAP).' },
        { word:'competent authority',       definition:'The office with the official power to decide a treaty case.' },
        { word:'arbitration',               definition:'An independent panel decides when two sides cannot agree.' },
        { word:'intermediary',              definition:'An advisor, bank or lawyer who designs or sells a tax arrangement.' },
        { word:'reportable arrangement',    definition:'A cross-border structure that must be reported to the tax office (DAC6).' },
        { word:'deadline',                  definition:'The last day you can do something.' },
        { word:'penalty',                   definition:'Money you pay for breaking a rule.' },
        { word:'comply with',               definition:'Follow a rule or law.' },
        { word:'paper trail',               definition:'Documents that show what happened and when.' },
        { word:'audit',                     definition:'An official check of accounts or tax returns.' },
      ],
    },

             'young-faithful-sikh-britain-advanced': {
      title:   'Young & Faithful: A Young Sikh in Britain',
      level:   'Advanced',
      grammar: 'Subject-verb agreement (Everybody is); prepositions (present in, for/since); be used to + -ing; wish + past simple',
      vocab: [
        { word:'grounded',      definition:'Calm, stable and sensible; with your feet on the earth.' },
        { word:'melt away',     definition:'To slowly disappear, like ice in the sun.' },
        { word:'devout',        definition:'Very religious; takes faith seriously.' },
        { word:'scripture',     definition:'The holy writings of a religion.' },
        { word:'hymn',          definition:'A religious song or poem of praise.' },
        { word:'transcend',     definition:'To go beyond a limit, like the ego or everyday life.' },
        { word:'omnipresent',   definition:'Present everywhere at the same time.' },
        { word:'communal',      definition:'Shared by a whole group or community.' },
        { word:'selfless',      definition:'Putting other people first, without wanting a reward.' },
        { word:'pilgrimage',    definition:'A journey to a holy place for religious reasons.' },
        { word:'monumental',    definition:'Hugely important or impressive.' },
        { word:'observant',     definition:'Following the rules of your religion carefully.' },
        { word:'asceticism',    definition:'A strict life without pleasure or comfort, for religious reasons.' },
        { word:'chaste',        definition:'Not having sex before marriage; pure (a formal word).' },
        { word:'reincarnation', definition:'The belief that a soul is born again in a new body.' },
        { word:'in tune with',  definition:'Aware of, and connected to, something or someone.' },
      ],
    },

                  'tax-invoice-inspector-tax': {
      title:   'The Invoice Inspector',
      level:   'Tax',
      grammar: 'must / mustn’t / don’t have to (and had to); time prepositions for deadlines (on, by, within, for)',
      vocab: [
        { word:'purchase order',      definition:'A document from the buyer that says what to buy and at what price.' },
        { word:'payment terms',       definition:'The rules for when and how an invoice must be paid.' },
        { word:'receipt',             definition:'A paper that shows you have paid.' },
        { word:'supporting document', definition:'A paper that proves a booking, like an invoice, a contract or a receipt.' },
        { word:'duplicate',           definition:'An exact second copy of something.' },
        { word:'overdue',             definition:'Not paid, and the due date has passed.' },
        { word:'outstanding',         definition:'Not paid yet. (In daily English it can also mean "excellent".)' },
        { word:'reminder',            definition:'A polite letter or email that says: "Please pay."' },
        { word:'spoofed',             definition:'Faked to look real, for example an email with a false sender.' },
        { word:'remittance',          definition:'Money you send to pay someone.' },
        { word:'reconcile',           definition:'Check that two sets of numbers match.' },
        { word:'settle',              definition:'Pay a bill completely.' },
        { word:'chase',               definition:'Contact someone again and again to get a payment.' },
        { word:'credit note',         definition:'A document that cancels all or part of an invoice.' },
        { word:'write off',           definition:'Remove a debt from the books because it will not be paid.' },
        { word:'deductible',          definition:'Allowed to be taken off your taxable income.' },
      ],
    },

                 'weekly-drop-issue-023': {
      title:   'The Weekly Drop - Issue 023 - Home-Made Money',
      level:   'All Levels',
      grammar: 'Countable/uncountable nouns (much/many, less/fewer); relative clauses (who, which, whose)',
      vocab: [
        { word:'legal tender',  definition:'Money that the law says everybody must accept.' },
        { word:'currency',      definition:'The money system of a country or a region.' },
        { word:'complementary', definition:'Added to something, so the two work together.' },
        { word:'authorise',     definition:'To give official permission.' },
        { word:'regulate',      definition:'To control something with rules.' },
        { word:'deduction',     definition:'An amount that is taken away from a total.' },
        { word:'expire',        definition:'To end, because the time is over.' },
        { word:'valid',         definition:'Accepted by the rules, so you can use it.' },
        { word:'voucher',       definition:'A paper or code you can use instead of money in a shop.' },
        { word:'incentive',     definition:'Something that gives you a reason to do something.' },
        { word:'offset',        definition:'To balance something bad with something good.' },
        { word:'supplier',      definition:'A company that sells goods to another company.' },
        { word:'supply chain',  definition:'All the steps from making a product to selling it.' },
        { word:'reward',        definition:'Something you get for good behaviour.' },
        { word:'counterfeit',   definition:'Fake money, made to look real.' },
        { word:'circulate',     definition:'To move around from person to person.' },
      ],
    },

                 'weekly-drop-issue-024': {
      title:   'The Weekly Drop - Issue 024 - Robot Trainers',
      level:   'All Levels',
      grammar: 'Present continuous (now and changing trends); comparatives (-er than, more than, as … as)',
      vocab: [
        { word:'gig worker',      definition:'Someone who takes short, separate jobs and has no fixed contract.' },
        { word:'footage',         definition:'Video that a camera has recorded.' },
        { word:'incentive',       definition:'A reason or reward that makes you want to do something.' },
        { word:'gung ho',         definition:'Very excited and eager, sometimes without thinking enough.' },
        { word:'get left behind', definition:'Fail to keep up while everybody else moves forward.' },
        { word:'rig',             definition:'A set of equipment for a special job.' },
        { word:'nimble',          definition:'Quick and flexible in your movements.' },
        { word:'bottleneck',      definition:'The one slow point that holds up the whole process.' },
        { word:'annotate',        definition:'Add notes or labels to data, so a computer can learn from it.' },
        { word:'minimum wage',    definition:'The lowest hourly pay that the law allows.' },
        { word:'deploy',          definition:'Put something into use, ready for work.' },
        { word:'stick around',    definition:'Stay for a long time; not go away.' },
        { word:'supervision',     definition:'Watching and controlling work to keep it safe and correct.' },
        { word:'wrangle',         definition:'Look after and control animals or difficult things.' },
      ],
    },

                 'weekly-drop-issue-025': {
      title:   'The Weekly Drop - Issue 025 - Cattle Crash',
      level:   'All Levels',
      grammar: 'used to / didn’t use to; be used to + -ing; get used to + -ing; be used to vs get used to',
      vocab: [
        { word:'rancher',       definition:'A person who owns or runs a cattle farm (a ranch).' },
        { word:'calf',          definition:'A young cow.' },
        { word:'head',          definition:'The word for counting cattle. After a number it stays "head".' },
        { word:'import',        definition:'Bring goods into a country to sell them.' },
        { word:'ground beef',   definition:'Beef cut into tiny pieces, used for burgers.' },
        { word:'grocery',       definition:'Food and drink for your home. A grocery store is a food shop.' },
        { word:'nosedive',      definition:'A sudden, steep fall, like a plane dropping nose-first.' },
        { word:'steep',         definition:'Very big and sudden (a loss or a price change).' },
        { word:'betrayal',      definition:'When someone you trusted lets you down.' },
        { word:'toss-up',       definition:'A situation where either side can win.' },
        { word:'midterms',      definition:'US elections halfway through a president’s four-year term.' },
        { word:'garner',        definition:'Gain or collect something, for example votes or praise.' },
        { word:'at a loss for words', definition:'So surprised that you cannot find anything to say.' },
        { word:'adding insult to injury', definition:'Adding a second problem to a situation that is already bad.' },
      ],
    },

                 'weekly-drop-issue-026': {
      title:   'The Weekly Drop - Issue 026 - Where Did My Money Go?',
      level:   'All Levels',
      grammar: 'Possessive pronouns (mine, yours, hers, ours, theirs); spend ON, uncountable information, the -s ending',
      vocab: [
        { word:'transaction',      definition:'One payment or one money move on your account.' },
        { word:'balance',          definition:'The amount of money in your account right now.' },
        { word:'read-only',        definition:'You can look, but you cannot change anything.' },
        { word:'duplicate charge', definition:'The same payment leaves your account twice.' },
        { word:'fee',              definition:'A small payment to a bank or a company for a service.' },
        { word:'APR',              definition:'The yearly cost of a loan, shown as a percentage.' },
        { word:'interest',         definition:'Money you pay for a loan, or earn on savings.' },
        { word:'credit limit',     definition:'The top amount a card lets you spend.' },
        { word:'subscription',     definition:'A payment every month or year for a service.' },
        { word:'overdraft',        definition:'The bank lets you spend below zero.' },
        { word:'bill',             definition:'A note asking you to pay for something.' },
        { word:'income',           definition:'The money you earn or receive.' },
        { word:'expenses',         definition:'The money you spend on things.' },
        { word:'in the red',       definition:'Your account is below zero.' },
        { word:'make ends meet',   definition:'Have just enough money to pay for your life.' },
        { word:'afford',           definition:'Have enough money to buy something.' },
      ],
    },

                 'weekly-drop-issue-027': {
      title:   'The Weekly Drop - Issue 027 - Be Ready',
      level:   'Weekly Drop',
      grammar: 'Modal verbs (should, mustn\u2019t vs don\u2019t have to, will be able to); first conditional (if + present simple, will)',
      vocab: [
        { word:'stockpile',             definition:'A big store of things you keep for an emergency.' },
        { word:'stock up on',           definition:'Buy a lot of something so you do not run out.' },
        { word:'power outage',          definition:'A time with no electricity.' },
        { word:'torch',                 definition:'A small light you carry in your hand (UK word).' },
        { word:'resilience',            definition:'The power to cope with trouble and bounce back.' },
        { word:'vulnerable',            definition:'Easy to hurt; needing extra protection.' },
        { word:'panic buying',          definition:'Everybody rushes to buy too much, all at once.' },
        { word:'heatwave',              definition:'Many very hot days in a row.' },
        { word:'adversary',             definition:'An enemy or opponent.' },
        { word:'first aid',             definition:'Basic medical help before the doctor arrives.' },
        { word:'scramble',              definition:'Rush around in a hurry to fix something.' },
        { word:'situational awareness', definition:'Seeing what is happening around you, and seeing problems early.' },
        { word:'kept in the dark',      definition:'Nobody tells you what is going on.' },
        { word:'take the sting out of', definition:'Make a problem hurt less.' },
        { word:'fluff',                 definition:'Do something badly; make a mess of it.' },
        { word:'tick off',              definition:'Mark a job on a list as done (UK).' },
      ],
    },

                 'weekly-drop-issue-028': {
      title:   'The Weekly Drop - Issue 028 - The Billionaire Tax',
      level:   'All Levels',
      grammar: 'Reported speech (said that / told someone that, will → would); conditionals (2nd, 3rd, inversion with Had); at a disadvantage',
      vocab: [
        { word:'billionaire',       definition:'A person with more than a billion dollars.' },
        { word:'ballot',            definition:'A secret vote, or the paper you vote on.' },
        { word:'measure',           definition:'A proposed law or plan that people vote on.' },
        { word:'reject',            definition:'Say no to something.' },
        { word:'wealth',            definition:'All the money and things a person owns.' },
        { word:'impose',            definition:'Make people pay or obey by law.' },
        { word:'one-time',          definition:'Happening only once.' },
        { word:'federal',           definition:'Of the national government of the USA, not of one state.' },
        { word:'cuts',              definition:'Less money for something; reductions.' },
        { word:'no-brainer',        definition:'A very easy, obvious decision.' },
        { word:'drive out',         definition:'Make people leave a place.' },
        { word:'at a disadvantage', definition:'In a worse position than others.' },
        { word:'campaign',          definition:'Organised activity to win a vote.' },
        { word:'opponent',          definition:'A person or group on the other side.' },
        { word:'put up',            definition:'Give money for something.' },
        { word:'call the race',     definition:'Announce who has won an election.' },
      ],
    },

                 'gta6-launch-intermediate': {
      title:   'GTA 6: The Biggest Entertainment Launch Ever',
      level:   'Intermediate',
      grammar: 'so / such … that; countable and uncountable nouns (much/many, less/fewer, information, news)',
      vocab: [
        { word:'launch',      definition:'The moment a new product goes on sale for the first time.' },
        { word:'release',     definition:'To make a game, film or product available to the public.' },
        { word:'revenue',     definition:'All the money a company earns from sales, before costs.' },
        { word:'gross',       definition:'The total amount before costs. A “highest-grossing” film earns the most money.' },
        { word:'instalment',  definition:'One part of a series. (Also: one payment in a payment plan.)' },
        { word:'franchise',   definition:'A big brand with many games, films or products.' },
        { word:'predecessor', definition:'The person or thing that came before.' },
        { word:'delay',       definition:'To make something happen later than planned.' },
        { word:'surge',       definition:'A sudden, big increase.' },
        { word:'peak',        definition:'To reach the highest point.' },
        { word:'hail',        definition:'To praise something as great.' },
        { word:'approve',     definition:'To officially say yes to something.' },
        { word:'estimate',    definition:'A careful guess about a number. Not an exact figure!' },
        { word:'pre-sell',    definition:'To sell something before it is released.' },
        { word:'perk',        definition:'A small extra benefit or bonus.' },
        { word:'smash',       definition:'To break something completely. “Smash a record” = beat it by a lot.' },
      ],
    },

                 'language-learning-age-of-ai-advanced': {
      title:   'Language Learning in the Age of AI',
      level:   'Advanced',
      grammar: 'Indirect questions (I wonder why employers need...); verb patterns: -ing or to + verb (keep learning, decide to shut down)',
      vocab: [
        { word:'converse',           definition:'To have a conversation; to talk with someone.' },
        { word:'outdated',           definition:'Too old to be useful or modern.' },
        { word:'niche',              definition:'A small, special area of interest with few people in it.' },
        { word:'in decline',         definition:'Getting smaller, weaker or less popular.' },
        { word:'advent',             definition:'The arrival of something important or new.' },
        { word:'sustainable',        definition:'Able to continue for a long time, with enough money, people or resources.' },
        { word:'workforce',          definition:'All the people who work for a company or in a country.' },
        { word:'employer',           definition:'A person or company that gives people jobs.' },
        { word:'transactional',      definition:'Only about a simple exchange, with no deeper feelings.' },
        { word:'imply',              definition:'To suggest something without saying it directly.' },
        { word:'shortcoming',        definition:'A weak point or flaw.' },
        { word:'bond',               definition:'A strong emotional connection between people.' },
        { word:'sense of belonging', definition:'The feeling that you are part of a group.' },
        { word:'antidote',           definition:'Something that helps fight a problem.' },
        { word:'get the job done',   definition:'To do the task well enough.' },
        { word:'shut down',          definition:'To close a business or school for good.' },
      ],
    },

                 'weekly-drop-issue-029': {
      title:   'The Weekly Drop - Issue 029 - Everything for a Pound… Until Now',
      level:   'All Levels',
      grammar: 'Present perfect (has gone, has traded); contrast connectors (although / despite); there is / there are and subject-verb agreement; will + base verb',
      vocab: [
        { word:'administration',      definition:'When a failing company is taken over by outside experts who try to save it or sell it.' },
        { word:'administrator',       definition:'An expert who takes control of a failing company to sell it or pay its debts.' },
        { word:'bidder',              definition:'A person or company that offers money to buy something.' },
        { word:'rescue deal',         definition:'A last-minute agreement that saves a company from failing.' },
        { word:'lender',              definition:'A bank or company that gives money and expects it back later.' },
        { word:'creditor',            definition:'A person or company that is owed money.' },
        { word:'solvent',             definition:'Having enough money to pay all your debts.' },
        { word:'redundancy',          definition:'Losing your job because the company no longer needs your position.' },
        { word:'turnaround',          definition:'A big change from bad results to good results.' },
        { word:'squeeze',             definition:'Put a business under pressure, for example with rising costs.' },
        { word:'supplier',            definition:'A company that sells goods or materials to another business.' },
        { word:'piecemeal',           definition:'A little at a time, in separate parts.' },
        { word:'break up',            definition:'To divide a company into smaller parts, often to sell them.' },
        { word:'high street',         definition:'The main shopping street of a British town.' },
        { word:'trade',               definition:'To do business, to sell goods or services (often under a name).' },
        { word:'hang in the balance', definition:'To be in a risky position; the result is not decided yet.' },
      ],
    },

                'weekly-drop-issue-030': {
      title:   'The Weekly Drop - Issue 030 - The Advent Calendar',
      level:   'All Levels',
      grammar: 'Prepositions of time (on Christmas Day, at Christmas); much / many / some; used to vs be used to; unless and provided that',
      vocab: [
        { word:'wealthy', definition:'Having a lot of money.' },
        { word:'at Christmas', definition:'During the Christmas period.' },
        { word:'mulled wine', definition:'Warm red wine with spices, drunk in winter.' },
        { word:'put up', definition:'To fix something in place, such as a tree or lights.' },
        { word:'Father Christmas', definition:'The British name for Santa Claus.' },
        { word:'snowed under', definition:'Having far too much work to do.' },
        { word:'icing on the cake', definition:'A nice extra on top of something already good.' },
        { word:'bank holiday', definition:'A public holiday in the UK, when banks and most offices are closed.' },
        { word:'deductible', definition:'Can be subtracted from your taxable profit.' },
        { word:'stuffed', definition:'Very full after eating a lot.' },
        { word:'sleet', definition:'Rain and snow falling together.' },
        { word:'helping', definition:'One portion of food on your plate.' },
        { word:'make small talk', definition:'To chat about easy, light topics.' },
        { word:'skyline', definition:'The shape of a city’s buildings against the sky.' },
        { word:'used to', definition:'Something you did regularly in the past but not now.' },
        { word:'on behalf of', definition:'Representing someone else; speaking for them.' },
        { word:'an arm and a leg', definition:'A very high price.' },
        { word:'stocking filler', definition:'A small, cheap present that fits in a Christmas stocking.' },
        { word:'out of office', definition:'An automatic email reply when you are away.' },
        { word:'regift', definition:'To give an unwanted present to someone else.' },
        { word:'pro rata', definition:'In proportion: a fair part of the full amount.' },
        { word:'carry forward', definition:'To move an amount to the next period.' },
        { word:'resolution', definition:'A firm promise to yourself; also a formal decision of a group.' },
        { word:'wrap up', definition:'To finish something; also to cover a present in paper.' },
      ],
    },

                 'weekly-drop-issue-031': {
      title:   'The Weekly Drop - Issue 031 - Keep Your Head',
      level:   'All Levels',
      grammar: 'Modal verbs (can, could, should, must); both … and, neither … nor, either … or',
      vocab: [
        { word:'keep your head',   definition:'Stay calm when everybody else panics.' },
        { word:'make allowances',  definition:'Accept that someone has a reason for acting badly, and be patient with them.' },
        { word:'impostor',         definition:'Someone or something that pretends to be real.' },
        { word:'knave',            definition:'A dishonest man, a trickster (old word).' },
        { word:'twisted',          definition:'Changed so that it means something different.' },
        { word:'stoop',            definition:'Bend your body down. Also: lower yourself to do something bad.' },
        { word:'sinew',            definition:'A strong cord in the body that joins muscle to bone. Also: physical strength.' },
        { word:'hold on',          definition:'Keep going and do not give up.' },
        { word:'the common touch', definition:'The skill of staying friendly and normal with ordinary people, even if you are rich or famous.' },
        { word:'foe',              definition:'An enemy.' },
        { word:'unforgiving',      definition:'Hard. Showing no mercy and giving no second chances.' },
        { word:'Cockney',          definition:'A traditional working-class Londoner, or the way they speak.' },
      ],
    },

                  'weekly-drop-issue-032': {
      title:   'The Weekly Drop - Issue 032 - On Set with Santa Arnold',
      level:   'All Levels',
      grammar: 'Relative clauses (who, which, whose); gerund vs infinitive (enjoy + -ing, decide + to, look forward to + -ing)',
      vocab: [
        { word:'festive',          definition:'Happy and ready for a celebration, like at Christmas.' },
        { word:'jolly',            definition:'Cheerful and happy, always laughing.' },
        { word:'naughty',          definition:'Behaving badly in a cheeky way. Mostly for children.' },
        { word:'stocking',         definition:'A long sock you hang up at Christmas to fill with small gifts.' },
        { word:'bauble',           definition:'A shiny ball you hang on a Christmas tree.' },
        { word:'tinsel',           definition:'Thin, shiny strings used to decorate a Christmas tree.' },
        { word:'sleigh',           definition:'A vehicle pulled over snow, like Santa’s.' },
        { word:'reindeer',         definition:'A big deer from cold places. Reindeer pull Santa’s sleigh.' },
        { word:'chimney',          definition:'A tall pipe on a roof that lets smoke out.' },
        { word:'carol',            definition:'A traditional Christmas song.' },
        { word:'mulled wine',      definition:'Hot red wine with spices and sugar.' },
        { word:'Christmas Eve',    definition:'24 December: the day before Christmas Day.' },
        { word:'elf',              definition:'A small magic helper who makes Santa’s toys.' },
        { word:'fire',             definition:'To tell someone to leave their job.' },
        { word:'Christmas spirit', definition:'The happy, kind feeling at Christmas time.' },
        { word:'ultimate',         definition:'The best or most perfect of its kind.' },
      ],
    },

  };
/* EFCD-AUTO-START */
/* EFCD-AUTO-END */
  /* ─── SUPABASE CLIENT ───────────────────────────────────────── */
  async function getSB () {
    let attempts = 0;
    while (!window.supabase && attempts < 30) {
      await new Promise(r => setTimeout(r, 100));
      attempts++;
    }
    if (!window.supabase) return null;
    return window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
      global: { headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + SUPABASE_KEY } }
    });
  }

  function hour ()      { return new Date().getHours(); }
  function dayOfWeek () { return new Date().getDay(); }

  /* ─── MOMENT REWARDS ────────────────────────────────────────── */
  const MOMENT_REWARDS = [
    { id:'dawn_patrol',      test: () => hour() >= 5 && hour() < 7,              emoji:'🌅', title:'Dawn Patrol!',        msg:'Before 7am and already doing English lessons. That is extraordinary.',                                      color:'#FF9600', shadow:'#D97800' },
    { id:'early_bird',       test: () => hour() >= 7 && hour() < 9,              emoji:'🐦', title:'Early Bird!',          msg:'Lesson done before 9am. You chose English over scrolling. That is the difference.',                        color:'#FFC800', shadow:'#E5B400' },
    { id:'morning_hero',     test: () => hour() >= 9 && hour() < 12,             emoji:'☀️', title:'Morning Hero!',        msg:'Productive morning energy. Sharp mind, sharp English.',                                                     color:'#1CB0F6', shadow:'#1899D6' },
    { id:'lunchtime_legend', test: () => hour() >= 12 && hour() < 14,            emoji:'🥪', title:'Lunchtime Legend!',    msg:'You used your lunch break to learn English. Lunchtime Legend is not a title we hand out lightly.',           color:'#FF9600', shadow:'#D97800' },
    { id:'afternoon_cool',   test: () => hour() >= 14 && hour() < 17,            emoji:'😎', title:'Afternoon Cool Dude!', msg:'The afternoon slump is real. Scientists confirmed it. You ignored it completely.',                          color:'#58CC02', shadow:'#58A700' },
    { id:'golden_hour',      test: () => hour() >= 17 && hour() < 20,            emoji:'🌅', title:'Golden Hour!',         msg:'End of the working day and you still found energy for a lesson.',                                           color:'#CE82FF', shadow:'#A559D9' },
    { id:'night_owl',        test: () => hour() >= 20 && hour() < 23,            emoji:'🦉', title:'Night Owl!',           msg:'It is evening, most people have switched off, and here you are.',                                           color:'#4B4B8F', shadow:'#2E2E6B' },
    { id:'midnight_scholar', test: () => hour() >= 23 || hour() < 5,             emoji:'🌙', title:'Midnight Scholar!',    msg:'It is the middle of the night and you just finished an English lesson. Respect.',                           color:'#1a2e5a', shadow:'#0d1a3a' },
    { id:'monday_crusher',   test: () => dayOfWeek() === 1,                       emoji:'💪', title:'Monday Crusher!',      msg:'Monday. The hardest day. You did a lesson anyway.',                                                          color:'#1CB0F6', shadow:'#1899D6' },
    { id:'friday_legend',    test: () => dayOfWeek() === 5,                       emoji:'🎉', title:'Friday Legend!',       msg:'It is Friday and instead of winding down you did an English lesson.',                                        color:'#CE82FF', shadow:'#A559D9' },
    { id:'weekend_warrior',  test: () => dayOfWeek() === 0 || dayOfWeek() === 6, emoji:'🎮', title:'Weekend Warrior!',     msg:'The weekend. Most people are resting. You are learning.',                                                   color:'#2BDECC', shadow:'#1FBFAF' },
    { id:'perfectionist',    test: (d) => d.perfectScore === true,                emoji:'💯', title:'Perfectionist!',       msg:'Every. Single. Answer. Correct. That is not luck — that is knowing your stuff.',                           color:'#58CC02', shadow:'#58A700' },
    { id:'hot_streak',       test: (d) => d.bestCombo >= 10,                      emoji:'🔥', title:'On Fire!',             msg:'10 correct in a row. Your brain was in a different gear today.',                                            color:'#FF4B4B', shadow:'#EA2B2B' },
    { id:'speed_learner',    test: (d) => d.completionTime && d.completionTime < 300, emoji:'⚡', title:'Speed Learner!',   msg:'That was fast. Either you knew everything or you are just built different.',                               color:'#FFC800', shadow:'#E5B400' },
    { id:'lesson_complete',  test: () => true,                                    emoji:'🌟', title:'Lesson Complete!',     msg:'Another lesson done. Every lesson is a tiny version of you becoming a better version of you.',              color:'#58CC02', shadow:'#58A700' },
  ];

  function fireReward (lessonData) {
    const reward = MOMENT_REWARDS.find(r => r.test(lessonData));
    if (!reward) return;
    let msg = reward.msg;
    if (reward.id === 'hot_streak' && lessonData.bestCombo) {
      msg = `${lessonData.bestCombo} correct in a row. Your brain was in a different gear today.`;
    }
    setTimeout(() => {
      if (window.EFCD_FX?.milestone) {
        window.EFCD_FX.milestone(reward.emoji, reward.title, msg, reward.color, reward.shadow);
        window.EFCD_FX.confetti();
      } else {
        _fallbackOverlay(reward, msg);
      }
    }, 800);
  }

  function _fallbackOverlay (reward, msg) {
    const overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;font-family:Nunito,system-ui,sans-serif;';
    overlay.innerHTML = `
      <div style="background:#fff;border-radius:24px;padding:36px 28px;max-width:380px;width:100%;text-align:center;border:3px solid ${reward.color};border-bottom:8px solid ${reward.shadow};">
        <div style="font-size:72px;line-height:1;margin-bottom:12px">${reward.emoji}</div>
        <div style="font-size:26px;font-weight:900;color:${reward.shadow};margin-bottom:10px">${reward.title}</div>
        <div style="font-size:14px;font-weight:700;color:#4B4B4B;line-height:1.6;margin-bottom:24px">${msg}</div>
        <button style="width:100%;padding:14px;background:${reward.color};color:#fff;border:none;border-radius:16px;font-size:16px;font-weight:900;cursor:pointer;font-family:inherit;" onclick="this.closest('div[style]').parentElement.remove()">Keep going! 🚀</button>
      </div>`;
    document.body.appendChild(overlay);
    overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
    setTimeout(() => overlay.remove(), 5000);
  }

  /* ─── CLASS BRIDGE ──────────────────────────────────────────── */
  async function submitToClass (lessonData) {
    const classId    = localStorage.getItem('efcd_class_id');
    const presentRaw = localStorage.getItem('efcd_present_names');
    if (!classId) return null;

    const client = await getSB();
    if (!client) return null;

    try {
            // Always use this class's CURRENT open session (never a stale stored id)
      const { data: sessions } = await client
        .from('efcd_sessions')
        .select('id, started_at')
        .eq('class_id', classId)
        .is('ended_at', null)
        .order('started_at', { ascending: false })
        .limit(1);
      const sessionId = sessions?.[0]?.id;
      const startedAt = sessions?.[0]?.started_at;
      const ageHours  = startedAt ? (Date.now() - new Date(startedAt).getTime()) / 3600000 : 999;
      if (!sessionId || ageHours > 14) {
        console.warn('EFCD: no fresh open session for', classId, '- nothing saved');
        localStorage.removeItem('efcd_class_id');
        localStorage.removeItem('efcd_session_id');
        localStorage.removeItem('efcd_present_names');
        return null;
      }
      localStorage.setItem('efcd_session_id', sessionId);

      // Get class details
      const { data: classes } = await client
        .from('efcd_classes')
        .select('id, name, team_name')
        .eq('id', classId)
        .limit(1);
      const cls = classes?.[0];
      if (!cls) return null;

      const displayName  = cls.team_name || cls.name;
      const presentNames = JSON.parse(presentRaw || '[]').filter(n => n !== 'the class');
      const xp           = lessonData.xp || 0;

      // Insert score
      await client.from('efcd_scores').insert({
        student_id:   'class_' + classId,
        student_name: displayName,
        class_id:     classId,
        session_id:   sessionId,
        correct:      lessonData.correctAnswers || 0,
        answered:     lessonData.totalAnswers   || 0,
        xp:           xp,
        date:         new Date().toISOString().split('T')[0],
      });

           // Award lesson badge (present students; falls back to the whole class so the trophy is never lost)
      const badgeKey = 'lesson_' + (lessonData.lessonId || 'complete');
      const { data: students } = await client
        .from('efcd_students')
        .select('id, name')
        .eq('class_id', classId);
      let present = (students || []).filter(s => presentNames.includes(s.name));
      if (!present.length) present = students || [];
      const { data: haveBadge } = await client
        .from('efcd_badges')
        .select('student_id')
        .eq('class_id', classId)
        .eq('badge_key', badgeKey);
      const hasIt   = new Set((haveBadge || []).map(b => b.student_id));
      const toAward = present.filter(s => !hasIt.has(s.id));
      if (toAward.length) {
        const { error: badgeErr } = await client.from('efcd_badges').insert(
          toAward.map(s => ({
            student_id:   s.id,
            student_name: s.name,
            class_id:     classId,
            badge_key:    badgeKey,
            badge_emoji:  lessonData.badgeIcon || '🏅',
            badge_label:  lessonData.badgeName || 'Lesson Complete',
            is_manual:    false,
            session_id:   sessionId,
          }))
        );
        if (badgeErr) console.warn('EFCD badge insert failed:', badgeErr.message);
      }

      // ── VOCAB SAVE ────────────────────────────────────────────
      const lessonId      = lessonData.lessonId || '';
      const registryEntry = LESSON_VOCAB_REGISTRY[lessonId] || null;
      const vocabToSave = registryEntry?.vocab?.length
        ? registryEntry.vocab
        : (lessonData.vocabulary || []);

            if (vocabToSave.length > 0) {
        const { data: haveVocab } = await client
          .from('efcd_lesson_vocab')
          .select('id')
          .eq('class_id', classId)
          .eq('lesson_id', lessonId)
          .limit(1);
        if (!haveVocab?.length) {
          const { error: vocabErr } = await client.from('efcd_lesson_vocab').insert({
            class_id:      classId,
            session_id:    sessionId,
            lesson_id:     lessonId,
            lesson_title:  lessonData.lessonTitle  || registryEntry?.title   || '',
            lesson_level:  lessonData.lessonLevel  || registryEntry?.level   || '',
            vocab:         vocabToSave,
            grammar_focus: lessonData.grammarFocus || registryEntry?.grammar || null,
            completed_at:  new Date().toISOString(),
          });
          if (vocabErr) console.warn('EFCD vocab save failed:', vocabErr.message);
        }
      }

      // ── AUTO-ACTIVATE CLASS SRS ───────────────────────────────
      // When a class completes a lesson for the first time, populate
      // efcd_srs_class_items so the teacher can run a group SRS
      // review session the next time the class meets.
      //
      // Requires on the lesson page (in this order):
      //   <script src="/srs-engine.js"></script>
      //   <script src="/xp.js"></script>
      //   <script src="/lesson-data-registry.js"></script>
      //   <script src="/lesson-completion-rewards.js"></script>
      try {
        if (window.EFCD_SRS && lessonId) {
          const reg = window.LESSON_DATA_REGISTRY?.[lessonId];
          if (reg) {
            const srsItems = window.EFCD_SRS.ITEMS.extract(reg, lessonId);

            if (srsItems.length > 0) {
              // Only activate once — check if already exists
              const { data: existing } = await client
                .from('efcd_srs_class_items')
                .select('id')
                .eq('class_id', classId)
                .eq('lesson_id', lessonId)
                .limit(1);

              if (!existing?.length) {
                // Schedule first review for tomorrow
                const tomorrow = new Date();
                tomorrow.setDate(tomorrow.getDate() + 1);
                const firstReview = tomorrow.toISOString().split('T')[0];

                await client.from('efcd_srs_class_items').insert(
                  srsItems.map(item => ({
                    class_id:        classId,
                    lesson_id:       lessonId,
                    item_key:        item.key,
                    item_type:       item.type,
                    status:          'active',
                    interval_days:   1,
                    ease_factor:     2.5,
                    review_count:    0,
                    next_review_at:  firstReview,
                    created_at:      new Date().toISOString(),
                  }))
                );

                console.log(`🧠 Class SRS activated — ${classId} — ${lessonId} — ${srsItems.length} items, first review ${firstReview}`);
              }
            }
          }
        }
      } catch (srsErr) {
        // Non-fatal — lesson completion still succeeds if SRS fails
        console.warn('Class SRS auto-activate error:', srsErr.message);
      }
      // ── END AUTO-ACTIVATE CLASS SRS ───────────────────────────

      console.log('✅ EFCD v3.0: submitted for', displayName,
        '— correct:', lessonData.correctAnswers,
        '— XP:', xp,
        '— vocab words:', vocabToSave.length);

      return {
        inClass:     true,
        displayName,
        presentNames,
        xp,
        correct:     lessonData.correctAnswers || 0,
        submitted:   true,
      };

    } catch (err) {
      console.warn('EFCD Class Bridge error:', err.message);
      return null;
    }
  }

  /* ─── SESSION VALIDATOR ─────────────────────────────────────── */
  async function validateClassSession (pillElementId) {
    const classId = localStorage.getItem('efcd_class_id');
    if (!classId) return { wasActive: false, cleared: false };
    try {
      const client = await getSB();
      if (!client) return { wasActive: false, cleared: false };
      const { data } = await client
        .from('efcd_classes')
        .select('is_active')
        .eq('id', classId)
        .single();
      if (!data || !data.is_active) {
        localStorage.removeItem('efcd_class_id');
        localStorage.removeItem('efcd_session_id');
        localStorage.removeItem('efcd_present_names');
        if (pillElementId) {
          const pill = document.getElementById(pillElementId);
          if (pill) pill.classList.remove('show');
        }
        return { wasActive: false, cleared: true };
      }
      return { wasActive: true, cleared: false };
    } catch (e) {
      return { wasActive: false, cleared: false };
    }
  }

  /* ─── PUBLIC API ─────────────────────────────────────────────── */
  async function onLessonComplete (lessonData) {
    fireReward(lessonData);
    const classResult = await submitToClass(lessonData);

    // Award XP to logged-in individual user
    if (window.EFCD_XP) {
      try {
        await window.EFCD_XP.onLessonComplete({
          lessonId:       lessonData.lessonId       || '',
          correctAnswers: lessonData.correctAnswers  || 0,
          totalAnswers:   lessonData.totalAnswers    || 0,
        });
      } catch(e) {
        console.warn('XP award error:', e.message);
      }
    }

    return classResult;
  }

  window.EFCD_Rewards = {
    onLessonComplete,
    fireReward,
    submitToClass,
    validateClassSession,
    LESSON_VOCAB_REGISTRY,
  };

  console.log('🎉 EFCD Rewards v3.0 loaded — class SRS auto-activate enabled');

})();
