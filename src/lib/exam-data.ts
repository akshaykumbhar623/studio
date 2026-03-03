import type { Question, QuestionPart, QuestionType, Subject, Difficulty } from './types';

// CSIR questions (60 total)
export const csirQuestions: Question[] = [
  // Part A (General Aptitude - 10 questions)
  {
    id: 'csir_a1', examType: 'CSIR', subject: 'General Aptitude', topic: 'Series Completion', difficulty: 'Medium', questionType: 'MCQ', part: 'A', marks: 2,
    questionText: 'Find the missing number in the series: 4, 18, 48, 100, 180, ?',
    options: { A: '294', B: '288', C: '290', D: '210' },
    correctAnswer: ['A'], explanation: 'The pattern is 2³-2², 3³-3², 4³-4², 5³-5², 6³-6². The next term is 7³-7² = 343-49 = 294.'
  },
  { 
    id: 'csir_a2', examType: 'CSIR', subject: 'General Aptitude', topic: 'Data Interpretation', difficulty: 'Medium', questionType: 'MCQ', part: 'A', marks: 2, 
    questionText: 'A pie chart shows that a company spent 15% of its budget on marketing. If the total budget is ₹2,00,000, what is the amount spent on marketing?', 
    options: { A: '₹15,000', B: '₹30,000', C: '₹25,000', D: '₹45,000' }, 
    correctAnswer: ['B'], explanation: 'Amount spent on marketing = 15% of 2,00,000 = (15/100) * 200000 = ₹30,000.' 
  },
  { 
    id: 'csir_a3', examType: 'CSIR', subject: 'General Aptitude', topic: 'Geometry', difficulty: 'Medium', questionType: 'MCQ', part: 'A', marks: 2, 
    questionText: 'A path of uniform width of 2m surrounds a rectangular garden 18m long and 12m wide. The area of the path is:', 
    options: { A: '120 m²', B: '136 m²', C: '144 m²', D: '150 m²' }, 
    correctAnswer: ['B'], explanation: 'Area of garden = 18 * 12 = 216 m². Outer dimensions including path = (18+4) x (12+4) = 22 x 16 = 352 m². Area of path = 352 - 216 = 136 m².' 
  },
  { 
    id: 'csir_a4', examType: 'CSIR', subject: 'General Aptitude', topic: 'Logical Deduction', difficulty: 'Hard', questionType: 'MCQ', part: 'A', marks: 2, 
    questionText: 'If A+B means A is the son of B; A-B means A is the wife of B; A*B means A is the brother of B; A/B means A is the mother of B. What does P*Q/R mean?', 
    options: { A: 'P is the maternal uncle of R.', B: 'P is the paternal uncle of R.', C: 'P is the brother of R.', D: 'P is the father of R.' }, 
    correctAnswer: ['A'], explanation: 'Q/R means Q is the mother of R. P*Q means P is the brother of Q. Therefore, P is the brother of R\'s mother, which makes P the maternal uncle of R.'
  },
  { 
    id: 'csir_a5', examType: 'CSIR', subject: 'General Aptitude', topic: 'Probability', difficulty: 'Medium', questionType: 'MCQ', part: 'A', marks: 2, 
    questionText: 'From a deck of 52 cards, one card is drawn at random. What is the probability that it is either a king or a spade?', 
    options: { A: '17/52', B: '4/13', C: '1/13', D: '1/4' }, 
    correctAnswer: ['B'], explanation: 'There are 13 spades and 4 kings. One king is also a spade. So, P(King or Spade) = P(King) + P(Spade) - P(King and Spade) = 4/52 + 13/52 - 1/52 = 16/52 = 4/13.' 
  },
  { 
    id: 'csir_a6', examType: 'CSIR', subject: 'General Aptitude', topic: 'Speed and Time', difficulty: 'Medium', questionType: 'MCQ', part: 'A', marks: 2, 
    questionText: 'A train 150m long is running at 72 km/hr. How long does it take to cross a bridge 250m long?', 
    options: { A: '15 seconds', B: '20 seconds', C: '25 seconds', D: '30 seconds' }, 
    correctAnswer: ['B'], explanation: 'Speed = 72 km/hr = 72 * (5/18) m/s = 20 m/s. Total distance to cover = length of train + length of bridge = 150 + 250 = 400m. Time = Distance/Speed = 400/20 = 20 seconds.' 
  },
  {
    id: 'csir_a7', examType: 'CSIR', subject: 'General Aptitude', topic: 'Logical Puzzles', difficulty: 'Medium', questionType: 'MCQ', part: 'A', marks: 2,
    questionText: 'Five friends are sitting on a bench. A is to the left of B but on the right of C. D is to the right of B but on the left of E. Who is in the middle?',
    options: { A: 'A', B: 'B', C: 'C', D: 'D' },
    correctAnswer: ['B'], explanation: 'The arrangement is C, A, B, D, E. C is on the left, then A, then B in the middle, then D, and finally E on the right end. Therefore, B is in the middle.'
  },
  {
    id: 'csir_a8', examType: 'CSIR', subject: 'General Aptitude', topic: 'Clock Angles', difficulty: 'Hard', questionType: 'MCQ', part: 'A', marks: 2,
    questionText: 'At what time between 4 and 5 o\'clock will the hands of a clock be at a right angle for the first time?',
    options: { A: '4:05:27', B: '4:38:11', C: '4:05:45', D: '4:38:32' },
    correctAnswer: ['A'], explanation: 'At 4 o\'clock, the hands are 20 min spaces apart. To be at a right angle, they must be 15 min spaces apart. The minute hand must gain (20-15)=5 min spaces. 55 min spaces are gained in 60 min. 5 min spaces are gained in (60/55)*5 = 5 5/11 min. So, the time is 5 5/11 minutes past 4, which is approx 4:05:27.'
  },
  {
    id: 'csir_a9', examType: 'CSIR', subject: 'General Aptitude', topic: 'Work and Time', difficulty: 'Medium', questionType: 'MCQ', part: 'A', marks: 2,
    questionText: 'Two pipes A and B can fill a tank in 20 and 30 minutes respectively. If both pipes are used together, how long will it take to fill the tank?',
    options: { A: '12 minutes', B: '15 minutes', C: '25 minutes', D: '50 minutes' },
    correctAnswer: ['A'], explanation: 'Part filled by A in 1 min = 1/20. Part filled by B in 1 min = 1/30. Part filled by (A+B) in 1 min = 1/20 + 1/30 = (3+2)/60 = 5/60 = 1/12. So, the tank will be filled in 12 minutes.'
  },
  {
    id: 'csir_a10', examType: 'CSIR', subject: 'General Aptitude', topic: 'Data Analysis', difficulty: 'Medium', questionType: 'MCQ', part: 'A', marks: 2,
    questionText: 'The mean of 100 observations was calculated as 40. It was found later on that one of the observations was misread as 83 instead of 53. The correct mean is:',
    options: { A: '39', B: '39.7', C: '40.3', D: '42.7' },
    correctAnswer: ['B'], explanation: 'Incorrect sum = 100 * 40 = 4000. Correct sum = 4000 - 83 + 53 = 3970. Correct mean = 3970 / 100 = 39.7.'
  },

  // Part B (Subject-specific - 25 questions, 2 marks each)
  {
    id: 'csir_b1', examType: 'CSIR', subject: 'Biochemistry', topic: 'Protein Structure', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'The Ramachandran plot provides a way to visualize backbone dihedral angles of amino acid residues. Which amino acid has the most restricted conformational freedom?',
    options: { A: 'Glycine', B: 'Alanine', C: 'Proline', D: 'Valine' },
    correctAnswer: ['C'], explanation: 'Proline\'s cyclic side chain locks its phi (φ) angle at approximately -60°, severely restricting its conformational flexibility compared to other amino acids.'
  },
  {
    id: 'csir_b2', examType: 'CSIR', subject: 'Cell Biology', topic: 'Organelles', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'The process of co-translational translocation of a protein into the endoplasmic reticulum lumen is initiated by a:',
    options: { A: 'Nuclear localization signal', B: 'Signal recognition particle (SRP)', C: 'Mitochondrial targeting sequence', D: 'Peroxisomal targeting signal' },
    correctAnswer: ['B'], explanation: 'The Signal Recognition Particle (SRP) binds to the N-terminal signal sequence of the nascent polypeptide chain, arrests translation, and targets the ribosome-mRNA complex to the ER membrane.'
  },
  {
    id: 'csir_b3', examType: 'CSIR', subject: 'Genetics', topic: 'DNA Replication', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'Which eukaryotic DNA polymerase is primarily responsible for lagging strand synthesis?',
    options: { A: 'Polymerase α (alpha)', B: 'Polymerase β (beta)', C: 'Polymerase γ (gamma)', D: 'Polymerase δ (delta)' },
    correctAnswer: ['D'], explanation: 'In eukaryotes, DNA Polymerase δ (delta) is the main enzyme for lagging strand synthesis and has a proofreading function. Polymerase ε (epsilon) is responsible for the leading strand.'
  },
  {
    id: 'csir_b4', examType: 'CSIR', subject: 'Immunology', topic: 'Antigen Presentation', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'Exogenous antigens taken up by an antigen-presenting cell (APC) are typically processed in the endocytic pathway and presented on:',
    options: { A: 'MHC Class I molecules to CD8+ T cells', B: 'MHC Class II molecules to CD4+ T cells', C: 'MHC Class I molecules to CD4+ T cells', D: 'MHC Class II molecules to CD8+ T cells' },
    correctAnswer: ['B'], explanation: 'Exogenous antigens are processed into peptides within endosomes/lysosomes, which then fuse with vesicles containing MHC Class II molecules. This complex is then presented on the cell surface to CD4+ helper T cells.'
  },
  {
    id: 'csir_b5', examType: 'CSIR', subject: 'Plant Sciences', topic: 'Photosynthesis', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'The oxygen-evolving complex (OEC) is associated with which component of the photosynthetic electron transport chain?',
    options: { A: 'Photosystem I', B: 'Cytochrome b6f complex', C: 'Photosystem II', D: 'ATP synthase' },
    correctAnswer: ['C'], explanation: 'The OEC is a manganese-containing cluster located on the lumenal side of Photosystem II (PSII). It catalyzes the light-dependent oxidation of water to produce electrons, protons, and molecular oxygen.'
  },
  {
    id: 'csir_b6', examType: 'CSIR', subject: 'Animal Physiology', topic: 'Nervous System', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'Saltatory conduction, the rapid transmission of an action potential, occurs in:',
    options: { A: 'Unmyelinated axons', B: 'Myelinated axons', C: 'Dendrites', D: 'Soma' },
    correctAnswer: ['B'], explanation: 'In myelinated axons, the action potential "jumps" from one node of Ranvier to the next, which is much faster than the continuous propagation in unmyelinated axons. This process is called saltatory conduction.'
  },
  {
    id: 'csir_b7', examType: 'CSIR', subject: 'Biochemistry', topic: 'Metabolism', difficulty: 'Hard', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'Which enzyme of the citric acid cycle is also a component of the electron transport chain (Complex II)?',
    options: { A: 'Isocitrate dehydrogenase', B: 'Malate dehydrogenase', C: 'Succinate dehydrogenase', D: 'α-Ketoglutarate dehydrogenase' },
    correctAnswer: ['C'], explanation: 'Succinate dehydrogenase is unique as it participates in both the citric acid cycle (oxidizing succinate to fumarate) and the electron transport chain (as Complex II), where it passes electrons to ubiquinone.'
  },
  {
    id: 'csir_b8', examType: 'CSIR', subject: 'Cell Biology', topic: 'Cytoskeleton', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'The motor protein dynein moves cargo towards which end of a microtubule?',
    options: { A: 'Plus (+) end', B: 'Minus (-) end', C: 'Barbed end', D: 'Pointed end' },
    correctAnswer: ['B'], explanation: 'Dyneins are minus-end directed motor proteins, meaning they transport cargo from the cell periphery toward the microtubule-organizing center (MTOC), such as the centrosome.'
  },
  {
    id: 'csir_b9', examType: 'CSIR', subject: 'Genetics', topic: 'Operon Model', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'In the context of the lac operon, what is the role of allolactose?',
    options: { A: 'It is a co-repressor', B: 'It binds to the operator sequence', C: 'It is an inducer', D: 'It binds to the CAP protein' },
    correctAnswer: ['C'], explanation: 'Allolactose, an isomer of lactose, acts as an inducer by binding to the lac repressor protein. This causes a conformational change in the repressor, preventing it from binding to the operator and thus allowing transcription of the operon.'
  },
  {
    id: 'csir_b10', examType: 'CSIR', subject: 'Immunology', topic: 'Cytokines', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'Which cytokine is a major pro-inflammatory cytokine and also an endogenous pyrogen (fever-inducer)?',
    options: { A: 'IL-10', B: 'TGF-β', C: 'IL-4', D: 'IL-1' },
    correctAnswer: ['D'], explanation: 'Interleukin-1 (IL-1) is a potent pro-inflammatory cytokine produced by macrophages and other cells. It acts on the hypothalamus to induce fever and stimulates the production of acute-phase proteins.'
  },
  {
    id: 'csir_b11', examType: 'CSIR', subject: 'Plant Sciences', topic: 'Plant Hormones', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'The "triple response" in seedlings (inhibition of stem elongation, promotion of lateral swelling, and horizontal growth) is a classic response to which hormone?',
    options: { A: 'Auxin', B: 'Gibberellin', C: 'Cytokinin', D: 'Ethylene' },
    correctAnswer: ['D'], explanation: 'The triple response is a characteristic assay for the presence and effect of ethylene, a gaseous hormone that helps seedlings navigate obstacles while growing underground.'
  },
  {
    id: 'csir_b12', examType: 'CSIR', subject: 'Animal Physiology', topic: 'Kidney Function', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'The hormone ADH (antidiuretic hormone) increases water reabsorption in the kidney by acting on the:',
    options: { A: 'Proximal convoluted tubule', B: 'Loop of Henle', C: 'Collecting ducts and distal tubules', D: 'Glomerulus' },
    correctAnswer: ['C'], explanation: 'ADH increases the permeability of the collecting ducts and distal convoluted tubules to water by promoting the insertion of aquaporin-2 water channels into the apical membrane.'
  },
  {
    id: 'csir_b13', examType: 'CSIR', subject: 'Biochemistry', topic: 'Lipids', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'Which of the following lipoproteins is primarily responsible for transporting cholesterol from peripheral tissues back to the liver?',
    options: { A: 'Chylomicrons', B: 'VLDL', C: 'LDL', D: 'HDL' },
    correctAnswer: ['D'], explanation: 'High-density lipoprotein (HDL) is involved in reverse cholesterol transport, picking up excess cholesterol from tissues and delivering it to the liver for excretion or recycling.'
  },
  {
    id: 'csir_b14', examType: 'CSIR', subject: 'Cell Biology', topic: 'Cell Adhesion', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'Desmosomes are cell junctions that provide mechanical strength to tissues. They are connected to which type of cytoskeletal filaments?',
    options: { A: 'Actin filaments', B: 'Microtubules', C: 'Intermediate filaments', D: 'Myosin filaments' },
    correctAnswer: ['C'], explanation: 'Desmosomes anchor to intermediate filaments (such as keratins in epithelial cells), creating a strong, continuous network across the tissue that resists mechanical stress.'
  },
  {
    id: 'csir_b15', examType: 'CSIR', subject: 'Genetics', topic: 'Transcription', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'In eukaryotes, RNA Polymerase III is responsible for transcribing which types of genes?',
    options: { A: 'All protein-coding genes', B: 'Large ribosomal RNAs (18S, 5.8S, 28S)', C: 'tRNA, 5S rRNA, and some small nuclear RNAs', D: 'MicroRNAs and siRNAs' },
    correctAnswer: ['C'], explanation: 'RNA Polymerase III has a specialized role in transcribing genes for small, functional RNAs, including transfer RNAs (tRNAs), the 5S ribosomal RNA, and U6 snRNA.'
  },
  {
    id: 'csir_b16', examType: 'CSIR', subject: 'Biochemistry', topic: 'Amino Acids', difficulty: 'Easy', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'Which of the following amino acids has a side chain that can form a disulfide bond?',
    options: { A: 'Methionine', B: 'Serine', C: 'Cysteine', D: 'Proline' },
    correctAnswer: ['C'], explanation: 'The thiol group (-SH) in the side chain of cysteine can be oxidized to form a disulfide bond (-S-S-) with another cysteine residue, which is important for stabilizing protein structure.'
  },
  {
    id: 'csir_b17', examType: 'CSIR', subject: 'Cell Biology', topic: 'Membrane Transport', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'The GLUT4 transporter, which facilitates glucose uptake in muscle and adipose cells, is translocated to the plasma membrane in response to:',
    options: { A: 'Glucagon', B: 'Insulin', C: 'Epinephrine', D: 'Cortisol' },
    correctAnswer: ['B'], explanation: 'Insulin signaling triggers a cascade that leads to the fusion of vesicles containing GLUT4 transporters with the plasma membrane, thereby increasing glucose uptake from the blood.'
  },
  {
    id: 'csir_b18', examType: 'CSIR', subject: 'Genetics', topic: 'Epigenetics', difficulty: 'Hard', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'Genomic imprinting is an epigenetic phenomenon that results in:',
    options: { A: 'Expression of an allele from only one of the two parental chromosomes', B: 'Inactivation of one X chromosome in females', C: 'Silencing of transposons', D: 'Increased mutation rates' },
    correctAnswer: ['A'], explanation: 'Genomic imprinting involves monoallelic gene expression, where the expression of a gene depends on whether it was inherited from the mother or the father, due to parent-of-origin specific epigenetic marks.'
  },
  {
    id: 'csir_b19', examType: 'CSIR', subject: 'Plant Sciences', topic: 'Nitrogen Fixation', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'In the symbiotic relationship between legumes and rhizobia, what is the role of leghemoglobin?',
    options: { A: 'To directly fix atmospheric nitrogen', B: 'To provide carbohydrates to the bacteria', C: 'To act as an oxygen buffer, protecting nitrogenase', D: 'To signal the plant to form nodules' },
    correctAnswer: ['C'], explanation: 'Leghemoglobin is a high-affinity oxygen-binding protein that maintains a very low concentration of free oxygen in the root nodule, which is necessary to protect the oxygen-sensitive nitrogenase enzyme while still allowing for bacterial respiration.'
  },
  {
    id: 'csir_b20', examType: 'CSIR', subject: 'Animal Physiology', topic: 'Respiration', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'Most of the carbon dioxide in the blood is transported as:',
    options: { A: 'Dissolved CO2 gas', B: 'Carbaminohemoglobin', C: 'Bicarbonate ions (HCO3-)', D: 'Carbonic acid' },
    correctAnswer: ['C'], explanation: 'Approximately 70% of CO2 is converted to bicarbonate ions in red blood cells by the enzyme carbonic anhydrase. These ions are then transported in the plasma.'
  },
  {
    id: 'csir_b21', examType: 'CSIR', subject: 'Biochemistry', topic: 'Glycolysis', difficulty: 'Easy', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'Which enzyme catalyzes the rate-limiting step of glycolysis?',
    options: { A: 'Hexokinase', B: 'Phosphofructokinase-1 (PFK-1)', C: 'Aldolase', D: 'Pyruvate kinase' },
    correctAnswer: ['B'], explanation: 'PFK-1 catalyzes the irreversible phosphorylation of fructose-6-phosphate to fructose-1,6-bisphosphate. This is the main commitment step and is highly regulated, making it the rate-limiting enzyme of glycolysis.'
  },
  {
    id: 'csir_b22', examType: 'CSIR', subject: 'Immunology', topic: 'Hypersensitivity', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'The tuberculin skin test (Mantoux test) is a classic example of which type of hypersensitivity reaction?',
    options: { A: 'Type I (Anaphylactic)', B: 'Type II (Cytotoxic)', C: 'Type III (Immune Complex)', D: 'Type IV (Delayed-Type)' },
    correctAnswer: ['D'], explanation: 'Delayed-type hypersensitivity (DTH) is a cell-mediated response that takes 24-72 hours to develop. It is mediated by T-cells (specifically Th1 cells) and macrophages, as seen in the reaction to tuberculin.'
  },
  {
    id: 'csir_b23', examType: 'CSIR', subject: 'Cell Biology', topic: 'Apoptosis', difficulty: 'Medium', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'The Bcl-2 family of proteins regulates apoptosis primarily by controlling the:',
    options: { A: 'Activation of death receptors', B: 'Permeability of the mitochondrial outer membrane', C: 'Splicing of caspase mRNA', D: 'Degradation of p53' },
    correctAnswer: ['B'], explanation: 'The balance between pro-apoptotic (e.g., Bax, Bak) and anti-apoptotic (e.g., Bcl-2, Bcl-XL) proteins of the Bcl-2 family determines whether mitochondrial outer membrane permeabilization (MOMP) occurs, leading to the release of cytochrome c and activation of the intrinsic apoptotic pathway.'
  },
  {
    id: 'csir_b24', examType: 'CSIR', subject: 'Genetics', topic: 'Population Genetics', difficulty: 'Hard', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'Genetic drift refers to random fluctuations in allele frequencies. Its effect is most pronounced in:',
    options: { A: 'Large populations', B: 'Small populations', C: 'Populations with high mutation rates', D: 'Populations undergoing migration' },
    correctAnswer: ['B'], explanation: 'Genetic drift is a stochastic process. In small populations, random chance can lead to the loss or fixation of alleles much more quickly than in large populations, where the effect of random sampling error is smaller.'
  },
  {
    id: 'csir_b25', examType: 'CSIR', subject: 'Animal Physiology', topic: 'Muscle Contraction', difficulty: 'Easy', questionType: 'MCQ', part: 'B', marks: 2,
    questionText: 'The release of which ion from the sarcoplasmic reticulum triggers muscle contraction?',
    options: { A: 'Sodium (Na+)', B: 'Potassium (K+)', C: 'Calcium (Ca2+)', D: 'Chloride (Cl-)' },
    correctAnswer: ['C'], explanation: 'An action potential triggers the release of Ca2+ from the sarcoplasmic reticulum. Calcium then binds to troponin, causing a conformational change that moves tropomyosin and exposes the myosin-binding sites on actin, allowing contraction to occur.'
  },

  // Part C (Analytical - 25 questions, 4 marks each)
  {
    id: 'csir_c1', examType: 'CSIR', subject: 'Biochemistry', topic: 'Enzyme Kinetics', difficulty: 'Hard', questionType: 'MSQ', part: 'C', marks: 4,
    questionText: 'An enzyme follows Michaelis-Menten kinetics. In the presence of a reversible inhibitor, the Lineweaver-Burk plot shows intersecting lines on the y-axis. Which of the following statements must be true?',
    options: { A: 'The inhibitor is competitive.', B: 'The Vmax is unchanged.', C: 'The apparent Km increases.', D: 'The inhibitor binds only to the free enzyme at the active site.' },
    correctAnswer: ['A', 'C', 'D'], explanation: 'Lines intersecting on the y-axis in a Lineweaver-Burk plot are characteristic of competitive inhibition. In this mode, Vmax remains the same, but the apparent Km increases because higher substrate concentrations are needed to outcompete the inhibitor. Competitive inhibitors bind reversibly to the active site of the free enzyme.'
  },
  {
    id: 'csir_c2', examType: 'CSIR', subject: 'Genetics', topic: 'Molecular Cloning', difficulty: 'Hard', questionType: 'MSQ', part: 'C', marks: 4,
    questionText: 'You want to clone a eukaryotic gene (which contains introns) into E. coli to produce its protein product. Which of the following are necessary for this process?',
    options: { A: 'A genomic DNA library of the eukaryote', B: 'Reverse transcriptase to synthesize cDNA', C: 'An expression vector with a prokaryotic promoter', D: 'Splicing machinery in the E. coli host' },
    correctAnswer: ['B', 'C'], explanation: 'Since E. coli cannot splice introns, you must start with mature mRNA and use reverse transcriptase to create intron-free cDNA. This cDNA must then be cloned into an expression vector that has a prokaryotic promoter (like lac or T7) to drive transcription in the bacterial host.'
  },
   {
    id: 'csir_c3', examType: 'CSIR', subject: 'Cell Biology', topic: 'Cell Cycle Regulation', difficulty: 'Hard', questionType: 'MSQ', part: 'C', marks: 4,
    questionText: 'A cell is arrested at the G2/M checkpoint. Which of the following conditions could be responsible for this arrest?',
    options: { A: 'Presence of unreplicated DNA', B: 'Activation of the anaphase-promoting complex (APC/C)', C: 'High activity of the Cyclin B-CDK1 complex', D: 'Presence of damaged DNA' },
    correctAnswer: ['A', 'D'], explanation: 'The G2/M checkpoint ensures that the cell does not enter mitosis until DNA is fully replicated and any damage has been repaired. Both unreplicated and damaged DNA activate signaling pathways (e.g., involving ATM/ATR kinases) that inhibit the activation of the Cyclin B-CDK1 complex, thus causing arrest at this checkpoint.'
  },
  {
    id: 'csir_c4', examType: 'CSIR', subject: 'Plant Sciences', topic: 'Photoperiodism', difficulty: 'Hard', questionType: 'MCQ', part: 'C', marks: 4,
    questionText: 'A short-day plant (critical night length 12 hours) is subjected to a light/dark cycle of 10h light / 14h dark. A 5-minute flash of red light is given 7 hours into the dark period. What is the expected outcome?',
    options: { A: 'The plant will flower.', B: 'The plant will not flower.', C: 'The plant will flower if the red light flash is followed immediately by a far-red light flash.', D: 'Flowering is independent of the light flash.' },
    correctAnswer: ['C'], explanation: 'The 14h dark period is long enough to induce flowering. However, the red light flash interrupts the long night, making the plant perceive two short nights, which inhibits flowering. Phytochrome mediates this effect. Red light converts Pr to Pfr (the active form), which inhibits flowering in SDPs. A subsequent flash of far-red light converts Pfr back to Pr, reversing the inhibition and allowing the plant to flower.'
  },
  {
    id: 'csir_c5', examType: 'CSIR', subject: 'Immunology', topic: 'Monoclonal Antibodies', difficulty: 'Hard', questionType: 'MSQ', part: 'C', marks: 4,
    questionText: 'Which of the following are key features of hybridoma technology for producing monoclonal antibodies?',
    options: { A: 'Fusion of B cells with immortal myeloma cells', B: 'Selection of hybrid cells using HAT medium', C: 'Immunization of an animal to generate antibody-producing plasma cells', D: 'Screening of hybridoma supernatants for the desired antibody specificity' },
    correctAnswer: ['A', 'B', 'C', 'D'], explanation: 'All four steps are critical. An animal is immunized (C), its spleen cells (containing B cells/plasma cells) are harvested and fused with myeloma cells (A). The fused hybridomas are selected in HAT medium (B), and then individual clones are screened to find one that produces the desired high-affinity antibody (D).'
  },
  {
    id: 'csir_c6', examType: 'CSIR', subject: 'Animal Physiology', topic: 'Action Potential', difficulty: 'Hard', questionType: 'MCQ', part: 'C', marks: 4,
    questionText: 'Tetrodotoxin (TTX) is a potent neurotoxin that blocks voltage-gated sodium channels. How would application of TTX affect a neuron\'s action potential?',
    options: { A: 'It would prevent the depolarization phase.', B: 'It would prolong the repolarization phase.', C: 'It would increase the resting membrane potential.', D: 'It would have no effect on the action potential.' },
    correctAnswer: ['A'], explanation: 'The rapid influx of Na+ through voltage-gated sodium channels is responsible for the depolarization (rising) phase of the action potential. By blocking these channels, TTX prevents depolarization, thereby blocking the generation of action potentials entirely.'
  },
  {
    id: 'csir_c7', examType: 'CSIR', subject: 'Genetics', topic: 'Pedigree Analysis', difficulty: 'Hard', questionType: 'MCQ', part: 'C', marks: 4,
    questionText: 'A pedigree for a rare human disease shows that affected individuals appear in every generation, and affected fathers have unaffected daughters. This pattern strongly suggests which mode of inheritance?',
    options: { A: 'Autosomal recessive', B: 'Autosomal dominant', C: 'X-linked recessive', D: 'X-linked dominant' },
    correctAnswer: ['B'], explanation: 'Appearing in every generation suggests a dominant trait. The key information is that an affected father has an unaffected daughter. This rules out X-linked dominant inheritance, because an affected father would pass his affected X chromosome to all his daughters, making them all affected. Therefore, the mode of inheritance must be autosomal dominant.'
  },
  {
    id: 'csir_c8', examType: 'CSIR', subject: 'Biochemistry', topic: 'Protein Purification', difficulty: 'Hard', questionType: 'MCQ', part: 'C', marks: 4,
    questionText: 'You are trying to purify a recombinant protein with a pI of 8.5 from a mixture of E. coli proteins (most of which have pI < 7). Which chromatography technique would be most effective as the first step?',
    options: { A: 'Gel filtration chromatography', B: 'Anion exchange chromatography at pH 7.0', C: 'Cation exchange chromatography at pH 7.0', D: 'Affinity chromatography using a glucose column' },
    correctAnswer: ['C'], explanation: 'At pH 7.0, which is below the protein\'s pI of 8.5, the protein will have a net positive charge. Most contaminating E. coli proteins will have a net negative charge. Therefore, using a cation exchange column (with a negative matrix) at pH 7.0 will allow the target protein to bind while most contaminants flow through.'
  },
  {
    id: 'csir_c9', examType: 'CSIR', subject: 'Cell Biology', topic: 'Signal Transduction', difficulty: 'Hard', questionType: 'MSQ', part: 'C', marks: 4,
    questionText: 'Activation of a G-protein coupled receptor (GPCR) by its ligand can lead to which of the following downstream events?',
    options: { A: 'Dissociation of Gα from Gβγ subunits', B: 'Activation of adenylyl cyclase by Gαs', C: 'Activation of phospholipase C by Gαq', D: 'Direct phosphorylation of the receptor by a G-protein' },
    correctAnswer: ['A', 'B', 'C'], explanation: 'Ligand binding causes the GPCR to act as a GEF for the G-protein, promoting GDP/GTP exchange on the Gα subunit. This causes Gα to dissociate from the Gβγ dimer. Depending on the type of Gα subunit, it can then activate effectors like adenylyl cyclase (Gαs) or phospholipase C (Gαq). G-proteins do not directly phosphorylate the receptor.'
  },
  {
    id: 'csir_c10', examType: 'CSIR', subject: 'Immunology', topic: 'T-cell Development', difficulty: 'Hard', questionType: 'MCQ', part: 'C', marks: 4,
    questionText: 'During T-cell development in the thymus, positive selection ensures that T-cells are:',
    options: { A: 'Self-tolerant', B: 'Able to recognize self-MHC molecules', C: 'Able to secrete cytokines', D: 'Apoptotic' },
    correctAnswer: ['B'], explanation: 'Positive selection is the process where thymocytes are tested for their ability to bind to self-MHC molecules. Only cells that can recognize self-MHC with low affinity survive; this ensures the resulting T-cells will be able to interact with antigen-presenting cells in the periphery. Negative selection is the process that ensures self-tolerance.'
  },
  {
    id: 'csir_c11', examType: 'CSIR', subject: 'Genetics', topic: 'DNA Repair', difficulty: 'Hard', questionType: 'MCQ', part: 'C', marks: 4,
    questionText: 'A patient with Xeroderma pigmentosum is highly susceptible to skin cancer due to a defect in which DNA repair pathway?',
    options: { A: 'Mismatch repair (MMR)', B: 'Base excision repair (BER)', C: 'Nucleotide excision repair (NER)', D: 'Non-homologous end joining (NHEJ)' },
    correctAnswer: ['C'], explanation: 'Nucleotide excision repair (NER) is the primary pathway for removing bulky DNA lesions, such as pyrimidine dimers caused by UV radiation. Defects in NER genes lead to Xeroderma pigmentosum, where individuals cannot repair UV-induced DNA damage, leading to a very high incidence of skin cancer.'
  },
  {
    id: 'csir_c12', examType: 'CSIR', subject: 'Evolution', topic: 'Speciation', difficulty: 'Hard', questionType: 'MCQ', part: 'C', marks: 4,
    questionText: 'The formation of the Isthmus of Panama separated the Atlantic and Pacific populations of many marine species, leading to the evolution of new, distinct species. This is an example of:',
    options: { A: 'Sympatric speciation', B: 'Parapatric speciation', C: 'Allopatric speciation', D: 'Peripatric speciation' },
    correctAnswer: ['C'], explanation: 'Allopatric speciation occurs when a population is divided by a physical, geographic barrier (vicariance), which prevents gene flow. The separated populations then evolve independently, accumulating genetic differences that lead to reproductive isolation.'
  },
  {
    id: 'csir_c13', examType: 'CSIR', subject: 'Biochemistry', topic: 'Metabolic Regulation', difficulty: 'Hard', questionType: 'MSQ', part: 'C', marks: 4,
    questionText: 'During a fasting state, which of the following metabolic changes occur?',
    options: { A: 'Increased glucagon secretion', B: 'Increased glycogenolysis in the liver', C: 'Increased gluconeogenesis from amino acids and lactate', D: 'Increased fatty acid synthesis in the liver' },
    correctAnswer: ['A', 'B', 'C'], explanation: 'During fasting, low blood glucose triggers glucagon release. Glucagon stimulates the liver to break down its glycogen stores (glycogenolysis) and to synthesize glucose from non-carbohydrate precursors (gluconeogenesis) to maintain blood glucose levels. Fatty acid synthesis is an anabolic process that is inhibited during fasting.'
  },
  {
    id: 'csir_c14', examType: 'CSIR', subject: 'Ecology', topic: 'Population Growth', difficulty: 'Hard', questionType: 'MCQ', part: 'C', marks: 4,
    questionText: 'In the logistic growth model, dN/dt = rN(1 - N/K), the population growth rate (dN/dt) is highest when:',
    options: { A: 'N is very small', B: 'N = K', C: 'N = K/2', D: 'N > K' },
    correctAnswer: ['C'], explanation: 'The logistic growth curve is sigmoidal. The growth rate is low at small N, increases to a maximum, and then decreases as N approaches the carrying capacity K. Mathematically, the maximum of the function dN/dt occurs at the inflection point, which is when N = K/2.'
  },
  {
    id: 'csir_c15', examType: 'CSIR', subject: 'Genetics', topic: 'Gene Mapping', difficulty: 'Hard', questionType: 'MCQ', part: 'C', marks: 4,
    questionText: 'In a three-point test cross, the two least frequent classes of progeny correspond to the:',
    options: { A: 'Parental types', B: 'Single crossover events', C: 'Double crossover events', D: 'Non-disjunction events' },
    correctAnswer: ['C'], explanation: 'The frequency of progeny is proportional to the frequency of recombination events. Since a double crossover event requires two simultaneous crossovers between the three genes, it is the rarest event, and therefore the double-crossover progeny are the least numerous.'
  },
  {
    id: 'csir_c16', examType: 'CSIR', subject: 'Plant Sciences', topic: 'Secondary Metabolites', difficulty: 'Hard', questionType: 'MCQ', part: 'C', marks: 4,
    questionText: 'Alkaloids are a diverse group of plant secondary metabolites that are known for their physiological effects. They are characterized by the presence of:',
    options: { A: 'A phenolic ring', B: 'A terpene backbone', C: 'A nitrogen atom in a heterocyclic ring', D: 'A flavonoid structure' },
    correctAnswer: ['C'], explanation: 'The defining feature of most alkaloids (e.g., morphine, caffeine, nicotine) is the presence of at least one nitrogen atom incorporated into a heterocyclic ring. They are typically derived from amino acids.'
  },
  {
    id: 'csir_c17', examType: 'CSIR', subject: 'Biochemistry', topic: 'Photosynthesis', difficulty: 'Hard', questionType: 'MCQ', part: 'C', marks: 4,
    questionText: 'How many ATP and NADPH molecules are required in the Calvin cycle to produce one molecule of glucose?',
    options: { A: '18 ATP and 12 NADPH', B: '12 ATP and 18 NADPH', C: '6 ATP and 6 NADPH', D: '3 ATP and 2 NADPH' },
    correctAnswer: ['A'], explanation: 'The synthesis of one molecule of glucose (a 6-carbon sugar) requires 6 turns of the Calvin cycle. Each turn uses 3 ATP and 2 NADPH. Therefore, the total requirement is 6 * 3 = 18 ATP and 6 * 2 = 12 NADPH.'
  },
  {
    id: 'csir_c18', examType: 'CSIR', subject: 'Cell Biology', topic: 'Cell Signaling', difficulty: 'Hard', questionType: 'MSQ', part: 'C', marks: 4,
    questionText: 'Receptor Tyrosine Kinases (RTKs) are activated by ligand binding, which leads to dimerization and autophosphorylation. Which of the following statements about RTK signaling are correct?',
    options: { A: 'Phosphorylated tyrosine residues serve as docking sites for proteins with SH2 domains.', B: 'The Ras protein is often activated downstream of RTKs.', C: 'RTK signaling is typically terminated by receptor internalization and degradation.', D: 'RTKs directly activate G-proteins.' },
    correctAnswer: ['A', 'B', 'C'], explanation: 'Upon activation, RTKs phosphorylate each other, creating binding sites for adaptor proteins with SH2 or PTB domains (A). This often leads to the activation of the Ras-MAPK pathway (B). The signal is attenuated by endocytosis and lysosomal degradation of the receptor (C). RTKs are a separate class of receptors and do not directly activate heterotrimeric G-proteins, which are linked to GPCRs.'
  },
  {
    id: 'csir_c19', examType: 'CSIR', subject: 'Immunology', topic: 'V(D)J Recombination', difficulty: 'Hard', questionType: 'MCQ', part: 'C', marks: 4,
    questionText: 'The process of V(D)J recombination, which generates diversity in antigen receptors, is initiated by which proteins?',
    options: { A: 'DNA Polymerase and Ligase', B: 'RAG-1 and RAG-2', C: 'ATM and ATR', D: 'MHC Class I and II' },
    correctAnswer: ['B'], explanation: 'The Recombination-Activating Genes (RAG-1 and RAG-2) encode the lymphoid-specific enzymes that recognize recombination signal sequences (RSSs) and introduce the double-strand breaks necessary to initiate V(D)J recombination.'
  },
  {
    id: 'csir_c20', examType: 'CSIR', subject: 'Genetics', topic: 'Transposable Elements', difficulty: 'Hard', questionType: 'MCQ', part: 'C', marks: 4,
    questionText: 'Class I transposable elements (retrotransposons) move via a "copy and paste" mechanism that involves:',
    options: { A: 'A DNA intermediate and transposase enzyme', B: 'An RNA intermediate and reverse transcriptase', C: 'Homologous recombination', D: 'Site-specific recombination' },
    correctAnswer: ['B'], explanation: 'Retrotransposons are transcribed into an RNA intermediate. This RNA is then reverse-transcribed into a DNA copy by reverse transcriptase, and this new DNA copy is inserted into a different location in the genome.'
  },
  {
    id: 'csir_c21', examType: 'CSIR', subject: 'Animal Physiology', topic: 'Hormonal Regulation', difficulty: 'Hard', questionType: 'MSQ', part: 'C', marks: 4,
    questionText: 'Which of the following hormones are derived from the amino acid tyrosine?',
    options: { A: 'Insulin', B: 'Epinephrine (Adrenaline)', C: 'Thyroxine (T4)', D: 'Cortisol' },
    correctAnswer: ['B', 'C'], explanation: 'The catecholamines (epinephrine, norepinephrine) and the thyroid hormones (thyroxine, triiodothyronine) are both synthesized from the amino acid tyrosine. Insulin is a peptide hormone, and cortisol is a steroid hormone derived from cholesterol.'
  },
  {
    id: 'csir_c22', examType: 'CSIR', subject: 'Evolution', topic: 'Molecular Clock', difficulty: 'Hard', questionType: 'MCQ', part: 'C', marks: 4,
    questionText: 'The molecular clock hypothesis is based on the assumption that:',
    options: { A: 'All genes evolve at the same rate.', B: 'The rate of molecular evolution is constant over time for a given gene.', C: 'Beneficial mutations occur at a regular rate.', D: 'All mutations are deleterious.' },
    correctAnswer: ['B'], explanation: 'The molecular clock proposes that for any given gene, the number of nucleotide or amino acid substitutions is proportional to the time since the species last shared a common ancestor. This relies on the assumption of a relatively constant rate of neutral evolution for that gene.'
  },
  {
    id: 'csir_c23', examType: 'CSIR', subject: 'Biochemistry', topic: 'Free Energy', difficulty: 'Hard', questionType: 'MCQ', part: 'C', marks: 4,
    questionText: 'A metabolic reaction has a standard free energy change (ΔG°\') of +2.5 kJ/mol. This reaction can still proceed in the forward direction in the cell if:',
    options: { A: 'The concentration of reactants is much lower than the products.', B: 'The concentration of products is kept very low by subsequent reactions.', C: 'An enzyme is added.', D: 'The temperature is significantly increased.' },
    correctAnswer: ['B'], explanation: 'The actual free energy change (ΔG) depends on both ΔG°\' and the reactant/product concentrations (ΔG = ΔG°\' + RTln([P]/[R])). Even if ΔG°\' is positive, ΔG can become negative (making the reaction spontaneous) if the product concentration is kept very low relative to the reactant concentration.'
  },
  {
    id: 'csir_c24', examType: 'CSIR', subject: 'Cell Biology', topic: 'Protein Trafficking', difficulty: 'Hard', questionType: 'MCQ', part: 'C', marks: 4,
    questionText: 'Proteins destined for the lysosome are tagged in the Golgi apparatus with which specific carbohydrate marker?',
    options: { A: 'N-acetylglucosamine', B: 'Mannose-6-phosphate', C: 'Sialic acid', D: 'Galactose' },
    correctAnswer: ['B'], explanation: 'In the cis-Golgi, lysosomal hydrolases are specifically recognized and phosphorylated on mannose residues to form mannose-6-phosphate (M6P). This M6P tag is then recognized by M6P receptors in the trans-Golgi, which directs the proteins to the lysosome.'
  },
  {
    id: 'csir_c25', examType: 'CSIR', subject: 'Ecology', topic: 'Species Interaction', difficulty: 'Hard', questionType: 'MCQ', part: 'C', marks: 4,
    questionText: 'Gause\'s competitive exclusion principle states that two species cannot coexist indefinitely if they:',
    options: { A: 'Are in a predator-prey relationship.', B: 'Occupy the same trophic level.', C: 'Are limited by the same resource.', D: 'Have different reproductive strategies.' },
    correctAnswer: ['C'], explanation: 'The competitive exclusion principle posits that two species competing for the same limiting resource cannot coexist at constant population values, if other ecological factors remain constant. When one species has even the slightest advantage over another, the one with the advantage will dominate in the long run.'
  },
];

// GATE questions (60 total)
export const gateQuestions: Question[] = [
  // General Aptitude (10 questions: 5x1 mark, 5x2 marks)
  {
    id: 'gate_ga1', examType: 'GATE', subject: 'General Aptitude', topic: 'Verbal Ability', difficulty: 'Easy', questionType: 'MCQ', marks: 1,
    questionText: 'Choose the word that is most nearly OPPOSITE in meaning to "CANDID".',
    options: { A: 'Honest', B: 'Secretive', C: 'Loud', D: 'Simple' },
    correctAnswer: ['B'], explanation: 'Candid means truthful and straightforward. Secretive is the most direct opposite.'
  },
  {
    id: 'gate_ga2', examType: 'GATE', subject: 'General Aptitude', topic: 'Numerical Ability', difficulty: 'Easy', questionType: 'MCQ', marks: 1,
    questionText: 'The ratio of two numbers is 3:4 and their sum is 420. The greater of the two numbers is:',
    options: { A: '180', B: '240', C: '300', D: '320' },
    correctAnswer: ['B'], explanation: 'Let the numbers be 3x and 4x. Then 3x + 4x = 420, so 7x = 420, and x = 60. The greater number is 4x = 4 * 60 = 240.'
  },
  {
    id: 'gate_ga3', examType: 'GATE', subject: 'General Aptitude', topic: 'Spatial Aptitude', difficulty: 'Easy', questionType: 'MCQ', marks: 1,
    questionText: 'Which of the following figures is the mirror image of the given figure (XY is the mirror)? (Figure shows letter F)',
    options: { A: 'A vertically flipped F', B: 'A horizontally flipped F', C: 'An inverted F', D: 'The same figure F' },
    correctAnswer: ['B'], explanation: 'A mirror image is a lateral inversion, meaning it is flipped horizontally.'
  },
  {
    id: 'gate_ga4', examType: 'GATE', subject: 'General Aptitude', topic: 'Verbal Analogy', difficulty: 'Easy', questionType: 'MCQ', marks: 1,
    questionText: 'Melt : Liquid :: Freeze : ?',
    options: { A: 'Ice', B: 'Solid', C: 'Condense', D: 'Crystal' },
    correctAnswer: ['B'], explanation: 'Melting is the process that turns a substance into a liquid state. Freezing is the process that turns it into a solid state.'
  },
  {
    id: 'gate_ga5', examType: 'GATE', subject: 'General Aptitude', topic: 'Logical Deduction', difficulty: 'Easy', questionType: 'MCQ', marks: 1,
    questionText: 'Statement: All scientists are hardworking. Conclusion I: No hardworking person is a scientist. Conclusion II: All hardworking persons are scientists.',
    options: { A: 'Only I follows', B: 'Only II follows', C: 'Both I and II follow', D: 'Neither I nor II follows' },
    correctAnswer: ['D'], explanation: 'The statement implies that the set of scientists is a subset of the set of hardworking people. It does not mean all hardworking people are scientists, nor that no hardworking person is a scientist.'
  },
  {
    id: 'gate_ga6', examType: 'GATE', subject: 'General Aptitude', topic: 'Numerical Computation', difficulty: 'Medium', questionType: 'MCQ', marks: 2,
    questionText: 'A man buys an article for ₹27.50 and sells it for ₹28.60. His gain percent is:',
    options: { A: '2.5%', B: '3%', C: '4%', D: '5%' },
    correctAnswer: ['C'], explanation: 'Gain = 28.60 - 27.50 = 1.10. Gain % = (Gain / Cost Price) * 100 = (1.10 / 27.50) * 100 = 4%.'
  },
  {
    id: 'gate_ga7', examType: 'GATE', subject: 'General Aptitude', topic: 'Reading Comprehension', difficulty: 'Medium', questionType: 'MCQ', marks: 2,
    questionText: 'The passage suggests that the main reason for the decline of a certain species is habitat loss due to urbanization. Which action would be most effective in conserving the species?',
    options: { A: 'Starting a captive breeding program.', B: 'Protecting and restoring the species\' natural habitat.', C: 'Banning hunting of the species.', D: 'Introducing new food sources.' },
    correctAnswer: ['B'], explanation: 'If habitat loss is the main reason for decline, the most direct and effective conservation action is to address that root cause by protecting the remaining habitat.'
  },
  {
    id: 'gate_ga8', examType: 'GATE', subject: 'General Aptitude', topic: 'Quantitative Aptitude', difficulty: 'Medium', questionType: 'MCQ', marks: 2,
    questionText: 'What is the probability of getting a sum of 9 from two throws of a dice?',
    options: { A: '1/6', B: '1/8', C: '1/9', D: '1/12' },
    correctAnswer: ['C'], explanation: 'Total outcomes = 6 * 6 = 36. Favorable outcomes for a sum of 9 are (3,6), (4,5), (5,4), (6,3). There are 4 favorable outcomes. Probability = 4/36 = 1/9.'
  },
  {
    id: 'gate_ga9', examType: 'GATE', subject: 'General Aptitude', topic: 'Analytical Aptitude', difficulty: 'Hard', questionType: 'MCQ', marks: 2,
    questionText: 'If "SYSTEM" is coded as "SYSMET", then "NEARER" will be coded as:',
    options: { A: 'AENRER', B: 'RDEARN', C: 'NEAREN', D: 'AENRRE' },
    correctAnswer: ['A'], explanation: 'The first and last three letters are reversed. S Y S -> S Y S and T E M -> M E T becomes SYSMET. For NEARER, N E A -> A E N and R E R -> R E R becomes AENRER.'
  },
  {
    id: 'gate_ga10', examType: 'GATE', subject: 'General Aptitude', topic: 'Sentence Correction', difficulty: 'Medium', questionType: 'MCQ', marks: 2,
    questionText: 'The committee had a long discussion but could not agree ____ a conclusion.',
    options: { A: 'to', B: 'at', C: 'on', D: 'with' },
    correctAnswer: ['C'], explanation: 'The correct preposition to use with "agree" in this context is "on". "Agree on a conclusion" is the standard idiomatic expression.'
  },
  
  // Core Subject (50 questions)
  {
    id: 'gate_bt1', examType: 'GATE', subject: 'Bioprocess Engineering', topic: 'Sterilization', difficulty: 'Medium', questionType: 'MCQ', marks: 1,
    questionText: 'The thermal death of microorganisms is best described by a:',
    options: { A: 'Zero-order kinetics', B: 'First-order kinetics', C: 'Second-order kinetics', D: 'Michaelis-Menten kinetics' },
    correctAnswer: ['B'], explanation: 'Thermal sterilization kinetics follows a first-order reaction, meaning the rate of death is directly proportional to the number of viable microorganisms present at that time.'
  },
  {
    id: 'gate_bt2', examType: 'GATE', subject: 'Recombinant DNA Technology', topic: 'Vectors', difficulty: 'Medium', questionType: 'MCQ', marks: 1,
    questionText: 'A plasmid vector must have which of the following to be useful in cloning?',
    options: { A: 'An origin of replication (ori)', B: 'A centromere', C: 'Introns', D: 'A telomere' },
    correctAnswer: ['A'], explanation: 'An origin of replication (ori) is essential for the plasmid to be replicated by the host cell\'s machinery, ensuring that the cloned gene is propagated.'
  },
  {
    id: 'gate_bt3', examType: 'GATE', subject: 'Immunology', topic: 'ELISA', difficulty: 'Medium', questionType: 'MCQ', marks: 1,
    questionText: 'In a direct ELISA, what is directly conjugated to the enzyme?',
    options: { A: 'The antigen', B: 'The primary antibody', C: 'The secondary antibody', D: 'The substrate' },
    correctAnswer: ['B'], explanation: 'In a direct ELISA, the primary antibody that binds to the target antigen is itself covalently linked to a reporter enzyme like HRP.'
  },
  {
    id: 'gate_bt4', examType: 'GATE', subject: 'Genetics', topic: 'PCR', difficulty: 'Medium', questionType: 'MCQ', marks: 2,
    questionText: 'Which of the following is the correct order of steps in a single cycle of Polymerase Chain Reaction (PCR)?',
    options: { A: 'Annealing, Denaturation, Extension', B: 'Denaturation, Extension, Annealing', C: 'Denaturation, Annealing, Extension', D: 'Extension, Denaturation, Annealing' },
    correctAnswer: ['C'], explanation: 'A PCR cycle consists of: 1. Denaturation (~95°C) to separate the DNA strands. 2. Annealing (~55-65°C) to allow primers to bind. 3. Extension (~72°C) for Taq polymerase to synthesize new strands.'
  },
  {
    id: 'gate_bt5', examType: 'GATE', subject: 'Biochemistry', topic: 'Protein Analysis', difficulty: 'Hard', questionType: 'MCQ', marks: 2,
    questionText: 'In SDS-PAGE, sodium dodecyl sulfate (SDS) is used to:',
    options: { A: 'Maintain the protein\'s native conformation', B: 'Impart a uniform positive charge', C: 'Impart a uniform negative charge and denature the protein', D: 'Stain the protein for visualization' },
    correctAnswer: ['C'], explanation: 'SDS is an anionic detergent that binds to proteins, causing them to denature and assume a uniform negative charge-to-mass ratio. This ensures that separation on the gel is based almost exclusively on molecular weight.'
  },
  {
    id: 'gate_bt6', examType: 'GATE', subject: 'Microbiology', topic: 'Bacterial Growth', difficulty: 'Medium', questionType: 'MSQ', marks: 2,
    questionText: 'Which of the following phases are part of a typical bacterial batch culture growth curve?',
    options: { A: 'Lag phase', B: 'Log (Exponential) phase', C: 'Stationary phase', D: 'Trophic phase' },
    correctAnswer: ['A', 'B', 'C'], explanation: 'The standard bacterial growth curve consists of the lag phase (adaptation), log phase (rapid division), stationary phase (growth rate equals death rate), and death phase. Trophic phase is not a standard term for this curve.'
  },
  {
    id: 'gate_bt7', examType: 'GATE', subject: 'Bioprocess Engineering', topic: 'Bioreactors', difficulty: 'Medium', questionType: 'MCQ', marks: 1,
    questionText: 'In a bioreactor, the "kLa" value represents the:',
    options: { A: 'Specific growth rate', B: 'Oxygen uptake rate', C: 'Volumetric oxygen transfer coefficient', D: 'Thermal death constant' },
    correctAnswer: ['C'], explanation: 'kLa is the volumetric oxygen transfer coefficient, a critical parameter in aerobic fermentations that measures the efficiency of oxygen transfer from the gas phase to the liquid phase.'
  },
  {
    id: 'gate_bt8', examType: 'GATE', subject: 'Recombinant DNA Technology', topic: 'Restriction Enzymes', difficulty: 'Medium', questionType: 'MCQ', marks: 2,
    questionText: 'Which type of restriction enzyme cuts DNA at a defined site away from its recognition sequence?',
    options: { A: 'Type I', B: 'Type II', C: 'Type III', D: 'Type IV' },
    correctAnswer: ['A'], explanation: 'Type I restriction enzymes recognize a specific sequence but cut the DNA randomly at a distant location (often >1000 bp away). Type II enzymes, which are most commonly used in molecular biology, cut at or near their recognition site.'
  },
  {
    id: 'gate_bt9', examType: 'GATE', subject: 'Immunology', topic: 'Opsonization', difficulty: 'Medium', questionType: 'MCQ', marks: 1,
    questionText: 'Opsonization is the process of:',
    options: { A: 'Clumping of cells', B: 'Coating a pathogen to enhance phagocytosis', C: 'Activating B cells', D: 'Creating pores in a pathogen\'s membrane' },
    correctAnswer: ['B'], explanation: 'Opsonization involves coating a pathogen with opsonins, such as antibodies (like IgG) or complement proteins (like C3b), which enhances their uptake by phagocytic cells like macrophages.'
  },
  {
    id: 'gate_bt10', examType: 'GATE', subject: 'Genetics', topic: 'Southern Blotting', difficulty: 'Medium', questionType: 'MCQ', marks: 2,
    questionText: 'Southern blotting is a technique used to detect a specific ____ sequence in a sample.',
    options: { A: 'DNA', B: 'RNA', C: 'Protein', D: 'Polysaccharide' },
    correctAnswer: ['A'], explanation: 'Southern blotting involves separating DNA fragments by gel electrophoresis, transferring them to a membrane, and then detecting a specific DNA sequence using a labeled probe. (Northern = RNA, Western = Protein).'
  },
  {
    id: 'gate_bt11', examType: 'GATE', subject: 'Biochemistry', topic: 'Enzymes', difficulty: 'Medium', questionType: 'MCQ', marks: 1,
    questionText: 'Apoenzyme is the ____ part of an enzyme.',
    options: { A: 'Prosthetic group', B: 'Protein', C: 'Cofactor', D: 'Holoenzyme' },
    correctAnswer: ['B'], explanation: 'An apoenzyme is the inactive protein component of an enzyme. It becomes an active holoenzyme when it binds to its required cofactor or coenzyme.'
  },
  {
    id: 'gate_bt12', examType: 'GATE', subject: 'Bioprocess Engineering', topic: 'Downstream Processing', difficulty: 'Medium', questionType: 'MCQ', marks: 2,
    questionText: 'Which of the following techniques is most suitable for separating proteins based on their net charge?',
    options: { A: 'Gel filtration chromatography', B: 'Affinity chromatography', C: 'Ion exchange chromatography', D: 'Dialysis' },
    correctAnswer: ['C'], explanation: 'Ion exchange chromatography separates molecules based on their net surface charge by using a charged stationary phase (either anion or cation exchanger).'
  },
  {
    id: 'gate_bt13', examType: 'GATE', subject: 'Microbiology', topic: 'Antibiotics', difficulty: 'Medium', questionType: 'MCQ', marks: 1,
    questionText: 'Penicillin inhibits bacterial growth by targeting the synthesis of:',
    options: { A: 'Proteins', B: 'Folic acid', C: 'DNA', D: 'The cell wall' },
    correctAnswer: ['D'], explanation: 'Penicillin and other β-lactam antibiotics inhibit the transpeptidase enzyme that cross-links the peptidoglycan chains in the bacterial cell wall, leading to cell lysis.'
  },
  {
    id: 'gate_bt14', examType: 'GATE', subject: 'Recombinant DNA Technology', topic: 'Gene Expression', difficulty: 'Hard', questionType: 'MSQ', marks: 2,
    questionText: 'You are expressing a human protein in E. coli, but it forms inactive inclusion bodies. Which strategies could you use to improve the yield of soluble, active protein?',
    options: { A: 'Lower the cultivation temperature after induction.', B: 'Co-express molecular chaperones.', C: 'Fuse the protein to a highly soluble partner like MBP or GST.', D: 'Increase the concentration of the inducer (e.g., IPTG).' },
    correctAnswer: ['A', 'B', 'C'], explanation: 'Lowering the temperature slows down protein synthesis, often allowing more time for proper folding. Co-expressing chaperones can assist in the folding process. Fusion to soluble partners can enhance the solubility of the target protein. Increasing the inducer concentration often exacerbates the problem by increasing the rate of synthesis, leading to more aggregation.'
  },
  {
    id: 'gate_bt15', examType: 'GATE', subject: 'Genetics', topic: 'Sanger Sequencing', difficulty: 'Medium', questionType: 'MCQ', marks: 2,
    questionText: 'Sanger DNA sequencing relies on the incorporation of:',
    options: { A: 'Ribonucleotides', B: 'Dideoxynucleotides (ddNTPs)', C: 'Deoxynucleotides with fluorescent labels', D: 'Primers with modified bases' },
    correctAnswer: ['B'], explanation: 'Dideoxynucleotides lack the 3\'-hydroxyl group required for phosphodiester bond formation. Their random incorporation during DNA synthesis terminates the chain, producing fragments of different lengths that can be resolved to determine the sequence.'
  },
  {
    id: 'gate_bt16', examType: 'GATE', subject: 'Biochemistry', topic: 'Carbohydrate Metabolism', difficulty: 'Medium', questionType: 'MCQ', marks: 1,
    questionText: 'The Cori cycle involves the interconversion of lactate and glucose between which two tissues?',
    options: { A: 'Muscle and brain', B: 'Liver and brain', C: 'Muscle and liver', D: 'Adipose tissue and muscle' },
    correctAnswer: ['C'], explanation: 'During anaerobic exercise, muscle produces lactate. The Cori cycle transports this lactate to the liver, where it is converted back to glucose via gluconeogenesis. The glucose is then returned to the muscles.'
  },
  {
    id: 'gate_bt17', examType: 'GATE', subject: 'Bioprocess Engineering', topic: 'Enzyme Immobilization', difficulty: 'Medium', questionType: 'MCQ', marks: 2,
    questionText: 'Which is an advantage of using immobilized enzymes over free enzymes in a bioreactor?',
    options: { A: 'Higher specific activity', B: 'Easier product purification and enzyme reusability', C: 'Lower cost of the enzyme', D: 'No mass transfer limitations' },
    correctAnswer: ['B'], explanation: 'Immobilization allows for the easy separation of the enzyme from the product stream, preventing contamination and enabling the enzyme to be reused for multiple batches, which is a major economic advantage. It often introduces mass transfer limitations and can sometimes lower specific activity.'
  },
  {
    id: 'gate_bt18', examType: 'GATE', subject: 'Microbiology', topic: 'Viruses', difficulty: 'Medium', questionType: 'MCQ', marks: 1,
    questionText: 'A bacteriophage in the lysogenic cycle will:',
    options: { A: 'Immediately lyse the host cell', B: 'Integrate its genome into the host chromosome', C: 'Replicate independently as a plasmid', D: 'Only infect eukaryotic cells' },
    correctAnswer: ['B'], explanation: 'In the lysogenic cycle, the bacteriophage genome (prophage) integrates into the host cell\'s chromosome and is replicated along with it, remaining dormant until it is induced to enter the lytic cycle.'
  },
  {
    id: 'gate_bt19', examType: 'GATE', subject: 'Recombinant DNA Technology', topic: 'Tools', difficulty: 'Medium', questionType: 'MCQ', marks: 1,
    questionText: 'What is the function of ethidium bromide in agarose gel electrophoresis?',
    options: { A: 'To provide charge to the DNA', B: 'To cut the DNA', C: 'To increase the density of the sample', D: 'To visualize DNA under UV light' },
    correctAnswer: ['D'], explanation: 'Ethidium bromide is an intercalating agent that wedges between the base pairs of DNA and fluoresces strongly under UV light, allowing the DNA fragments in the gel to be visualized.'
  },
  {
    id: 'gate_bt20', examType: 'GATE', subject: 'Immunology', topic: 'Cell Types', difficulty: 'Easy', questionType: 'MCQ', marks: 1,
    questionText: 'Which of the following cells is a professional antigen-presenting cell (APC)?',
    options: { A: 'Neutrophil', B: 'Red blood cell', C: 'Dendritic cell', D: 'Basophil' },
    correctAnswer: ['C'], explanation: 'The professional APCs are dendritic cells, macrophages, and B cells. They are defined by their ability to express MHC class II molecules and provide co-stimulatory signals to activate naive T helper cells.'
  },
  {
    id: 'gate_bt21', examType: 'GATE', subject: 'Biochemistry', topic: 'Vitamins', difficulty: 'Medium', questionType: 'MCQ', marks: 1,
    questionText: 'Deficiency of which vitamin leads to scurvy?',
    options: { A: 'Vitamin A', B: 'Vitamin B1', C: 'Vitamin C', D: 'Vitamin D' },
    correctAnswer: ['C'], explanation: 'Scurvy is caused by a deficiency of Vitamin C (ascorbic acid), which is essential for collagen synthesis.'
  },
  {
    id: 'gate_bt22', examType: 'GATE', subject: 'Microbiology', topic: 'Gram Staining', difficulty: 'Medium', questionType: 'MCQ', marks: 1,
    questionText: 'The primary stain used in Gram staining is:',
    options: { A: 'Safranin', B: 'Methylene Blue', C: 'Crystal Violet', D: 'Malachite Green' },
    correctAnswer: ['C'], explanation: 'Crystal violet is the primary stain that stains all bacterial cells purple initially. Gram-negative bacteria are later decolorized and counterstained with safranin.'
  },
  {
    id: 'gate_bt23', examType: 'GATE', subject: 'Bioprocess Engineering', topic: 'Culture Types', difficulty: 'Medium', questionType: 'MCQ', marks: 2,
    questionText: 'Which of the following is a characteristic of a continuous culture system (chemostat)?',
    options: { A: 'The growth rate is always maximal', B: 'The volume of the culture is constantly changing', C: 'Nutrient concentration and cell density remain constant in steady state', D: 'It is a closed system' },
    correctAnswer: ['C'], explanation: 'In a chemostat, fresh medium is continuously added while culture liquid is removed, allowing the system to reach a steady state where growth rate is controlled by the dilution rate, and cell density is constant.'
  },
  {
    id: 'gate_bt24', examType: 'GATE', subject: 'Recombinant DNA Technology', topic: 'Blotting', difficulty: 'Medium', questionType: 'MCQ', marks: 1,
    questionText: 'Western blotting is used to detect:',
    options: { A: 'Specific DNA sequences', B: 'Specific RNA sequences', C: 'Specific proteins', D: 'Specific lipids' },
    correctAnswer: ['C'], explanation: 'Western blotting uses antibodies to detect a specific protein in a complex mixture after the proteins have been separated by size using SDS-PAGE and transferred to a membrane.'
  },
  {
    id: 'gate_bt25', examType: 'GATE', subject: 'Immunology', topic: 'Vaccines', difficulty: 'Medium', questionType: 'MCQ', marks: 2,
    questionText: 'A toxoid vaccine is made from:',
    options: { A: 'A live, weakened virus', B: 'A killed bacterium', C: 'An inactivated bacterial toxin', D: 'A purified polysaccharide' },
    correctAnswer: ['C'], explanation: 'Toxoid vaccines, such as those for tetanus and diphtheria, are created by treating a bacterial toxin with chemicals (like formalin) to inactivate its toxicity while retaining its immunogenicity.'
  },
  {
    id: 'gate_bt26', examType: 'GATE', subject: 'Genetics', topic: 'Mutations', difficulty: 'Medium', questionType: 'MCQ', marks: 1,
    questionText: 'A mutation that changes a codon for an amino acid to a stop codon is called a:',
    options: { A: 'Silent mutation', B: 'Missense mutation', C: 'Nonsense mutation', D: 'Frameshift mutation' },
    correctAnswer: ['C'], explanation: 'A nonsense mutation introduces a premature stop codon, leading to the production of a truncated, and usually nonfunctional, protein.'
  },
  {
    id: 'gate_bt27', examType: 'GATE', subject: 'Biochemistry', topic: 'Fatty Acid Oxidation', difficulty: 'Hard', questionType: 'MSQ', marks: 2,
    questionText: 'Which of the following molecules are produced during one round of β-oxidation of a saturated fatty acid?',
    options: { A: 'FADH2', B: 'GTP', C: 'NADH', D: 'Acetyl-CoA' },
    correctAnswer: ['A', 'C', 'D'], explanation: 'Each cycle of β-oxidation removes a two-carbon unit as Acetyl-CoA and produces one molecule of FADH2 and one molecule of NADH.'
  },
  {
    id: 'gate_bt28', examType: 'GATE', subject: 'Bioprocess Engineering', topic: 'Product Recovery', difficulty: 'Medium', questionType: 'MCQ', marks: 1,
    questionText: 'Which method is commonly used for cell disruption to release intracellular products?',
    options: { A: 'Centrifugation', B: 'Filtration', C: 'High-pressure homogenization', D: 'Chromatography' },
    correctAnswer: ['C'], explanation: 'High-pressure homogenization is a mechanical method that forces a cell slurry through a narrow valve under high pressure, causing the cells to rupture and release their internal contents.'
  },
  {
    id: 'gate_bt29', examType: 'GATE', subject: 'Microbiology', topic: 'Food Microbiology', difficulty: 'Medium', questionType: 'MCQ', marks: 1,
    questionText: 'The process of pasteurization is designed to:',
    options: { A: 'Sterilize the food product completely', B: 'Reduce the number of pathogenic microorganisms', C: 'Improve the nutritional value of food', D: 'Enhance the flavor of food' },
    correctAnswer: ['B'], explanation: 'Pasteurization uses mild heat for a short time to kill or inactivate pathogenic bacteria and reduce spoilage organisms, extending shelf life while minimizing changes to the food\'s quality.'
  },
  {
    id: 'gate_bt30', examType: 'GATE', subject: 'Recombinant DNA Technology', topic: 'Genomic Library', difficulty: 'Medium', questionType: 'MCQ', marks: 2,
    questionText: 'What is a key difference between a genomic library and a cDNA library?',
    options: { A: 'Genomic libraries contain introns, while cDNA libraries do not.', B: 'cDNA libraries are made from total cellular DNA.', C: 'Genomic libraries only represent expressed genes.', D: 'cDNA libraries are the same for all cell types in an organism.' },
    correctAnswer: ['A'], explanation: 'Genomic libraries are constructed from total genomic DNA and thus contain all sequences, including introns and regulatory regions. cDNA libraries are made from mRNA and therefore represent only the expressed genes (exons) of a particular cell type at a specific time.'
  },
  {
    id: 'gate_bt31', examType: 'GATE', subject: 'Biochemistry', topic: 'Photosynthesis', difficulty: 'Medium', questionType: 'MCQ', marks: 1,
    questionText: 'The primary CO2 acceptor in C4 photosynthesis is:',
    options: { A: 'Ribulose-1,5-bisphosphate (RuBP)', B: 'Phosphoenolpyruvate (PEP)', C: '3-PGA', D: 'Malate' },
    correctAnswer: ['B'], explanation: 'In C4 plants, the initial fixation of CO2 is catalyzed by PEP carboxylase, which adds CO2 to phosphoenolpyruvate (PEP) in the mesophyll cells.'
  },
  {
    id: 'gate_bt32', examType: 'GATE', subject: 'Immunology', topic: 'Complement System', difficulty: 'Hard', questionType: 'MCQ', marks: 2,
    questionText: 'The membrane attack complex (MAC) of the complement system is formed by which components?',
    options: { A: 'C1q, C1r, C1s', B: 'C3b', C: 'C4b2a', D: 'C5b, C6, C7, C8, C9' },
    correctAnswer: ['D'], explanation: 'The MAC is the terminal pathway of the complement system. It begins with C5b, which sequentially recruits C6, C7, C8, and multiple C9 molecules to form a pore in the target cell\'s membrane, leading to lysis.'
  },
  {
    id: 'gate_bt33', examType: 'GATE', subject: 'Genetics', topic: 'Plasmids', difficulty: 'Medium', questionType: 'MCQ', marks: 1,
    questionText: 'Plasmids that can integrate into the host chromosome are known as:',
    options: { A: 'Conjugative plasmids', B: 'Resistance plasmids', C: 'Episomes', D: 'Cryptic plasmids' },
    correctAnswer: ['C'], explanation: 'An episome is a plasmid that has the ability to exist either autonomously in the cytoplasm or integrated into the bacterial chromosome.'
  },
  {
    id: 'gate_bt34', examType: 'GATE', subject: 'Bioprocess Engineering', topic: 'Rheology', difficulty: 'Medium', questionType: 'MCQ', marks: 1,
    questionText: 'A fermentation broth containing filamentous fungi like Aspergillus niger typically exhibits which type of fluid behavior?',
    options: { A: 'Newtonian', B: 'Pseudoplastic (shear-thinning)', C: 'Dilatant (shear-thickening)', D: 'Bingham plastic' },
    correctAnswer: ['B'], explanation: 'Suspensions of filamentous fungi are non-Newtonian. They are pseudoplastic, meaning their apparent viscosity decreases as the shear rate (e.g., agitation speed) increases.'
  },
  {
    id: 'gate_bt35', examType: 'GATE', subject: 'Recombinant DNA Technology', topic: 'Blue-White Screening', difficulty: 'Medium', questionType: 'MCQ', marks: 2,
    questionText: 'In blue-white screening, a bacterial colony containing a plasmid with a successfully inserted foreign gene will typically appear:',
    options: { A: 'Blue', B: 'White', C: 'Red', D: 'Transparent' },
    correctAnswer: ['B'], explanation: 'The foreign gene is inserted into the lacZ gene, disrupting it (insertional inactivation). A functional lacZ gene produces β-galactosidase, which cleaves X-gal to form a blue product. If the gene is disrupted, the enzyme is not made, and the colony remains white.'
  },
  {
    id: 'gate_bt36', examType: 'GATE', subject: 'Biochemistry', topic: 'Nucleic Acids', difficulty: 'Medium', questionType: 'MCQ', marks: 1,
    questionText: 'The bond that links two nucleotides together in a DNA strand is a:',
    options: { A: 'Hydrogen bond', B: 'Glycosidic bond', C: 'Peptide bond', D: 'Phosphodiester bond' },
    correctAnswer: ['D'], explanation: 'A phosphodiester bond is a covalent bond that links the 3\' carbon of one sugar molecule and the 5\' carbon of another, forming the backbone of DNA and RNA.'
  },
  {
    id: 'gate_bt37', examType: 'GATE', subject: 'Microbiology', topic: 'Endospores', difficulty: 'Medium', questionType: 'MCQ', marks: 1,
    questionText: 'Bacterial endospores are highly resistant to heat, radiation, and chemicals primarily due to the presence of:',
    options: { A: 'A thick peptidoglycan layer', B: 'Dipicolinic acid and a dehydrated core', C: 'A lipid-rich outer membrane', D: 'Flagella' },
    correctAnswer: ['B'], explanation: 'The high concentration of calcium dipicolinate and the very low water content (dehydration) of the endospore core are the primary factors contributing to its extreme dormancy and resistance.'
  },
  {
    id: 'gate_bt38', examType: 'GATE', subject: 'Immunology', topic: 'Antibody Structure', difficulty: 'Medium', questionType: 'MCQ', marks: 2,
    questionText: 'The region of an antibody that binds to the antigen is known as the:',
    options: { A: 'Fc region', B: 'Constant region', C: 'Hinge region', D: 'Fab region (variable region)' },
    correctAnswer: ['D'], explanation: 'The Fab (Fragment, antigen-binding) region contains the variable domains of both the heavy and light chains, which form the antigen-binding site (paratope).'
  },
  {
    id: 'gate_bt39', examType: 'GATE', subject: 'Genetics', topic: 'RNA Interference', difficulty: 'Hard', questionType: 'MCQ', marks: 2,
    questionText: 'The enzyme that cleaves double-stranded RNA into small interfering RNAs (siRNAs) in the RNAi pathway is:',
    options: { A: 'Helicase', B: 'Dicer', C: 'RISC', D: 'Drosha' },
    correctAnswer: ['B'], explanation: 'Dicer is an RNase III-like enzyme that processes long dsRNA molecules into short (~21-25 nucleotide) siRNAs or microRNAs, which are then loaded into the RISC complex.'
  },
  {
    id: 'gate_bt40', examType: 'GATE', subject: 'Bioprocess Engineering', topic: 'Upstream Processing', difficulty: 'Medium', questionType: 'MCQ', marks: 1,
    questionText: 'Which of the following is NOT part of upstream processing in a bioprocess?',
    options: { A: 'Media preparation', B: 'Inoculum development', C: 'Fermentation', D: 'Chromatography' },
    correctAnswer: ['D'], explanation: 'Upstream processing includes all steps before and during the fermentation/cell culture (media prep, inoculum development, the fermentation itself). Chromatography is a purification step and is part of downstream processing.'
  },
  {
    id: 'gate_bt41', examType: 'GATE', subject: 'Biochemistry', topic: 'Hemoglobin', difficulty: 'Medium', questionType: 'MCQ', marks: 2,
    questionText: 'The binding of one molecule of O2 to hemoglobin increases the affinity for the next O2 molecule. This property is known as:',
    options: { A: 'The Bohr effect', B: 'The Haldane effect', C: 'Positive cooperativity', D: 'Allosteric inhibition' },
    correctAnswer: ['C'], explanation: 'Hemoglobin exhibits positive cooperativity, where the binding of a ligand to one site on the protein increases the affinity of the other sites for the same ligand, resulting in a sigmoidal binding curve.'
  },
  {
    id: 'gate_bt42', examType: 'GATE', subject: 'Recombinant DNA Technology', topic: 'YACs', difficulty: 'Medium', questionType: 'MCQ', marks: 1,
    questionText: 'Yeast Artificial Chromosomes (YACs) are cloning vectors capable of carrying very large DNA inserts. They require which of the following elements to function in yeast?',
    options: { A: 'CEN, TEL, and ARS', B: 'lacZ gene', C: 'cos sites', D: 'A bacterial origin of replication only' },
    correctAnswer: ['A'], explanation: 'To be maintained as a chromosome in yeast, a YAC needs a centromere (CEN) for proper segregation, telomeres (TEL) to protect the ends, and an autonomously replicating sequence (ARS) to serve as an origin of replication.'
  },
  {
    id: 'gate_bt43', examType: 'GATE', subject: 'Immunology', topic: 'Hypersensitivity', difficulty: 'Medium', questionType: 'MCQ', marks: 1,
    questionText: 'Anaphylactic shock is an example of which type of hypersensitivity?',
    options: { A: 'Type I', B: 'Type II', C: 'Type III', D: 'Type IV' },
    correctAnswer: ['A'], explanation: 'Type I (immediate) hypersensitivity is mediated by IgE antibodies, which bind to mast cells and basophils. Subsequent exposure to the allergen causes massive degranulation and release of mediators like histamine, leading to anaphylaxis.'
  },
  {
    id: 'gate_bt44', examType: 'GATE', subject: 'Microbiology', topic: 'Archaea', difficulty: 'Medium', questionType: 'MCQ', marks: 1,
    questionText: 'Which feature distinguishes Archaea from Bacteria?',
    options: { A: 'Presence of a nucleus', B: 'Presence of peptidoglycan in the cell wall', C: 'Ether-linked lipids in the cell membrane', D: 'Linear chromosomes' },
    correctAnswer: ['C'], explanation: 'Archaeal cell membranes contain lipids with ether linkages between the glycerol and the hydrophobic side chains, whereas Bacteria and Eukarya have ester-linked lipids. This is a key biochemical difference.'
  },
  {
    id: 'gate_bt45', examType: 'GATE', subject: 'Genetics', topic: 'Hardy-Weinberg', difficulty: 'Hard', questionType: 'MCQ', marks: 2,
    questionText: 'In a population at Hardy-Weinberg equilibrium, the frequency of the recessive allele (a) is 0.3. What is the expected frequency of heterozygous individuals (Aa)?',
    options: { A: '0.09', B: '0.21', C: '0.42', D: '0.49' },
    correctAnswer: ['C'], explanation: 'If q (frequency of a) = 0.3, then p (frequency of A) = 1 - 0.3 = 0.7. The frequency of heterozygotes is given by 2pq = 2 * 0.7 * 0.3 = 0.42.'
  },
  {
    id: 'gate_bt46', examType: 'GATE', subject: 'Bioprocess Engineering', topic: 'Scale-up', difficulty: 'Medium', questionType: 'MCQ', marks: 2,
    questionText: 'When scaling up a bioreactor from a lab scale to an industrial scale, what parameter is often kept constant to ensure similar process performance?',
    options: { A: 'Agitator speed (N)', B: 'Tip speed (NDi)', C: 'Power per unit volume (P/V)', D: 'Total volume (V)' },
    correctAnswer: ['C'], explanation: 'Maintaining a constant power per unit volume (P/V) is a common strategy to ensure that the level of mixing and mass transfer is comparable between different scales, although other criteria like kLa or tip speed are also used.'
  },
  {
    id: 'gate_bt47', examType: 'GATE', subject: 'Biochemistry', topic: 'DNA Structure', difficulty: 'Easy', questionType: 'MCQ', marks: 1,
    questionText: 'In the B-DNA double helix, how many base pairs are there per turn of the helix?',
    options: { A: '8.5', B: '10.5', C: '11', D: '12' },
    correctAnswer: ['B'], explanation: 'The canonical B-form of DNA, which is the most common form in physiological conditions, has approximately 10.5 base pairs per helical turn.'
  },
  {
    id: 'gate_bt48', examType: 'GATE', subject: 'Recombinant DNA Technology', topic: 'Phage Display', difficulty: 'Hard', questionType: 'MCQ', marks: 2,
    questionText: 'Phage display is a powerful technique used for:',
    options: { A: 'Sequencing viral genomes', B: 'Studying protein-protein interactions and selecting for high-affinity binders', C: 'Visualizing bacteriophages under a microscope', D: 'Growing large quantities of bacteriophage' },
    correctAnswer: ['B'], explanation: 'In phage display, a gene encoding a protein of interest is fused to a phage coat protein gene, causing the protein to be "displayed" on the outside of the virion. This allows for the selection of phages (and thus the proteins they display) that bind to a specific target.'
  },
  {
    id: 'gate_bt49', examType: 'GATE', subject: 'Immunology', topic: 'Clonal Selection', difficulty: 'Medium', questionType: 'MCQ', marks: 2,
    questionText: 'The clonal selection theory states that:',
    options: { A: 'Antibodies are molded to fit the antigen', B: 'An antigen selects a lymphocyte that has a receptor for it, causing it to proliferate', C: 'All B cells can produce all types of antibodies', D: 'T cells directly produce antibodies' },
    correctAnswer: ['B'], explanation: 'This theory is a central tenet of immunology. It posits that each lymphocyte bears a single type of receptor with a unique specificity. Interaction with a specific antigen triggers the proliferation and differentiation of that lymphocyte into a clone of effector cells.'
  },
  {
    id: 'gate_bt50', examType: 'GATE', subject: 'Microbiology', topic: 'Aseptic Technique', difficulty: 'Easy', questionType: 'MCQ', marks: 1,
    questionText: 'Aseptic technique refers to procedures used to:',
    options: { A: 'Enhance microbial growth', B: 'Prevent contamination of cultures and sterile surfaces', C: 'Measure microbial concentration', D: 'Identify microorganisms' },
    correctAnswer: ['B'], explanation: 'Aseptic technique is a set of practices designed to prevent contamination from microorganisms. It is crucial in microbiology, medicine, and bioprocessing.'
  },
];
