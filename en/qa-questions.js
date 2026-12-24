// Тест по квалитативна анализа (прашања 1–17 од завршниот тест; 18 и 19 не се вклучени).
// mc: понудени одговори, answer = број на точниот (почнува од 0).
// scheme (15): шемата е во qa-scheme.js; dnd (16): повлекување на катјони; fill (17): пишување одговор.

const QA_QUESTIONS = [
  {
    "type": "mc",
    "n": 1,
    "q": "When (NH₄)₂S(aq) is added to a solution containing AgNO₃, Pb(NO₃)₂, Hg(NO₃)₂, Al(NO₃)₃, Ba(NO₃)₂ and Mg(NO₃)₂, a precipitate of the following forms:",
    "options": [
      "AgS, PbS, HgS, Al₂S₃, BaS₂, MgS",
      "AgS, PbS, HgS",
      "PbS and HgS",
      "AgS, PbS, HgS, Al₂S₃"
    ],
    "answer": 3
  },
  {
    "type": "mc",
    "n": 2,
    "q": "What colour will the solution be when equal volumes of CoCl₂ and Zn(NO₃)₂ solutions of the same concentration are mixed?",
    "options": [
      "Light pink",
      "Colourless",
      "Light blue",
      "They do not mix; CoCl₂ is an insoluble solid"
    ],
    "answer": 0
  },
  {
    "type": "mc",
    "n": 3,
    "q": "In which of the following combinations are all the compounds soluble in water?",
    "options": [
      "NH₄Cl, PbCl₂, CdCl₂, AgNO₃",
      "Mn(NO₃)₂, BaCO₃, CaCl₂, CuSO₄",
      "Sr(NO₃)₂, SrCl₂, SrBr₂, SrSO₄",
      "ZnSO₄, MnCl₂, NaBr, K₂CO₃"
    ],
    "answer": 3
  },
  {
    "type": "mc",
    "n": 4,
    "q": "In which of the following combinations are the flame test colours given correctly:",
    "options": [
      "Ba(NO₃)₃ – green, CuSO₄ – green, LiCl – red",
      "Ba(NO₃)₃ – green, KCl – red, KI – violet",
      "LiCl – red, NaCl – yellow, Sr(NO₃)₂ – green",
      "FeCl₃ – yellow, NaCl – yellow, CoCl₂ – red"
    ],
    "answer": 0
  },
  {
    "type": "mc",
    "n": 5,
    "q": "Which is not true of Cd(NO₃)₂:",
    "options": [
      "When its solution reacts with H₂S, a black precipitate forms.",
      "When its solution reacts with FeSO₄ and concentrated H₂SO₄, a brown ring forms.",
      "It dissolves easily in deionised water.",
      "When its solution reacts with BaCl₂, no precipitate forms"
    ],
    "answer": 0
  },
  {
    "type": "mc",
    "n": 6,
    "q": "A white precipitate with HCl(aq) is formed by:",
    "options": [
      "ZnSO₄",
      "Hg(NO₃)₂",
      "Pb(NO₃)₂",
      "AgCl"
    ],
    "answer": 2
  },
  {
    "type": "mc",
    "n": 7,
    "q": "Which combinations of solutions give a black / dark brown precipitate when mixed?\nI – Ni(NO₃)₂ and (NH₄)₂S; II – NiCl₂ and NaOH;\nIII – MnCl₂ and (NH₄)₂S; IV – Hg₂(NO₃)₂ and NaOH",
    "options": [
      "I, III and IV",
      "II and IV",
      "I and IV",
      "I, II and IV"
    ],
    "answer": 2
  },
  {
    "type": "mc",
    "n": 8,
    "q": "Which of the following salts releases a colourless gas when it reacts with HCl?",
    "options": [
      "PbSO₄",
      "KBr",
      "CaCO₃",
      "LiNO₃"
    ],
    "answer": 2
  },
  {
    "type": "mc",
    "n": 9,
    "q": "Which cations can be separated just by reaction with NH₄OH?",
    "options": [
      "Zn²⁺, Pb²⁺",
      "Al³⁺, K⁺",
      "Al³⁺, Pb²⁺",
      "Fe³⁺, Cr³⁺"
    ],
    "answer": 1
  },
  {
    "type": "mc",
    "n": 10,
    "q": "Which of the following anions can be separated by reaction with BaCl₂ in acidic medium?",
    "options": [
      "Cl⁻, Br⁻",
      "CO₃²⁻, SO₄²⁻",
      "NO₃⁻, I⁻",
      "NO₂⁻, NO₃⁻"
    ],
    "answer": 1
  },
  {
    "type": "mc",
    "n": 11,
    "q": "An unlabelled bottle contains a colourless solution. When NaOH(aq) is added, a white precipitate forms which dissolves in excess reagent. No change is observed on adding AgNO₃, while adding BaCl₂ gives a white precipitate that does not dissolve in HCl(aq). The unknown solution is:",
    "options": [
      "AlCl₃(aq)",
      "PbCO₃(aq)",
      "ZnSO₄(aq)",
      "Ca₃(PO₄)₂(aq)"
    ],
    "answer": 2
  },
  {
    "type": "mc",
    "n": 12,
    "q": "An aqueous solution of an unknown compound was analysed:\n- With Na₃[Co(NO₂)₆] a yellow precipitate forms.\n- With K₂[HgI₄] in basic medium no change is observed.\n- When CHCl₃, chlorine water and H₂SO₄ are added, the chloroform layer turns violet.\nWhich compound is it?",
    "options": [
      "CaI₂",
      "NH₄I",
      "NaBr",
      "KI"
    ],
    "answer": 3
  },
  {
    "type": "mc",
    "n": 13,
    "q": "When NH₄OH(aq) is added to a solution containing Cu²⁺, a dark blue colour appears due to the formation of:",
    "options": [
      "Cu(OH)₂",
      "[Cu(NH₃)₄]²⁺",
      "CuO",
      "CuH₂"
    ],
    "answer": 1
  },
  {
    "type": "mc",
    "n": 14,
    "q": "KI(aq) is added to a solution containing Ag⁺, Pb²⁺, Hg²⁺, Ni²⁺ and Ba²⁺ until precipitation is complete. After centrifugation and separation, what will be in the precipitate and what in the solution?",
    "options": [
      "Precipitate: AgI, PbI₂, HgI₂; Centrifugate: Ni²⁺, Ba²⁺",
      "Precipitate: Ag⁺, Pb²⁺, Hg²⁺; Centrifugate: Ni²⁺, Ba²⁺",
      "Precipitate: Ag⁺, Pb²⁺; Centrifugate: Hg²⁺, Ni²⁺, Ba²⁺",
      "Precipitate: AgI, PbI₂; Centrifugate: Hg²⁺, Ni²⁺, Ba²⁺"
    ],
    "answer": 0
  },
  {
    "type": "scheme",
    "n": 15,
    "q": "A solution containing two compounds was analysed. The analysis identified the cations K1 and K2 and the anion A1. The results are given in the scheme below.",
    "imgAnswer": "qa-scheme-answer.png",
    "answer": "A) K1 = Pb²⁺, K2 = Al³⁺, A1 = NO₃⁻\nB) Formulas of the precipitates (see the picture): PbCl₂ (with HCl and with BaCl₂), PbI₂ (with KI), Pb(OH)₂ and Al(OH)₃ (with NaOH and with NH₄OH). In the last box (excess NH₄OH) the same two precipitates remain: Pb(OH)₂ and Al(OH)₃.\nC) NO"
  },
  {
    "type": "dnd",
    "n": 16,
    "q": "Classify the cations into the appropriate analytical group: drag each cation into its group.",
    "ions": [
      "Hg²⁺",
      "Bi³⁺",
      "Al³⁺",
      "Co²⁺",
      "Sr²⁺",
      "NH₄⁺",
      "Mg²⁺",
      "Hg₂²⁺",
      "Cu²⁺",
      "Mn²⁺"
    ],
    "groups": [
      [
        "Group I",
        [
          "Hg₂²⁺"
        ]
      ],
      [
        "Group II",
        [
          "Hg²⁺",
          "Bi³⁺",
          "Cu²⁺"
        ]
      ],
      [
        "Group III",
        [
          "Al³⁺"
        ]
      ],
      [
        "Group IV",
        [
          "Co²⁺",
          "Mn²⁺"
        ]
      ],
      [
        "Group V",
        [
          "Sr²⁺"
        ]
      ],
      [
        "Group VI",
        [
          "NH₄⁺",
          "Mg²⁺"
        ]
      ]
    ],
    "h2s": [
      "Hg₂²⁺",
      "Hg²⁺",
      "Bi³⁺",
      "Cu²⁺"
    ],
    "answer": "Group I: Hg₂²⁺\nGroup II: Hg²⁺, Bi³⁺, Cu²⁺\nGroup III: Al³⁺\nGroup IV: Co²⁺, Mn²⁺\nGroup V: Sr²⁺\nGroup VI: NH₄⁺, Mg²⁺\n\nPrecipitated by H₂S(aq) in acidic medium: Hg₂²⁺, Hg²⁺, Bi³⁺, Cu²⁺"
  },
  {
    "type": "fill",
    "n": 17,
    "q": "Identify the anion or substance in each of the following samples.",
    "parts": [
      {
        "text": "a) A sample of artificial fertiliser was dissolved in water and analysed to determine its qualitative composition. The results were:\n• AgNO₃ → yellow precipitate that dissolves in dilute HNO₃\n• (NH₄)₂MoO₄ in acidic medium → yellow precipitate on heating",
        "label": "The anion is:",
        "a": "PO₄³⁻"
      },
      {
        "text": "b) A sample was taken of a colourless aqueous solution from an industrial metal-treatment bath, used to prevent corrosion of steel pipes. The results were:\n• AgNO₃ → white precipitate that dissolves in dilute HNO₃\n• FeSO₄ + dilute H₂SO₄ → the solution turns brown\n• FeSO₄ + concentrated H₂SO₄ → the solution turns brown",
        "label": "The anion is:",
        "a": "NO₂⁻"
      },
      {
        "text": "c) A sample of a white solid taken from a street in winter was analysed. The results were:\n• AgNO₃ → white precipitate that does not dissolve in dilute HNO₃ but dissolves in NH₄OH\n• BaCl₂ → no reaction\n• Flame test → yellow colour",
        "label": "The substance is:",
        "a": "NaCl"
      }
    ],
    "answer": "a) The anion is: PO₄³⁻\nb) The anion is: NO₂⁻\nc) The substance is: NaCl"
  }
];
