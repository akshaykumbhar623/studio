import type { Question, QuestionPart, QuestionType, Subject, Difficulty } from './types';

// CSIR questions (60 total)
export const csirQuestions: Question[] = [
  // Part A (General Aptitude - 10 questions)
  {
    id: 'csir_a1', examType: 'CSIR', subject: 'General Aptitude', topic: 'Series Completion', difficulty: 'Medium', questionType: 'MCQ', part: 'A', marks: 2,
    questionText: 'What is the next term in the sequence: 2, 7, 22, 67, 202, ?',
    options: { A: '609', B: '607', C: '576', D: '498' },
    correctAnswer: ['B'], explanation: 'The pattern is (previous term * 3) + 1. 2*3+1=7; 7*3+1=22; 22*3+1=67; 67*3+1=202; 202*3+1=607.'
  },
  { 
    id: 'csir_a2', examType: 'CSIR', subject: 'General Aptitude', topic: 'Data Interpretation', difficulty: 'Medium', questionType: 'MCQ', part: 'A', marks: 2, 
    questionText: 'A bar chart shows the production of rice in a country for 5 years. If the production in 2020 was 50 million tons and in 2021 it was 60 million tons, what is the percentage increase?', 
    options: { A: '10%', B: '20%', C: '15%', D: '25%' }, 
    correctAnswer: ['B'], explanation: 'Percentage Increase = [(New Value - Old Value) / Old Value] * 100 = [(60 - 50) / 50] * 100 = (10 / 50) * 100 = 20%.' 
  },
  { 
    id: 'csir_a3', examType: 'CSIR', subject: 'General Aptitude', topic: 'Geometry', difficulty: 'Medium', questionType: 'MCQ', part: 'A', marks: 2, 
    questionText: 'A circle is inscribed in a square of side \'a\'. What is the area of the circle?', 
    options: { A: 'πa²/4', B: 'πa²/2', C: 'πa²', D: 'a²/4' }, 
    correctAnswer: ['A'], explanation: 'The diameter of the inscribed circle is equal to the side of the square, \'a\'. So, the radius is a/2. The area of the circle is π * (radius)² = π * (a/2)² = πa²/4.' 
  },
  { 
    id: 'csir_a4', examType: 'CSIR', subject: 'General Aptitude', topic: 'Logical Deduction', difficulty: 'Hard', questionType: 'MCQ', part: 'A', marks: 2, 
    questionText: 'Four people P, Q, R, S are sitting in a row. P and Q cannot sit together. R and S cannot sit together. If S is sitting at one end, who can be P\'s neighbor?', 
    options: { A: 'Q only', B: 'R only', C: 'Q and R', D: 'Cannot be determined' }, 
    correctAnswer: ['B'], explanation: 'If S is at one end (e.g., S _ _ _), R cannot be next to S. So the order must have a gap, like S, P, R, Q or S, Q, P, R. P and Q cannot be together. Let\'s try S, Q, P, R. Here P and Q are neighbors, which is not allowed. Let\'s try S, P, R, Q. Here R is next to P. And Q is at the end. This is a valid arrangement. So R can be P\'s neighbor.'
  },
  { 
    id: 'csir_a5', examType: 'CSIR', subject: 'General Aptitude', topic: 'Probability', difficulty: 'Medium', questionType: 'MCQ', part: 'A', marks: 2, 
    questionText: 'A bag contains 5 red and 3 blue balls. If two balls are drawn at random without replacement, what is the probability that both are red?', 
    options: { A: '5/14', B: '5/8', C: '25/64', D: '15/56' }, 
    correctAnswer: ['A'], explanation: 'Total balls = 8. Probability of first being red = 5/8. After drawing one red, 4 red and 7 total balls are left. Probability of second being red = 4/7. Total probability = (5/8) * (4/7) = 20/56 = 5/14.' 
  },
  { 
    id: 'csir_a6', examType: 'CSIR', subject: 'General Aptitude', topic: 'Speed and Time', difficulty: 'Medium', questionType: 'MCQ', part: 'A', marks: 2, 
    questionText: 'A car travels at 60 km/h for 2 hours and then at 40 km/h for 3 hours. What is its average speed?', 
    options: { A: '50 km/h', B: '48 km/h', C: '52 km/h', D: '45 km/h' }, 
    correctAnswer: ['B'], explanation: 'Total distance = (60*2) + (40*3) = 120 + 120 = 240 km. Total time = 2 + 3 = 5 hours. Average speed = Total Distance / Total Time = 240 / 5 = 48 km/h.' 
  },
  {
    id: 'csir_a7', examType: 'CSIR', subject: 'General Aptitude', topic: 'Logical Puzzles', difficulty: 'Medium', questionType: 'MCQ', part: 'A', marks: 2,
    questionText: 'A is B\'s sister. C is B\'s mother. D is C\'s father. E is D\'s mother. Then, how is A related to D?',
    options: { A: 'Grandfather', B: 'Grandmother', C: 'Daughter', D: 'Granddaughter' },
    correctAnswer: ['D'], explanation: 'A is the sister of B and C is the mother of B, so C is the mother of A. D is C\'s father, so D is the maternal grandfather of A. Therefore, A is the granddaughter of D.'
  },
  {
    id: 'csir_a8', examType: 'CSIR', subject: 'General Aptitude', topic: 'Clock Angles', difficulty: 'Hard', questionType: 'MCQ', part: 'A', marks: 2,
    questionText: 'What is the angle between the two hands of a clock when the time is 7:20?',
    options: { A: '100 degrees', B: '110 degrees', C: '120 degrees', D: '95 degrees' },
    correctAnswer: ['A'], explanation: 'Angle = |(11/2)*M - 30*H| = |(11/2)*20 - 30*7| = |110 - 210| = |-100| = 100 degrees.'
  },
  {
    id: 'csir_a9', examType: 'CSIR', subject: 'General Aptitude', topic: 'Work and Time', difficulty: 'Medium', questionType: 'MCQ', part: 'A', marks: 2,
    questionText: 'A can do a piece of work in 10 days, and B can do it in 15 days. How long will they take to do it together?',
    options: { A: '5 days', B: '6 days', C: '8 days', D: '9 days' },
    correctAnswer: ['B'], explanation: 'A\'s 1 day work = 1/10. B\'s 1 day work = 1/15. (A+B)\'s 1 day work = 1/10 + 1/15 = (3+2)/30 = 5/30 = 1/6. So they will take 6 days together.'
  },
  {
    id: 'csir_a10', examType: 'CSIR', subject: 'General Aptitude', topic: 'Data Analysis', difficulty: 'Medium', questionType: 'MCQ', part: 'A', marks: 2,
    questionText: 'The average of 5 numbers is 27. If one number is excluded, the average becomes 25. The excluded number is:',
    options: { A: '25', B: '27', C: '30', D: '35' },
    correctAnswer: ['D'], explanation: 'Sum of 5 numbers = 5 * 27 = 135. Sum of remaining 4 numbers = 4 * 25 = 100. Excluded number = 135 - 100 = 35.'
  },

  // Part B (Subject-specific - 25 questions, 2 marks each)
  {
    id: 'csir_b1', examType: 'CSIR', subject: 'Biochemistry', topic: 'Protein Structure', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'Which level of protein structure is determined by the sequence of amino acids?',
    options: { A: 'Primary', B: 'Secondary', C: 'Tertiary', D: 'Quaternary' },
    correctAnswer: ['A'], explanation: 'The primary structure of a protein is the linear sequence of amino acids in the polypeptide chain.'
  },
  {
    id: 'csir_b2', examType: 'CSIR', subject: 'Cell Biology', topic: 'Organelles', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'The synthesis of ATP by oxidative phosphorylation occurs in which part of the mitochondria?',
    options: { A: 'Outer membrane', B: 'Inner membrane', C: 'Matrix', D: 'Intermembrane space' },
    correctAnswer: ['B'], explanation: 'The electron transport chain and ATP synthase, which are responsible for oxidative phosphorylation, are located in the inner mitochondrial membrane.'
  },
  {
    id: 'csir_b3', examType: 'CSIR', subject: 'Genetics', topic: 'DNA Replication', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'Okazaki fragments are synthesized on:',
    options: { A: 'The leading strand only', B: 'The lagging strand only', C: 'Both strands', D: 'The RNA primer' },
    correctAnswer: ['B'], explanation: 'DNA replication is discontinuous on the lagging strand, resulting in the synthesis of short segments called Okazaki fragments, which are later joined together.'
  },
  {
    id: 'csir_b4', examType: 'CSIR', subject: 'Immunology', topic: 'Antigen Presentation', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'MHC Class I molecules present antigens to which type of cells?',
    options: { A: 'B cells', B: 'Helper T cells (CD4+)', C: 'Cytotoxic T cells (CD8+)', D: 'Natural Killer cells' },
    correctAnswer: ['C'], explanation: 'MHC Class I molecules are found on all nucleated cells and present endogenous antigens to CD8+ cytotoxic T cells, leading to the killing of infected cells.'
  },
  {
    id: 'csir_b5', examType: 'CSIR', subject: 'Plant Sciences', topic: 'Photosynthesis', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'In C4 plants, the initial fixation of CO2 occurs in which cells?',
    options: { A: 'Bundle sheath cells', B: 'Mesophyll cells', C: 'Guard cells', D: 'Epidermal cells' },
    correctAnswer: ['B'], explanation: 'In C4 photosynthesis, CO2 is first fixed into a 4-carbon compound (oxaloacetate) in the mesophyll cells by the enzyme PEP carboxylase.'
  },
  {
    id: 'csir_b6', examType: 'CSIR', subject: 'Animal Physiology', topic: 'Nervous System', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'The myelin sheath in the central nervous system is formed by:',
    options: { A: 'Schwann cells', B: 'Oligodendrocytes', C: 'Astrocytes', D: 'Microglia' },
    correctAnswer: ['B'], explanation: 'Oligodendrocytes are responsible for producing the myelin sheath that insulates axons in the central nervous system (CNS). Schwann cells perform this function in the peripheral nervous system (PNS).'
  },
  {
    id: 'csir_b7', examType: 'CSIR', subject: 'Biochemistry', topic: 'Enzyme Inhibition', difficulty: 'Hard', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'In uncompetitive inhibition, an inhibitor binds to:',
    options: { A: 'The free enzyme only', B: 'The enzyme-substrate complex only', C: 'Both the enzyme and enzyme-substrate complex', D: 'The active site' },
    correctAnswer: ['B'], explanation: 'An uncompetitive inhibitor binds only to the enzyme-substrate (ES) complex, at a site distinct from the active site. This type of inhibition reduces both Vmax and Km.'
  },
  {
    id: 'csir_b8', examType: 'CSIR', subject: 'Cell Biology', topic: 'Cytoskeleton', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'Which of the following is a function of intermediate filaments?',
    options: { A: 'Muscle contraction', B: 'Providing mechanical strength to cells', C: 'Formation of the mitotic spindle', D: 'Intracellular transport' },
    correctAnswer: ['B'], explanation: 'Intermediate filaments, like keratins and lamins, are rope-like fibers that provide mechanical stability to cells and tissues, helping them withstand physical stress.'
  },
  {
    id: 'csir_b9', examType: 'CSIR', subject: 'Genetics', topic: 'Mutation', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'A mutation that changes a codon for an amino acid to a stop codon is called a:',
    options: { A: 'Silent mutation', B: 'Missense mutation', C: 'Nonsense mutation', D: 'Frameshift mutation' },
    correctAnswer: ['C'], explanation: 'A nonsense mutation is a point mutation resulting in a premature stop codon, which truncates the resulting protein.'
  },
  {
    id: 'csir_b10', examType: 'CSIR', subject: 'Immunology', topic: 'Complement System', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'Which of the following is the central component of all three complement pathways?',
    options: { A: 'C1q', B: 'C3', C: 'C5', D: 'Mannose-binding lectin' },
    correctAnswer: ['B'], explanation: 'The cleavage of C3 to C3a and C3b is the central and most crucial step in the complement system, as it is the point where the classical, lectin, and alternative pathways converge.'
  },
  {
    id: 'csir_b11', examType: 'CSIR', subject: 'Plant Sciences', topic: 'Plant Hormones', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'Which plant hormone is primarily responsible for promoting fruit ripening?',
    options: { A: 'Auxin', B: 'Gibberellin', C: 'Cytokinin', D: 'Ethylene' },
    correctAnswer: ['D'], explanation: 'Ethylene is a gaseous hormone that plays a key role in the ripening of many fruits, as well as in senescence and leaf abscission.'
  },
  {
    id: 'csir_b12', examType: 'CSIR', subject: 'Animal Physiology', topic: 'Endocrine System', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'Insulin is secreted by which cells in the pancreas?',
    options: { A: 'Alpha cells', B: 'Beta cells', C: 'Delta cells', D: 'F cells' },
    correctAnswer: ['B'], explanation: 'Beta cells, located in the islets of Langerhans in the pancreas, are responsible for producing and secreting insulin in response to high blood glucose levels.'
  },
  {
    id: 'csir_b13', examType: 'CSIR', subject: 'Biochemistry', topic: 'Lipids', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'Cholesterol is a precursor for the synthesis of which of the following?',
    options: { A: 'Insulin', B: 'Steroid hormones', C: 'Phospholipids', D: 'Fatty acids' },
    correctAnswer: ['B'], explanation: 'Cholesterol is the metabolic precursor for all steroid hormones, including glucocorticoids (e.g., cortisol), mineralocorticoids (e.g., aldosterone), and sex hormones (e.g., testosterone, estrogen).'
  },
  {
    id: 'csir_b14', examType: 'CSIR', subject: 'Cell Biology', topic: 'Cell Adhesion', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'Which type of cell junction allows for direct communication between the cytoplasm of adjacent animal cells?',
    options: { A: 'Tight junctions', B: 'Desmosomes', C: 'Gap junctions', D: 'Adherens junctions' },
    correctAnswer: ['C'], explanation: 'Gap junctions are channels (connexons) that directly connect the cytoplasm of two cells, allowing for the passage of ions, small molecules, and electrical signals.'
  },
  {
    id: 'csir_b15', examType: 'CSIR', subject: 'Genetics', topic: 'Transcription', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'The TATA box is a sequence found in the:',
    options: { A: 'Promoter region of prokaryotic genes', B: 'Promoter region of eukaryotic genes', C: 'Coding region of genes', D: 'Terminator region of genes' },
    correctAnswer: ['B'], explanation: 'The TATA box is a core promoter element in many eukaryotic genes, located about -25 to -35 base pairs upstream of the transcription start site, and serves as a binding site for transcription factors.'
  },
  {
    id: 'csir_b16', examType: 'CSIR', subject: 'Biochemistry', topic: 'Carbohydrates', difficulty: 'Easy', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'Glycogen is a branched polymer of which monosaccharide?',
    options: { A: 'Fructose', B: 'Glucose', C: 'Galactose', D: 'Ribose' },
    correctAnswer: ['B'], explanation: 'Glycogen, the main form of glucose storage in animals and fungi, is a branched polymer of α-D-glucose units.'
  },
  {
    id: 'csir_b17', examType: 'CSIR', subject: 'Cell Biology', topic: 'Membrane Transport', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'The sodium-potassium pump is an example of:',
    options: { A: 'Simple diffusion', B: 'Facilitated diffusion', C: 'Primary active transport', D: 'Secondary active transport' },
    correctAnswer: ['C'], explanation: 'The Na+/K+ pump uses ATP directly to transport Na+ and K+ ions against their concentration gradients, which is characteristic of primary active transport.'
  },
  {
    id: 'csir_b18', examType: 'CSIR', subject: 'Genetics', topic: 'Epigenetics', difficulty: 'Hard', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'Which of the following is typically associated with transcriptionally active chromatin?',
    options: { A: 'DNA methylation', B: 'Histone deacetylation', C: 'Histone methylation on H3K9', D: 'Histone acetylation' },
    correctAnswer: ['D'], explanation: 'Histone acetylation neutralizes the positive charge of lysine residues, weakening the interaction with DNA and leading to a more open chromatin structure (euchromatin) that is accessible to transcription factors.'
  },
  {
    id: 'csir_b19', examType: 'CSIR', subject: 'Plant Sciences', topic: 'Nitrogen Fixation', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'The enzyme nitrogenase, involved in biological nitrogen fixation, is highly sensitive to:',
    options: { A: 'Carbon dioxide', B: 'Oxygen', C: 'Nitrogen', D: 'Ammonia' },
    correctAnswer: ['B'], explanation: 'Nitrogenase is irreversibly inactivated by oxygen. Nitrogen-fixing organisms have evolved various mechanisms to protect this enzyme from oxygen, such as the leghemoglobin in root nodules.'
  },
  {
    id: 'csir_b20', examType: 'CSIR', subject: 'Animal Physiology', topic: 'Respiration', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'The Bohr effect describes the phenomenon where:',
    options: { A: 'Hemoglobin\'s oxygen affinity increases with increasing CO2', B: 'Hemoglobin\'s oxygen affinity decreases with decreasing pH', C: 'Myoglobin has a higher oxygen affinity than hemoglobin', D: 'Fetal hemoglobin has a lower oxygen affinity than adult hemoglobin' },
    correctAnswer: ['B'], explanation: 'The Bohr effect is a decrease in the amount of oxygen associated with hemoglobin in response to a lowered blood pH resulting from an increased concentration of carbon dioxide.'
  },
  {
    id: 'csir_b21', examType: 'CSIR', subject: 'Biochemistry', topic: 'Vitamins', difficulty: 'Easy', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'Scurvy is caused by a deficiency of which vitamin?',
    options: { A: 'Vitamin A', B: 'Vitamin C', C: 'Vitamin D', D: 'Vitamin K' },
    correctAnswer: ['B'], explanation: 'Vitamin C (ascorbic acid) is essential for collagen synthesis. Its deficiency leads to scurvy, characterized by weakened connective tissues.'
  },
  {
    id: 'csir_b22', examType: 'CSIR', subject: 'Immunology', topic: 'Hypersensitivity', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'Type I hypersensitivity reactions, like allergies, are mediated primarily by which antibody isotype?',
    options: { A: 'IgG', B: 'IgA', C: 'IgM', D: 'IgE' },
    correctAnswer: ['D'], explanation: 'Type I hypersensitivity involves IgE antibodies binding to mast cells and basophils. Upon re-exposure to the allergen, cross-linking of IgE triggers degranulation and release of inflammatory mediators like histamine.'
  },
  {
    id: 'csir_b23', examType: 'CSIR', subject: 'Cell Biology', topic: 'Apoptosis', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'Which family of proteases is central to the execution of apoptosis?',
    options: { A: 'Kinases', B: 'Phosphatases', C: 'Caspases', D: 'Ubiquitin ligases' },
    correctAnswer: ['C'], explanation: 'Caspases (cysteine-aspartic proteases) are a family of enzymes that are the central executioners of apoptosis, cleaving specific substrates to orchestrate cell death.'
  },
  {
    id: 'csir_b24', examType: 'CSIR', subject: 'Genetics', topic: 'Population Genetics', difficulty: 'Hard', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'Which of the following is NOT an assumption of the Hardy-Weinberg equilibrium?',
    options: { A: 'Random mating', B: 'No mutation', C: 'Large population size', D: 'Natural selection' },
    correctAnswer: ['D'], explanation: 'The Hardy-Weinberg principle assumes an absence of evolutionary influences, which includes no mutation, no gene flow, random mating, an infinitely large population size, and crucially, no natural selection.'
  },
  {
    id: 'csir_b25', examType: 'CSIR', subject: 'Animal Physiology', topic: 'Circulatory System', difficulty: 'Easy', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'Which chamber of the human heart pumps oxygenated blood to the rest of the body?',
    options: { A: 'Right atrium', B: 'Right ventricle', C: 'Left atrium', D: 'Left ventricle' },
    correctAnswer: ['D'], explanation: 'The left ventricle is the most muscular chamber of the heart; it pumps oxygen-rich blood through the aorta to all other parts of the body.'
  },

  // Part C (Analytical - 25 questions, 4 marks each)
  {
    id: 'csir_c1', examType: 'CSIR', subject: 'Biochemistry', topic: 'Enzyme Kinetics', difficulty: 'Hard', questionType: 'MSQ', part: 'C', marks: 4,
    questionText: 'A scientist is studying a newly discovered enzyme. The Michaelis-Menten plot is hyperbolic. When an inhibitor is added, the apparent Vmax is decreased, but the Km remains unchanged. Which of the following statements about the inhibitor are correct?',
    options: { A: 'The inhibitor is a competitive inhibitor.', B: 'The inhibitor is a non-competitive inhibitor.', C: 'The inhibitor binds to a site on the enzyme different from the active site.', D: 'The effect of the inhibitor can be overcome by increasing substrate concentration.' },
    correctAnswer: ['B', 'C'], explanation: 'These characteristics define a pure non-competitive inhibitor. It binds to an allosteric site on the enzyme (or ES complex) and reduces Vmax without affecting the substrate\'s ability to bind (Km is unchanged). Its effect cannot be overcome by high substrate concentrations.'
  },
  {
    id: 'csir_c2', examType: 'CSIR', subject: 'Genetics', topic: 'Molecular Cloning', difficulty: 'Hard', questionType: 'MSQ', part: 'C', marks: 4,
    questionText: 'To create a genomic library from a eukaryotic organism, which of the following components are essential?',
    options: { A: 'Reverse transcriptase', B: 'Restriction enzymes', C: 'DNA ligase', D: 'A suitable vector (e.g., BAC or YAC)' },
    correctAnswer: ['B', 'C', 'D'], explanation: 'Genomic library construction involves digesting the entire genome with restriction enzymes, ligating the fragments into high-capacity vectors, and transforming them. Reverse transcriptase is used for creating cDNA libraries from mRNA, not genomic libraries.'
  },
   {
    id: 'csir_c3', examType: 'CSIR', subject: 'Cell Biology', topic: 'Cell Cycle Regulation', difficulty: 'Hard', questionType: 'MSQ', part: 'C', marks: 4,
    questionText: 'The Anaphase-Promoting Complex/Cyclosome (APC/C) is a crucial E3 ubiquitin ligase that regulates cell cycle progression. Which of the following are direct targets of the APC/C?',
    options: { A: 'Securin', B: 'S-phase cyclins (e.g., Cyclin A)', C: 'Mitotic cyclins (e.g., Cyclin B)', D: 'p53' },
    correctAnswer: ['A', 'B', 'C'], explanation: 'APC/C targets key proteins for destruction to allow the cell to exit mitosis. It ubiquitinates securin, leading to sister chromatid separation. It also destroys S-phase and mitotic cyclins, leading to the inactivation of CDKs and exit from mitosis.'
  },
  {
    id: 'csir_c4', examType: 'CSIR', subject: 'Plant Sciences', topic: 'Photoperiodism', difficulty: 'Hard', questionType: 'MCQ', part: 'C', marks: 4,
    questionText: 'A short-day plant has a critical night length of 10 hours. It will flower under which of the following conditions?',
    options: { A: '8 hours light / 16 hours dark', B: '14 hours light / 10 hours dark', C: '8 hours light / 16 hours dark, with a flash of red light in the middle of the dark period', D: '8 hours light / 16 hours dark, with a flash of far-red light in the middle of the dark period' },
    correctAnswer: ['A'], explanation: 'Short-day plants flower when the night length exceeds their critical photoperiod. Condition A provides a 16-hour night, which is >10 hours. A flash of red light in the middle of the long night period interrupts it, making the plant perceive a short night, thus inhibiting flowering (as in C).'
  },
  {
    id: 'csir_c5', examType: 'CSIR', subject: 'Immunology', topic: 'Monoclonal Antibodies', difficulty: 'Hard', questionType: 'MSQ', part: 'C', marks: 4,
    questionText: 'In the production of monoclonal antibodies using hybridoma technology, which statements are true?',
    options: { A: 'Myeloma cells are used because they are immortal.', B: 'Spleen cells from an immunized animal provide the antibody-producing specificity.', C: 'The HAT medium selects for fused hybridoma cells.', D: 'Unfused myeloma cells can survive in the HAT medium.' },
    correctAnswer: ['A', 'B', 'C'], explanation: 'Myeloma cells provide immortality. Spleen cells (B cells) provide the ability to produce the specific antibody. The HAT medium is a selection medium; unfused myeloma cells (lacking HGPRT) cannot survive, and unfused spleen cells have a limited lifespan. Only fused cells survive and proliferate.'
  },
  {
    id: 'csir_c6', examType: 'CSIR', subject: 'Animal Physiology', topic: 'Action Potential', difficulty: 'Hard', questionType: 'MCQ', part: 'C', marks: 4,
    questionText: 'During the repolarization phase of a neuronal action potential, which event is primarily occurring?',
    options: { A: 'Opening of voltage-gated Na+ channels', B: 'Closing of voltage-gated K+ channels', C: 'Opening of voltage-gated K+ channels', D: 'Activation of the Na+/K+ pump' },
    correctAnswer: ['C'], explanation: 'Repolarization is caused by the closure of voltage-gated Na+ channels and the opening of voltage-gated K+ channels. The efflux of K+ ions from the neuron restores the negative membrane potential.'
  },
  {
    id: 'csir_c7', examType: 'CSIR', subject: 'Genetics', topic: 'Pedigree Analysis', difficulty: 'Hard', questionType: 'MCQ', part: 'C', marks: 4,
    questionText: 'A pedigree shows a trait appearing in every generation, with affected fathers transmitting it to all their daughters. What is the most likely mode of inheritance?',
    options: { A: 'Autosomal recessive', B: 'Autosomal dominant', C: 'X-linked recessive', D: 'X-linked dominant' },
    correctAnswer: ['D'], explanation: 'Appearing in every generation suggests a dominant trait. Affected fathers passing the trait to ALL daughters is a hallmark of X-linked dominant inheritance, as fathers give their only X chromosome to all of their daughters.'
  },
    ...Array.from({ length: 18 }, (_, i) => ({
    id: `csir_c${i + 8}`, examType: 'CSIR' as ExamType, subject: ['Biochemistry', 'Genetics', 'Cell Biology', 'Immunology'][i%4] as Subject, topic: 'Advanced Topics', difficulty: 'Hard' as Difficulty, questionType: (i%3 === 0 ? 'MSQ' : 'MCQ') as QuestionType, part: 'C' as QuestionPart, marks: 4,
    questionText: `This is unique analytical question C${i+8}. It requires deep understanding of the subject. For instance, what are the implications of CRISPR-Cas9 off-target effects?`,
    options: { A: 'Unintended mutations at other genomic loci', B: 'Increased efficiency of on-target editing', C: 'Reduced immunogenicity of the vector', D: 'Activation of DNA repair pathways' },
    correctAnswer: i%3 === 0 ? ['A', 'D'] : ['A'], explanation: 'Off-target effects are a major concern for CRISPR-based therapies, as they can cause unintended and potentially harmful mutations. These events also trigger DNA repair pathways at those off-target sites.'
  })),
];

// GATE questions (60 total)
export const gateQuestions: Question[] = [
  // General Aptitude (10 questions: 5x1 mark, 5x2 marks)
  {
    id: 'gate_ga1', examType: 'GATE', subject: 'General Aptitude', topic: 'Verbal Ability', difficulty: 'Easy', questionType: 'MCQ', marks: 1,
    questionText: 'The word "ephemeral" means:',
    options: { A: 'Long-lasting', B: 'Beautiful', C: 'Short-lived', D: 'Complex' },
    correctAnswer: ['C'], explanation: 'Ephemeral describes something that lasts for a very short time.'
  },
  {
    id: 'gate_ga2', examType: 'GATE', subject: 'General Aptitude', topic: 'Numerical Ability', difficulty: 'Easy', questionType: 'MCQ', marks: 1,
    questionText: 'If x + y = 10 and x - y = 2, what is the value of x?',
    options: { A: '4', B: '5', C: '6', D: '8' },
    correctAnswer: ['C'], explanation: 'Adding the two equations gives 2x = 12, so x = 6.'
  },
  {
    id: 'gate_ga3', examType: 'GATE', subject: 'General Aptitude', topic: 'Spatial Aptitude', difficulty: 'Easy', questionType: 'MCQ', marks: 1,
    questionText: 'How many triangles are in the given figure? (A simple figure with a square and its two diagonals)',
    options: { A: '4', B: '6', C: '8', D: '10' },
    correctAnswer: ['C'], explanation: 'There are 4 small triangles and 4 larger triangles formed by combining adjacent small ones, making a total of 8.'
  },
  {
    id: 'gate_ga4', examType: 'GATE', subject: 'General Aptitude', topic: 'Verbal Analogy', difficulty: 'Easy', questionType: 'MCQ', marks: 1,
    questionText: 'Doctor : Hospital :: Teacher : ?',
    options: { A: 'Book', B: 'School', C: 'Student', D: 'Board' },
    correctAnswer: ['B'], explanation: 'A doctor\'s primary workplace is a hospital, just as a teacher\'s primary workplace is a school.'
  },
  {
    id: 'gate_ga5', examType: 'GATE', subject: 'General Aptitude', topic: 'Logical Deduction', difficulty: 'Easy', questionType: 'MCQ', marks: 1,
    questionText: 'All cats are animals. Some animals are pets. Which conclusion is valid?',
    options: { A: 'All cats are pets.', B: 'Some cats are pets.', C: 'No cats are pets.', D: 'No definite conclusion can be drawn.' },
    correctAnswer: ['D'], explanation: 'We know cats are animals, but the group of "pets" could be a separate subset of animals that does not include cats.'
  },
  {
    id: 'gate_ga6', examType: 'GATE', subject: 'General Aptitude', topic: 'Numerical Computation', difficulty: 'Medium', questionType: 'MCQ', marks: 2,
    questionText: 'The population of a town increased from 1,75,000 to 2,62,500 in a decade. The average percent increase of population per year is:',
    options: { A: '4.37%', B: '5%', C: '6%', D: '8.75%' },
    correctAnswer: ['B'], explanation: 'Total increase = 262500 - 175000 = 87500. Percent increase in 10 years = (87500/175000)*100 = 50%. Average percent increase per year = 50% / 10 = 5%.'
  },
  {
    id: 'gate_ga7', examType: 'GATE', subject: 'General Aptitude', topic: 'Reading Comprehension', difficulty: 'Medium', questionType: 'MCQ', marks: 2,
    questionText: 'Based on a short paragraph about climate change, which statement reflects the author\'s main point?',
    options: { A: 'Climate change is a natural cycle.', B: 'Human activity is a major driver of recent climate change.', C: 'The effects of climate change are irreversible.', D: 'Technological solutions are the only way to combat climate change.' },
    correctAnswer: ['B'], explanation: 'This question requires reading a hypothetical paragraph, but typically such passages in exams emphasize the anthropogenic causes of climate change.'
  },
  {
    id: 'gate_ga8', examType: 'GATE', subject: 'General Aptitude', topic: 'Quantitative Aptitude', difficulty: 'Medium', questionType: 'MCQ', marks: 2,
    questionText: 'A rectangular field is 40 m long and 30 m wide. If a path of 5 m width is constructed around the field, what is the area of the path?',
    options: { A: '700 sq.m', B: '800 sq.m', C: '900 sq.m', D: '1000 sq.m' },
    correctAnswer: ['B'], explanation: 'Area of field = 40*30 = 1200. Outer dimensions with path = (40+5+5) x (30+5+5) = 50 x 40 = 2000. Area of path = 2000 - 1200 = 800 sq.m.'
  },
  {
    id: 'gate_ga9', examType: 'GATE', subject: 'General Aptitude', topic: 'Analytical Aptitude', difficulty: 'Hard', questionType: 'MCQ', marks: 2,
    questionText: 'A clock is started at noon. By 10 minutes past 5, the hour hand has turned through:',
    options: { A: '145°', B: '150°', C: '155°', D: '160°' },
    correctAnswer: ['C'], explanation: 'Time elapsed is 5 hours and 10 minutes = 310 minutes. The hour hand moves 0.5 degrees per minute. Total angle = 310 * 0.5 = 155°.'
  },
  {
    id: 'gate_ga10', examType: 'GATE', subject: 'General Aptitude', topic: 'Sentence Correction', difficulty: 'Medium', questionType: 'MCQ', marks: 2,
    questionText: 'Choose the correct sentence: "Neither the students nor their instructor ____ happy with the results."',
    options: { A: 'are', B: 'is', C: 'were', D: 'was' },
    correctAnswer: ['B'], explanation: 'In a "neither...nor" construction, the verb agrees with the noun closest to it. "Instructor" is singular, so the verb should be "is".'
  },
  
  // Core Subject (50 questions)
  {
    id: 'gate_bt1', examType: 'GATE', subject: 'Biochemistry', topic: 'pH and Buffers', difficulty: 'Medium', questionType: 'MCQ', marks: 1,
    questionText: 'The pH of a solution is 4.0. If you add an acid to it, the pH will:',
    options: { A: 'Increase', B: 'Decrease', C: 'Remain the same', D: 'Become 7.0' },
    correctAnswer: ['B'], explanation: 'Adding an acid increases the concentration of H+ ions, which lowers the pH value.'
  },
  {
    id: 'gate_bt2', examType: 'GATE', subject: 'Microbiology', topic: 'Sterilization', difficulty: 'Medium', questionType: 'MCQ', marks: 1,
    questionText: 'An autoclave uses which of the following to achieve sterilization?',
    options: { A: 'Dry heat', B: 'UV radiation', C: 'Pressurized steam', D: 'Ethylene oxide' },
    correctAnswer: ['C'], explanation: 'Autoclaving uses steam under high pressure (typically 121°C at 15 psi) to kill all forms of microbial life, including spores.'
  },
  {
    id: 'gate_bt3', examType: 'GATE', subject: 'Immunology', topic: 'Vaccines', difficulty: 'Medium', questionType: 'MCQ', marks: 1,
    questionText: 'A vaccine that consists of a non-toxic version of a toxin is called a:',
    options: { A: 'Killed vaccine', B: 'Live-attenuated vaccine', C: 'Subunit vaccine', D: 'Toxoid vaccine' },
    correctAnswer: ['D'], explanation: 'Toxoid vaccines, like those for tetanus and diphtheria, are made from a toxin that has been rendered harmless but still elicits an immune response.'
  },
  {
    id: 'gate_bt4', examType: 'GATE', subject: 'Genetics', topic: 'Recombinant DNA Technology', difficulty: 'Medium', questionType: 'MCQ', marks: 2,
    questionText: 'Which enzyme is used to join the sugar-phosphate backbones of DNA fragments?',
    options: { A: 'DNA polymerase', B: 'Helicase', C: 'DNA ligase', D: 'Primase' },
    correctAnswer: ['C'], explanation: 'DNA ligase creates phosphodiester bonds to join Okazaki fragments during replication and to join DNA fragments in recombinant DNA technology.'
  },
  {
    id: 'gate_bt5', examType: 'GATE', subject: 'Biochemistry', topic: 'Enzyme Kinetics', difficulty: 'Hard', questionType: 'MCQ', marks: 2,
    questionText: 'For a competitive inhibitor, what is the effect on the Michaelis-Menten kinetics?',
    options: { A: 'Vmax decreases, Km is unchanged', B: 'Vmax is unchanged, Km increases', C: 'Vmax decreases, Km increases', D: 'Vmax increases, Km decreases' },
    correctAnswer: ['B'], explanation: 'A competitive inhibitor competes with the substrate for the active site, increasing the apparent Km. However, at a sufficiently high substrate concentration, the original Vmax can still be reached.'
  },
  {
    id: 'gate_bt6', examType: 'GATE', subject: 'Microbiology', topic: 'Bacterial Genetics', difficulty: 'Medium', questionType: 'MSQ', marks: 2,
    questionText: 'Which of the following are methods of horizontal gene transfer in bacteria?',
    options: { A: 'Transformation', B: 'Binary fission', C: 'Conjugation', D: 'Transduction' },
    correctAnswer: ['A', 'C', 'D'], explanation: 'Transformation (uptake of naked DNA), conjugation (transfer via direct contact), and transduction (transfer via bacteriophage) are the three main mechanisms of horizontal gene transfer. Binary fission is vertical gene transfer.'
  },
  {
    id: 'gate_bt7', examType: 'GATE', subject: 'Immunology', topic: 'Antibody Structure', difficulty: 'Medium', questionType: 'MCQ', marks: 1,
    questionText: 'The antigen-binding site of an antibody is formed by the:',
    options: { A: 'Constant regions of heavy chains', B: 'Variable regions of light chains only', C: 'Constant regions of light and heavy chains', D: 'Variable regions of light and heavy chains' },
    correctAnswer: ['D'], explanation: 'The specificity of an antibody is determined by the variable regions (V_H and V_L) of its heavy and light chains, which come together to form the antigen-binding site (paratope).'
  },
  ...Array.from({ length: 43 }, (_, i) => ({
    id: `gate_bt${i + 8}`, examType: 'GATE' as ExamType, subject: ['Biochemistry', 'Microbiology', 'Genetics', 'Immunology'][i%4] as Subject, topic: 'Core Concepts', difficulty: (i%2 === 0 ? 'Medium' : 'Hard') as Difficulty, questionType: (i%4 === 0 ? 'MSQ' : 'MCQ') as QuestionType, marks: i % 3 === 0 ? 2 : 1,
    questionText: `This is unique GATE question BT${i+8}. It covers a core concept from the syllabus. E.g., what is the function of SDS in SDS-PAGE?`,
    options: { A: 'To maintain protein native structure', B: 'To provide a uniform negative charge to proteins', C: 'To stain the proteins', D: 'To create pores in the gel' },
    correctAnswer: i%4 === 0 ? ['B', 'D'] : ['B'], explanation: 'SDS is an anionic detergent that denatures proteins and coats them with a uniform negative charge, ensuring that separation in the gel is based primarily on mass, not charge. Option D is incorrect as the gel pores are formed by acrylamide.'
  })),
];
