import type { Question } from './types';

// CSIR questions (60 total)
export const csirQuestions: Question[] = [
  // Part A (General Aptitude - 10 questions)
  {
    id: 'csir_a1', examType: 'CSIR', subject: 'General Aptitude', topic: 'Logical Reasoning', difficulty: 'Medium', questionType: 'MCQ', part: 'A', marks: 2,
    questionText: 'Find the next number in the series: 3, 6, 11, 18, 27, __',
    options: { A: '38', B: '36', C: '40', D: '42' },
    correctAnswer: ['A'], explanation: 'The pattern is n^2 + 2. For n=1, 1^2+2=3. For n=2, 2^2+2=6. For n=3, 3^2+2=11. For n=4, 4^2+2=18. For n=5, 5^2+2=27. For n=6, 6^2+2=38.'
  },
  // ... (9 more Part A questions)
  { id: 'csir_a2', examType: 'CSIR', subject: 'General Aptitude', topic: 'Data Interpretation', difficulty: 'Medium', questionType: 'MCQ', part: 'A', marks: 2, questionText: 'If a pie chart shows that 25% of students chose subject X, what is the angle of the sector for subject X?', options: { A: '90 degrees', B: '45 degrees', C: '60 degrees', D: '75 degrees' }, correctAnswer: ['A'], explanation: 'A full circle is 360 degrees. 25% of 360 is (25/100) * 360 = 90 degrees.' },
  { id: 'csir_a3', examType: 'CSIR', subject: 'General Aptitude', topic: 'Problem Solving', difficulty: 'Easy', questionType: 'MCQ', part: 'A', marks: 2, questionText: 'A man buys an article for Rs. 27.50 and sells it for Rs. 28.60. Find his gain percent.', options: { A: '4%', B: '5%', C: '3%', D: '6%' }, correctAnswer: ['A'], explanation: 'Gain = 28.60 - 27.50 = 1.10. Gain % = (1.10 / 27.50) * 100 = 4%.' },
  { id: 'csir_a4', examType: 'CSIR', subject: 'General Aptitude', topic: 'Series Completion', difficulty: 'Medium', questionType: 'MCQ', part: 'A', marks: 2, questionText: 'Which one set of letters when sequentially placed at the gaps in the given letter series shall complete it? a_ca_c_bc', options: { A: 'bba', B: 'abb', C: 'bab', D: 'bbb' }, correctAnswer: ['C'], explanation: 'The series is abc/abc/abc. The missing letters are b, a, b.' },
  { id: 'csir_a5', examType: 'CSIR', subject: 'General Aptitude', topic: 'Geometry', difficulty: 'Medium', questionType: 'MCQ', part: 'A', marks: 2, questionText: 'The diagonal of a square is 4√2 cm. The diagonal of another square whose area is double that of the first square is:', options: { A: '8 cm', B: '8√2 cm', C: '4√2 cm', D: '16 cm' }, correctAnswer: ['A'], explanation: 'Area of first square = (diagonal^2)/2 = (16*2)/2 = 16. Area of second square = 32. Diagonal of second square = √(2*32) = √64 = 8 cm.' },
  { id: 'csir_a6', examType: 'CSIR', subject: 'General Aptitude', topic: 'Speed and Distance', difficulty: 'Hard', questionType: 'MCQ', part: 'A', marks: 2, questionText: 'A train 100 meters long is running at the speed of 30 km/hr. Find the time taken by it to pass a man standing near the railway line.', options: { A: '10 seconds', B: '12 seconds', C: '14 seconds', D: '15 seconds' }, correctAnswer: ['B'], explanation: 'Speed = 30 * (5/18) m/sec = 25/3 m/sec. Time = Distance/Speed = 100 / (25/3) = 12 seconds.' },
  { id: 'csir_a7', examType: 'CSIR', subject: 'General Aptitude', topic: 'Logical Puzzles', difficulty: 'Medium', questionType: 'MCQ', part: 'A', marks: 2, questionText: 'If A is the brother of B; B is the sister of C; and C is the father of D, how D is related to A?', options: { A: 'Brother', B: 'Sister', C: 'Nephew', D: 'Cannot be determined' }, correctAnswer: ['D'], explanation: 'D is the child of C. A is the brother of C. So, A is the uncle of D. But the gender of D is not known, so we cannot determine if D is nephew or niece.' },
  { id: 'csir_a8', examType: 'CSIR', subject: 'General Aptitude', topic: 'Probability', difficulty: 'Hard', questionType: 'MCQ', part: 'A', marks: 2, questionText: 'Two dice are thrown simultaneously. What is the probability of getting a sum of 9?', options: { A: '1/9', B: '1/6', C: '1/12', D: '1/3' }, correctAnswer: ['A'], explanation: 'Total outcomes = 36. Favorable outcomes for a sum of 9 are (3,6), (4,5), (5,4), (6,3). So, there are 4 favorable outcomes. Probability = 4/36 = 1/9.' },
  { id: 'csir_a9', examType: 'CSIR', subject: 'General Aptitude', topic: 'Ages', difficulty: 'Medium', questionType: 'MCQ', part: 'A', marks: 2, questionText: 'The sum of ages of 5 children born at the intervals of 3 years each is 50 years. What is the age of the youngest child?', options: { A: '4 years', B: '8 years', C: '10 years', D: 'None of these' }, correctAnswer: ['A'], explanation: 'Let the ages be x, x+3, x+6, x+9, x+12. Sum = 5x + 30 = 50. 5x = 20, so x = 4.' },
  { id: 'csir_a10', examType: 'CSIR', subject: 'General Aptitude', topic: 'Clock Angles', difficulty: 'Medium', questionType: 'MCQ', part: 'A', marks: 2, questionText: 'At 3:40, the hour hand and the minute hand of a clock form an angle of:', options: { A: '120°', B: '125°', C: '130°', D: '135°' }, correctAnswer: ['C'], explanation: 'Angle = |(60H - 11M)/2| = |(60*3 - 11*40)/2| = |(180 - 440)/2| = |-260/2| = 130°.' },

  // Part B (Subject-specific - 25 questions)
  {
    id: 'csir_b1', examType: 'CSIR', subject: 'Biochemistry', topic: 'Metabolism', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'Which enzyme is the primary regulatory point for glycolysis?',
    options: { A: 'Hexokinase', B: 'Phosphofructokinase-1 (PFK-1)', C: 'Pyruvate kinase', D: 'Aldolase' },
    correctAnswer: ['B'], explanation: 'PFK-1 is the main control point in glycolysis. It is allosterically inhibited by ATP and citrate, and activated by AMP and fructose-2,6-bisphosphate.'
  },
  // ... (24 more Part B questions)
  ...Array.from({ length: 24 }, (_, i) => ({
    id: `csir_b${i + 2}`, examType: 'CSIR', subject: 'Cell Biology' as Subject, topic: 'Cell Cycle', difficulty: 'Medium' as Difficulty, questionType: 'MCQ' as QuestionType, part: 'B' as QuestionPart, marks: 2,
    questionText: `This is dummy question B${i+2} for CSIR Cell-Bio. What is the phase after G1?`,
    options: { A: 'S', B: 'G2', C: 'M', D: 'G0' },
    correctAnswer: ['A'], explanation: 'S phase follows G1 phase in the cell cycle, where DNA synthesis occurs.'
  })),

  // Part C (Analytical - 25 questions, can be MSQ)
  {
    id: 'csir_c1', examType: 'CSIR', subject: 'Genetics', topic: 'Gene Expression', difficulty: 'Hard', questionType: 'MSQ', part: 'C', marks: 4,
    questionText: 'Which of the following statements are TRUE regarding the lac operon in E. coli?',
    options: { A: 'It is a polycistronic mRNA.', B: 'The repressor protein (LacI) binds to the operator in the presence of lactose.', C: 'Catabolite Activator Protein (CAP) is required for high-level transcription.', D: 'The lacZ gene codes for beta-galactosidase.' },
    correctAnswer: ['A', 'C', 'D'], explanation: 'The lac operon mRNA codes for multiple genes (lacZ, lacY, lacA). The LacI repressor binds in the ABSENCE of the inducer (allolactose). CAP binding, stimulated by low glucose (high cAMP), is necessary for strong transcription. lacZ encodes beta-galactosidase.'
  },
  // ... (24 more Part C questions)
    ...Array.from({ length: 24 }, (_, i) => ({
    id: `csir_c${i + 2}`, examType: 'CSIR', subject: 'Immunology' as Subject, topic: 'Antibodies', difficulty: 'Hard' as Difficulty, questionType: (i%2 === 0 ? 'MSQ' : 'MCQ') as QuestionType, part: 'C' as QuestionPart, marks: 4,
    questionText: `This is dummy question C${i+2} for CSIR Immunology. Which antibody is a pentamer?`,
    options: { A: 'IgM', B: 'IgG', C: 'IgA', D: 'IgE' },
    correctAnswer: ['A'], explanation: 'IgM exists as a pentamer, giving it a high avidity for antigens.'
  })),
];

// GATE questions (60 total)
export const gateQuestions: Question[] = [
  // General Aptitude (10 questions)
  {
    id: 'gate_ga1', examType: 'GATE', subject: 'General Aptitude', topic: 'Verbal Ability', difficulty: 'Easy', questionType: 'MCQ', marks: 1,
    questionText: 'Which of the following is an antonym for "benevolent"?',
    options: { A: 'Kind', B: 'Generous', C: 'Malevolent', D: 'Friendly' },
    correctAnswer: ['C'], explanation: 'Benevolent means well-meaning and kindly. Malevolent means having or showing a wish to do evil to others.'
  },
  // ... (9 more GA questions)
  { id: 'gate_ga2', examType: 'GATE', subject: 'General Aptitude', topic: 'Numerical Ability', difficulty: 'Medium', questionType: 'MCQ', marks: 2, questionText: 'The price of an item is decreased by 25%. What percent increase must be done in the new price to get the original price?', options: { A: '25%', B: '30%', C: '33.33%', D: '40%' }, correctAnswer: ['C'], explanation: 'Let original price be 100. New price = 75. Increase needed = 25. Percentage increase = (25/75)*100 = 33.33%.' },
  { id: 'gate_ga3', examType: 'GATE', subject: 'General Aptitude', topic: 'Verbal Analogy', difficulty: 'Easy', questionType: 'MCQ', marks: 1, questionText: 'Odometer is to mileage as compass is to:', options: { A: 'speed', B: 'hiking', C: 'needle', D: 'direction' }, correctAnswer: ['D'], explanation: 'An odometer measures mileage. A compass measures direction.' },
  ...Array.from({ length: 7 }, (_, i) => ({
    id: `gate_ga${i + 4}`, examType: 'GATE', subject: 'General Aptitude' as Subject, topic: 'Logical Reasoning', difficulty: 'Medium' as Difficulty, questionType: 'MCQ' as QuestionType, marks: i % 2 === 0 ? 1 : 2,
    questionText: `This is dummy GA question ${i+4}. If PALE is coded as 2134, EARTH is coded as 41590, how is PEARL coded?`,
    options: { A: '24153', B: '25413', C: '24513', D: '23451' },
    correctAnswer: ['A'], explanation: 'The letters are coded as P=2, A=1, L=3, E=4, R=5, T=9, H=0. PEARL is 24153.'
  })),

  // Core Subject (50 questions)
  {
    id: 'gate_bt1', examType: 'GATE', subject: 'Biochemistry', topic: 'Enzyme Kinetics', difficulty: 'Hard', questionType: 'MCQ', marks: 2,
    questionText: 'In non-competitive inhibition, the inhibitor binds to:',
    options: { A: 'The active site', B: 'A site other than the active site (allosteric site)', C: 'The substrate directly', D: 'The enzyme-substrate complex only' },
    correctAnswer: ['B'], explanation: 'A non-competitive inhibitor binds to an allosteric site on the enzyme. This binding changes the enzyme\'s conformation, reducing its activity. It lowers Vmax but does not affect Km.'
  },
  {
    id: 'gate_bt2', examType: 'GATE', subject: 'Genetics', topic: 'Recombinant DNA', difficulty: 'Medium', questionType: 'MSQ', marks: 2,
    questionText: 'Which of the following are required components for a polymerase chain reaction (PCR)?',
    options: { A: 'DNA template', B: 'Primers', C: 'DNA ligase', D: 'Taq polymerase' },
    correctAnswer: ['A', 'B', 'D'], explanation: 'PCR requires a DNA template, forward and reverse primers, a thermostable DNA polymerase (like Taq), and deoxynucleotide triphosphates (dNTPs). DNA ligase is used for joining DNA fragments, not typically in PCR amplification itself.'
  },
  // ... (48 more core subject questions)
   ...Array.from({ length: 48 }, (_, i) => ({
    id: `gate_bt${i + 3}`, examType: 'GATE', subject: 'Microbiology' as Subject, topic: 'Bacterial Growth', difficulty: 'Medium' as Difficulty, questionType: (i%3 === 0 ? 'MSQ' : 'MCQ') as QuestionType, marks: i % 2 === 0 ? 1 : 2,
    questionText: `This is dummy BT question ${i+3}. Which phase of bacterial growth curve shows exponential increase?`,
    options: { A: 'Lag phase', B: 'Log phase', C: 'Stationary phase', D: 'Death phase' },
    correctAnswer: ['B'], explanation: 'The Log (or exponential) phase is characterized by rapid, exponential cell division.'
  })),
];
