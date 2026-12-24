// Овде ги додаваш прашањата. Секое прашање е еден блок { ... }.
// answer = бројот на точниот одговор (почнува од 0).
// Не заборавај запирка по секој блок!
// Во секоја игра се избираат 10 случајни прашања од овој список (види quiz.js).

const QUESTIONS = [
  {
    question: "What is the chemical formula of water?",
    options: ["CO₂", "H₂O", "O₂", "H₂O₂"],
    answer: 1,
    explain: "A water molecule consists of two hydrogen atoms and one oxygen atom."
  },
  {
    question: "What is the chemical symbol for gold?",
    options: ["Ag", "Gd", "Au", "Go"],
    answer: 2,
    explain: "Au comes from the Latin word “aurum”. Ag is the symbol for silver."
  },
  {
    question: "How many protons does a carbon atom have?",
    options: ["4", "6", "8", "12"],
    answer: 1,
    explain: "The atomic number of carbon is 6, which means 6 protons."
  },
  {
    question: "What is the pH of a neutral solution at room temperature?",
    options: ["0", "1", "7", "14"],
    answer: 2,
    explain: "pH 7 is neutral (pure water). Below 7 is acidic, above 7 is basic."
  },
  {
    question: "What type of chemical bond is found in sodium chloride (NaCl)?",
    options: ["Ionic", "Covalent", "Metallic", "Hydrogen"],
    answer: 0,
    explain: "Sodium transfers its electron to chlorine, forming ions that attract each other."
  },
  {
    question: "Which gas is the most abundant in air?",
    options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
    answer: 1,
    explain: "Air contains about 78% nitrogen and about 21% oxygen."
  },
  {
    question: "What is the chemical symbol for sodium?",
    options: ["Ne", "N", "Na", "Nt"],
    answer: 2,
    explain: "Na comes from the Latin word “natrium”. N is nitrogen and Ne is neon."
  },
  {
    question: "What is the chemical symbol for potassium?",
    options: ["K", "Ka", "Kl", "Ca"],
    answer: 0,
    explain: "K comes from the Latin word “kalium”. Ca is calcium."
  },
  {
    question: "What is the chemical symbol for iron?",
    options: ["F", "Ir", "Fe", "Fo"],
    answer: 2,
    explain: "Fe comes from the Latin word “ferrum”. F is fluorine."
  },
  {
    question: "What is the chemical symbol for mercury?",
    options: ["Mg", "Hg", "Zn", "Hm"],
    answer: 1,
    explain: "Hg comes from the Latin word “hydrargyrum”."
  },
  {
    question: "What is the chemical symbol for lead?",
    options: ["Ol", "Pl", "Pt", "Pb"],
    answer: 3,
    explain: "Pb comes from the Latin word “plumbum”. Pt is platinum."
  },
  {
    question: "What is the chemical formula of carbon dioxide?",
    options: ["CO", "CO₂", "C₂O", "C₂O₂"],
    answer: 1,
    explain: "A carbon dioxide molecule has one carbon atom and two oxygen atoms."
  },
  {
    question: "What is the chemical formula of ammonia?",
    options: ["NH₄", "N₂H", "NH₃", "HN₃"],
    answer: 2,
    explain: "An ammonia molecule consists of one nitrogen atom and three hydrogen atoms."
  },
  {
    question: "How many atoms in total are there in one molecule of sulfuric acid, H₂SO₄?",
    options: ["4", "6", "7", "8"],
    answer: 2,
    explain: "2 hydrogen atoms + 1 sulfur atom + 4 oxygen atoms = 7 atoms."
  },
  {
    question: "What is the formula of sodium hydroxide?",
    options: ["NaCl", "NaOH", "KOH", "Na₂O"],
    answer: 1,
    explain: "Sodium hydroxide (NaOH) is a strong base, also known as caustic soda."
  },
  {
    question: "What is the formula of sulfuric acid?",
    options: ["H₂SO₄", "H₂SO₃", "H₂S", "HSO₄"],
    answer: 0,
    explain: "Sulfuric acid is H₂SO₄. H₂SO₃ is sulfurous acid and H₂S is hydrogen sulfide."
  },
  {
    question: "Which particle in the atom has a positive charge?",
    options: ["Electron", "Neutron", "Proton", "Photon"],
    answer: 2,
    explain: "Protons are positive, electrons are negative and neutrons have no charge."
  },
  {
    question: "Which particle in the atom has no electric charge?",
    options: ["Proton", "Electron", "Ion", "Neutron"],
    answer: 3,
    explain: "Neutrons are electrically neutral and together with protons make up the nucleus."
  },
  {
    question: "How many electrons does a neutral oxygen atom have (atomic number 8)?",
    options: ["2", "6", "8", "16"],
    answer: 2,
    explain: "In a neutral atom the number of electrons equals the number of protons, which is the atomic number."
  },
  {
    question: "The atomic number of an element is equal to the number of:",
    options: ["neutrons", "protons", "nucleons", "valence electrons"],
    answer: 1,
    explain: "The atomic number is the number of protons in the nucleus."
  },
  {
    question: "The mass number is the sum of the numbers of:",
    options: ["protons and electrons", "electrons and neutrons", "protons and neutrons", "neutrons and ions"],
    answer: 2,
    explain: "Mass number = number of protons + number of neutrons (nucleons)."
  },
  {
    question: "Atoms of the same element with different numbers of neutrons are:",
    options: ["isomers", "isotopes", "ions", "allotropes"],
    answer: 1,
    explain: "Isotopes have the same number of protons but different numbers of neutrons."
  },
  {
    question: "How many periods (horizontal rows) are there in the periodic table?",
    options: ["5", "7", "8", "18"],
    answer: 1,
    explain: "The periodic table has 7 periods and 18 groups."
  },
  {
    question: "How many groups (vertical columns) are there in the periodic table?",
    options: ["8", "10", "18", "32"],
    answer: 2,
    explain: "In the modern periodic table the groups are numbered from 1 to 18."
  },
  {
    question: "Which of the following elements are alkali metals?",
    options: ["Be, Mg, Ca", "Li, Na, K", "F, Cl, Br", "He, Ne, Ar"],
    answer: 1,
    explain: "The alkali metals are in group 1: lithium, sodium, potassium, rubidium, caesium and francium."
  },
  {
    question: "Which of the following elements is a halogen?",
    options: ["Sodium", "Argon", "Iron", "Chlorine"],
    answer: 3,
    explain: "The halogens are the group 17 elements: fluorine, chlorine, bromine, iodine and astatine."
  },
  {
    question: "Which elements are noble gases?",
    options: ["He, Ne, Ar", "N, O, F", "Li, Na, K", "C, Si, Ge"],
    answer: 0,
    explain: "The noble gases (group 18) are very unreactive because their outer electron shell is full."
  },
  {
    question: "How many valence electrons does carbon have?",
    options: ["2", "4", "6", "8"],
    answer: 1,
    explain: "Carbon is in group 14 and has 4 valence electrons."
  },
  {
    question: "What are the products of the neutralisation of an acid with a base?",
    options: ["A salt and water", "An oxide and hydrogen", "A new acid and base", "Only a gas"],
    answer: 0,
    explain: "For example: HCl + NaOH → NaCl + H₂O."
  },
  {
    question: "A solution has a pH below 7 (at room temperature). What is it?",
    options: ["Basic", "Neutral", "Acidic", "Salty"],
    answer: 2,
    explain: "A pH below 7 means the solution is acidic."
  },
  {
    question: "What colour is phenolphthalein in a basic solution?",
    options: ["Colourless", "Yellow", "Pink", "Blue"],
    answer: 2,
    explain: "Phenolphthalein is colourless in acidic and neutral media and turns pink in a basic medium."
  },
  {
    question: "How does blue litmus paper behave in an acidic solution?",
    options: ["It turns red", "It turns green", "It turns yellow", "It stays blue"],
    answer: 0,
    explain: "Litmus is an indicator: it is red in acid and blue in base."
  },
  {
    question: "Which acid is present in gastric juice?",
    options: ["Sulfuric", "Hydrochloric", "Nitric", "Acetic"],
    answer: 1,
    explain: "Gastric juice contains hydrochloric acid (HCl)."
  },
  {
    question: "What is the molar mass of water (Ar: H = 1, O = 16)?",
    options: ["16 g/mol", "17 g/mol", "18 g/mol", "20 g/mol"],
    answer: 2,
    explain: "M(H₂O) = 2·1 + 16 = 18 g/mol."
  },
  {
    question: "What is the molar mass of carbon dioxide (Ar: C = 12, O = 16)?",
    options: ["28 g/mol", "44 g/mol", "32 g/mol", "56 g/mol"],
    answer: 1,
    explain: "M(CO₂) = 12 + 2·16 = 44 g/mol."
  },
  {
    question: "The Avogadro constant (number of particles in one mole) is approximately:",
    options: ["6.022 · 10²⁰", "3,14 · 10²³", "6.022 · 10²³", "9,8 · 10²³"],
    answer: 2,
    explain: "One mole contains 6.022 · 10²³ particles."
  },
  {
    question: "In a chemical reaction the total mass of the reactants is ___ the total mass of the products.",
    options: ["greater than", "equal to", "less than", "twice as large as"],
    answer: 1,
    explain: "This is the law of conservation of mass (Lavoisier): mass is neither lost nor created."
  },
  {
    question: "Which of the following is a chemical change?",
    options: ["Melting ice", "Breaking glass", "Dissolving sugar", "'Rusting of iron"],
    answer: 3,
    explain: "During 'rusting a new substance (iron oxide) is formed, while the others are physical changes."
  },
  {
    question: "What does a catalyst do in a reaction?",
    options: ["Speeds it up without being consumed", "Is completely consumed", "Stops the reaction", "Decreases the mass of the products"],
    answer: 0,
    explain: "A catalyst lowers the activation energy and is unchanged after the reaction."
  },
  {
    question: "Oxidation is a process in which a particle:",
    options: ["gains electrons", "loses electrons", "gains neutrons", "loses protons"],
    answer: 1,
    explain: "Oxidation = loss of electrons, reduction = gain of electrons."
  },
  {
    question: "What is obtained by the electrolysis of water?",
    options: ["Only oxygen", "Carbon and oxygen", "Hydrogen and oxygen", "Hydrogen and ozone"],
    answer: 2,
    explain: "Water decomposes into hydrogen and oxygen in a volume ratio of 2 : 1."
  },
  {
    question: "What is the change from the solid to the liquid state called?",
    options: ["Evaporation", "Condensation", "Freezing", "Melting"],
    answer: 3,
    explain: "Melting is the change from solid to liquid; freezing is the reverse process."
  },
  {
    question: "What is the direct change from the solid to the gaseous state, without passing through the liquid state, called?",
    options: ["Sublimation", "Condensation", "Diffusion", "Melting"],
    answer: 0,
    explain: "Examples of sublimation are dry ice (solid CO₂) and iodine."
  },
  {
    question: "Which of the following is a homogeneous mixture?",
    options: ["Sand and water", "Oil and water", "A solution of salt in water", "Iron filings and sulfur"],
    answer: 2,
    explain: "A homogeneous mixture has the same composition throughout and no visible boundaries between its components."
  },
  {
    question: "Which method is used to separate sand from water?",
    options: ["Distillation", "Filtration", "Chromatography", "Sublimation"],
    answer: 1,
    explain: "The solid (sand) stays on the filter and the water passes through."
  },
  {
    question: "Which method is used to separate two liquids with different boiling points?",
    options: ["Filtration", "Decantation", "Distillation", "Magnetic separation"],
    answer: 2,
    explain: "In distillation the liquid with the lower boiling point evaporates first."
  },
  {
    question: "Which gas supports combustion?",
    options: ["Nitrogen", "Helium", "Carbon dioxide", "Oxygen"],
    answer: 3,
    explain: "Without oxygen combustion is not possible: a candle goes out in a closed vessel."
  },
  {
    question: "Which gas do plants take from the air during photosynthesis?",
    options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"],
    answer: 0,
    explain: "Using light, plants make sugar and oxygen from CO₂ and water."
  },
  {
    question: "What is the lightest element?",
    options: ["Helium", "Hydrogen", "Lithium", "Oxygen"],
    answer: 1,
    explain: "Hydrogen has the smallest atomic mass of all elements."
  },
  {
    question: "Which metal is liquid at room temperature?",
    options: ["Lead", "Tin", "Zinc", "Mercury"],
    answer: 3,
    explain: "Mercury (Hg) is the only metal that is liquid at room temperature."
  },
  {
    question: "What colour do sodium salts give to a flame?",
    options: ["Red", "Green", "Yellow", "Violet"],
    answer: 2,
    explain: "Sodium salts colour the flame an intense yellow."
  },
  {
    question: "How many oxygen atoms does an ozone molecule consist of?",
    options: ["1", "2", "3", "4"],
    answer: 2,
    explain: "Ozone is O₃. Ordinary oxygen in the air is O₂."
  },
  {
    question: "Diamond and graphite are two forms of:",
    options: ["silicon", "carbon", "sulfur", "phosphorus"],
    answer: 1,
    explain: "They are allotropes of carbon that differ in the way the carbon atoms are bonded."
  },
  {
    question: "Which element is the basis of all organic compounds?",
    options: ["Nitrogen", "Oxygen", "Carbon", "Hydrogen"],
    answer: 2,
    explain: "Organic chemistry is the chemistry of carbon compounds."
  }
];
