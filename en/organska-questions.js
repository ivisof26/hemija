// Тест по органска хемија (23 прашања, 31 поен). Точниот одговор: mc → answer = број (почнува од 0),
// multi → answers = броеви, text → fields[].accept = клучни зборови (regex), answer = модел-одговор.
// points = поени за прашањето (ако го нема, е 1).

const TEST_QUESTIONS = [
  {
    "type": "mc",
    "n": 1,
    "q": "The picture shows apparatus for:",
    "options": [
      "Determining the melting point",
      "Reflux",
      "Distillation",
      "Recrystallisation"
    ],
    "answer": 2,
    "points": 1,
    "img": "../org-q1.jpg"
  },
  {
    "type": "mc",
    "n": 2,
    "q": "The picture shows apparatus for:",
    "options": [
      "Distillation",
      "Reflux",
      "Determining a melting point",
      "Recrystallisation"
    ],
    "answer": 1,
    "points": 1,
    "img": "../org-q2.png"
  },
  {
    "type": "mc",
    "n": 3,
    "q": "The picture shows:",
    "options": [
      "Erlenmeyer flask",
      "Measuring cylinder",
      "Round-bottom flask",
      "Condenser",
      "Round-bottom beaker",
      "Laboratory beaker"
    ],
    "answer": 2,
    "points": 1,
    "img": "../org-q3.jpg"
  },
  {
    "type": "mc",
    "n": 4,
    "q": "The equipment shown in the picture is used for:",
    "options": [
      "Recrystallisation",
      "Vacuum filtration",
      "Gravity filtration",
      "Distillation",
      "Pouring liquids"
    ],
    "answer": 1,
    "points": 1,
    "img": "../org-q4.jpg"
  },
  {
    "type": "text",
    "n": 5,
    "points": 2,
    "q": "What is the vessel shown in the picture called?",
    "img": "../org-q5.jpg",
    "fields": [
      {
        "label": "Answer:",
        "accept": [
          "Vacuum flask",
          "filter(ing)? flask",
          "b(u|ü|ue)chner",
        ]
      }
    ],
    "answer": "Vacuum flask (filtering flask, Büchner flask)"
  },
  {
    "type": "mc",
    "n": 6,
    "q": "The picture shows:",
    "options": [
      "Glass tubes",
      "Condensers",
      "Columns",
      "Capillaries",
      "Flasks"
    ],
    "answer": 1,
    "points": 1,
    "img": "../org-q6.jpg"
  },
  {
    "type": "mc",
    "n": 7,
    "q": "The picture shows:",
    "options": [
      "Column",
      "Double-bent tube",
      "Adapter",
      "Holder",
      "Clamp"
    ],
    "answer": 2,
    "points": 1,
    "img": "../org-q7.jpg"
  },
  {
    "type": "mc",
    "n": 8,
    "q": "The picture shows an item used for:",
    "options": [
      "Fluted filter paper, recrystallisation",
      "Fan, recrystallisation",
      "Cap, protection",
      "Filter, vacuum filtration"
    ],
    "answer": 0,
    "points": 1,
    "img": "../org-q8.jpg"
  },
  {
    "type": "mc",
    "n": 9,
    "q": "The picture shows:",
    "options": [
      "An ordinary funnel",
      "A funnel for vacuum filtration",
      "A funnel for recrystallisation",
      "A funnel for dissolving"
    ],
    "answer": 2,
    "points": 1,
    "img": "../org-q9.jpg"
  },
  {
    "type": "mc",
    "n": 10,
    "q": "Which of the capillaries in the picture is filled to a suitable height for determining the melting point?",
    "options": [
      "A or B",
      "C and D",
      "D",
      "All",
      "Cannot be determined"
    ],
    "answer": 0,
    "points": 1,
    "img": "../org-q10.jpg"
  },
  {
    "type": "mc",
    "n": 11,
    "q": "The melting point of a pure compound is 110-111°C. You determine the melting point of a sample that you expect to contain this compound and record 107-111°C. This means that:",
    "options": [
      "The sample probably contains impurities.",
      "The sample is pure, because the upper limit of the melting range matches the expected value.",
      "The sample is pure.",
      "The sample is certainly not that compound."
    ],
    "answer": 0,
    "points": 1
  },
  {
    "type": "mc",
    "n": 12,
    "q": "You determine the melting point of an unknown sample and record 81-82 °C. The compound is probably:",
    "options": [
      "Vanillin, and the sample is pure",
      "Vanillin, and the sample is impure",
      "Phenylacetic acid, and the sample is impure",
      "Vanillin or phenylacetic acid",
      "Phenylacetic acid, and the sample is pure"
    ],
    "answer": 0,
    "points": 1,
    "img": "org-q12.png"
  },
  {
    "type": "mc",
    "n": 13,
    "q": "Compound X is to be purified by recrystallisation. Its solubility in different solvents is given below:\nA) In solvent A: very soluble both hot and cold\nB) In solvent B: insoluble both hot and cold\nC) In solvent C: sparingly soluble cold, readily soluble hot\nD) In solvent D: moderately soluble both hot and cold\nWhich solvent should be chosen for recrystallisation?",
    "options": [
      "A",
      "B",
      "C",
      "D"
    ],
    "answer": 2,
    "points": 1
  },
  {
    "type": "text",
    "n": 14,
    "points": 2,
    "q": "The item in the picture is called ___________ and is used for ___________",
    "img": "../org-q14.jpg",
    "fields": [
      {
        "label": "It is called:",
        "accept": [
          "separat(ing|ory) funnel",
        ]
      },
      {
        "label": "It is used for:",
        "accept": [
          "extract",
          "separating",
          "separation",
          "separate",
          "partition",
          "liquid-liquid extraction"
        ]
      }
    ],
    "answer": "Separating funnel, used for liquid-liquid extraction (separating two immiscible liquids)"
  },
  {
    "type": "mc",
    "n": 15,
    "q": "Which of the following solvents can be used for liquid-liquid extraction of a compound from water?",
    "options": [
      "Ethanol",
      "Methanol",
      "Hexane",
      "All"
    ],
    "answer": 2,
    "points": 1
  },
  {
    "type": "mc",
    "n": 16,
    "q": "After extracting an organic compound from water with diethyl ether and separating the layers, sodium sulfate is added to the diethyl ether layer containing the compound. What is the role of sodium sulfate?",
    "options": [
      "To separate the layers better",
      "Drying agent",
      "Decolourising",
      "To remove impurities of other compounds"
    ],
    "answer": 1,
    "points": 1
  },
  {
    "type": "mc",
    "n": 17,
    "q": "A mixture of methanol and water can be separated by:",
    "options": [
      "Recrystallisation",
      "Decantation (simply pouring off the methanol layer)",
      "Filtration",
      "Distillation"
    ],
    "answer": 3,
    "points": 1
  },
  {
    "type": "mc",
    "n": 18,
    "q": "How would you distinguish between heptan-1-ol and heptane with a simple chemical test?",
    "options": [
      "Bromine addition",
      "Oxidation with chromic acid",
      "Reaction with 2,4-dinitrophenylhydrazine",
      "Silver mirror reaction"
    ],
    "answer": 1,
    "points": 1
  },
  {
    "type": "mc",
    "n": 19,
    "q": "How would you distinguish between acetone and propanal with a simple chemical test?",
    "options": [
      "Reaction with 2,4-dinitrophenylhydrazine",
      "Silver mirror reaction",
      "Iodoform test",
      "All of these",
      "Silver mirror reaction or iodoform test"
    ],
    "answer": 4,
    "points": 1
  },
  {
    "type": "multi",
    "n": 20,
    "points": 3,
    "q": "Which of the following compounds will react on oxidation with chromic acid:",
    "options": [
      "ethanol",
      "propan-1-ol",
      "tert-butyl alcohol",
      "propanal",
      "propan-2-one"
    ],
    "answers": [
      0,
      1,
      3
    ],
    "answer": "Correct: ethanol, propan-1-ol and propanal"
  },
  {
    "type": "multi",
    "n": 21,
    "points": 5,
    "q": "Which of the following compounds will give an orange precipitate with 2,4-dinitrophenylhydrazine?",
    "options": [
      "propanal",
      "butanal",
      "benzaldehyde",
      "pentan-3-one",
      "cycloheptanone",
      "propene",
      "butane",
      "ethanol"
    ],
    "answers": [
      0,
      1,
      2,
      3,
      4
    ],
    "answer": "Correct: propanal, butanal, benzaldehyde, pentan-3-one and cycloheptanone (aldehydes and ketones)"
  },
  {
    "type": "mc",
    "n": 22,
    "q": "Bromine will be decolourised in the test tube containing:",
    "options": [
      "Octanol",
      "Octane",
      "Oct-1-ene",
      "Butanal",
      "Octanoic acid"
    ],
    "answer": 2,
    "points": 1
  },
  {
    "type": "mc",
    "n": 23,
    "q": "Which of the following compounds will react fastest in the Lucas test?",
    "options": [
      "2-methylbutan-2-ol",
      "methanol",
      "hexane",
      "octanal"
    ],
    "answer": 0,
    "points": 1
  }
];
