import type { Question } from './types';

export const csirQuestions: Question[] = [
  {
    id: 'csir1',
    examType: 'CSIR',
    subject: 'Biochemistry',
    topic: 'Metabolism',
    difficulty: 'Medium',
    questionText: 'Which enzyme is the primary regulatory point for glycolysis?',
    options: { A: 'Hexokinase', B: 'Phosphofructokinase-1 (PFK-1)', C: 'Pyruvate kinase', D: 'Aldolase' },
    correctAnswer: 'B',
    explanation: 'PFK-1 is the main control point in glycolysis. It is allosterically inhibited by ATP and citrate, and activated by AMP and fructose-2,6-bisphosphate.'
  },
  {
    id: 'csir2',
    examType: 'CSIR',
    subject: 'Cell Biology',
    topic: 'Cell Signaling',
    difficulty: 'Hard',
    questionText: 'G-protein coupled receptors (GPCRs) are characterized by:',
    options: { A: 'A single transmembrane domain', B: 'Seven transmembrane domains', C: 'An intrinsic kinase domain', D: 'Binding directly to DNA' },
    correctAnswer: 'B',
    explanation: 'GPCRs are a large family of receptors that contain seven hydrophobic alpha-helical regions that span the cell membrane.'
  },
  {
    id: 'csir3',
    examType: 'CSIR',
    subject: 'Genetics',
    topic: 'DNA Replication',
    difficulty: 'Medium',
    questionText: 'Okazaki fragments are synthesized on:',
    options: { A: 'The leading strand continuously', B: 'The lagging strand discontinuously', C: 'Both strands simultaneously', D: 'Only in prokaryotes' },
    correctAnswer: 'B',
    explanation: 'DNA polymerase can only synthesize DNA in the 5\' to 3\' direction. On the lagging strand, this requires discontinuous synthesis in the form of short Okazaki fragments.'
  },
  {
    id: 'csir4',
    examType: 'CSIR',
    subject: 'Immunology',
    topic: 'Adaptive Immunity',
    difficulty: 'Medium',
    questionText: 'Which cell type is responsible for producing antibodies?',
    options: { A: 'T-helper cells', B: 'Cytotoxic T-lymphocytes', C: 'Plasma cells', D: 'Natural killer (NK) cells' },
    correctAnswer: 'C',
    explanation: 'Plasma cells are differentiated B-lymphocytes that are specialized in producing and secreting large quantities of antibodies.'
  },
  {
    id: 'csir5',
    examType: 'CSIR',
    subject: 'Biochemistry',
    topic: 'Amino Acids',
    difficulty: 'Easy',
    questionText: 'Which of the following amino acids contains a sulfur atom?',
    options: { A: 'Serine', B: 'Threonine', C: 'Methionine', D: 'Alanine' },
    correctAnswer: 'C',
    explanation: 'Methionine is one of two sulfur-containing proteinogenic amino acids, the other being cysteine.'
  },
  {
    id: 'csir6',
    examType: 'CSIR',
    subject: 'Cell Biology',
    topic: 'Organelles',
    difficulty: 'Medium',
    questionText: 'The synthesis of lipids and steroids occurs in which organelle?',
    options: { A: 'Rough Endoplasmic Reticulum', B: 'Smooth Endoplasmic Reticulum', C: 'Golgi Apparatus', D: 'Mitochondria' },
    correctAnswer: 'B',
    explanation: 'The Smooth Endoplasmic Reticulum (SER) is involved in the synthesis of lipids, steroids, and the detoxification of harmful metabolic byproducts.'
  },
  {
    id: 'csir7',
    examType: 'CSIR',
    subject: 'Genetics',
    topic: 'Gene Expression',
    difficulty: 'Hard',
    questionText: 'The lac operon is an example of an inducible system that is:',
    options: { A: 'Positively regulated by glucose', B: 'Negatively regulated by lactose', C: 'Positively regulated by cAMP-CAP', D: 'Constitutively expressed' },
    correctAnswer: 'C',
    explanation: 'The lac operon is subject to positive control by the catabolite activator protein (CAP), which, when bound to cAMP, promotes transcription. This effect is diminished when glucose is present.'
  },
  {
    id: 'csir8',
    examType: 'CSIR',
    subject: 'Immunology',
    topic: 'Hypersensitivity',
    difficulty: 'Medium',
    questionText: 'Type I hypersensitivity reactions are mediated by which antibody isotype?',
    options: { A: 'IgA', B: 'IgG', C: 'IgM', D: 'IgE' },
    correctAnswer: 'D',
    explanation: 'Type I (immediate) hypersensitivity is mediated by IgE antibodies, which bind to mast cells and basophils, causing them to release inflammatory mediators like histamine upon allergen exposure.'
  },
  {
    id: 'csir9',
    examType: 'CSIR',
    subject: 'Biochemistry',
    topic: 'Proteins',
    difficulty: 'Medium',
    questionText: 'Alpha-helices and beta-sheets are examples of what level of protein structure?',
    options: { A: 'Primary structure', B: 'Secondary structure', C: 'Tertiary structure', D: 'Quaternary structure' },
    correctAnswer: 'B',
    explanation: 'Secondary structure refers to the local, regularly occurring structures in proteins, which are mainly the alpha-helix and beta-sheet, stabilized by hydrogen bonds.'
  },
  {
    id: 'csir10',
    examType: 'CSIR',
    subject: 'Cell Biology',
    topic: 'Apoptosis',
    difficulty: 'Hard',
    questionText: 'Which family of proteases are the central executioners of apoptosis?',
    options: { A: 'Metalloproteinases', B: 'Serine proteases', C: 'Caspases', D: 'Threonine proteases' },
    correctAnswer: 'C',
    explanation: 'Caspases (cysteine-aspartic proteases) are a family of enzymes that play an essential role in programmed cell death (apoptosis) by cleaving specific protein substrates.'
  },
];

export const gateQuestions: Question[] = [
  {
    id: 'gate1',
    examType: 'GATE',
    subject: 'Immunology',
    topic: 'Innate Immunity',
    difficulty: 'Medium',
    questionText: 'Toll-like receptors (TLRs) are a class of which type of receptor?',
    options: { A: 'G-protein coupled receptors', B: 'Tyrosine kinase receptors', C: 'Pattern recognition receptors (PRRs)', D: 'Nuclear receptors' },
    correctAnswer: 'C',
    explanation: 'TLRs are a key component of the innate immune system. They are pattern recognition receptors that recognize pathogen-associated molecular patterns (PAMPs).'
  },
  {
    id: 'gate2',
    examType: 'GATE',
    subject: 'Biochemistry',
    topic: 'Enzyme Kinetics',
    difficulty: 'Hard',
    questionText: 'In non-competitive inhibition, the inhibitor binds to:',
    options: { A: 'The active site', B: 'A site other than the active site (allosteric site)', C: 'The substrate directly', D: 'The enzyme-substrate complex only' },
    correctAnswer: 'B',
    explanation: 'A non-competitive inhibitor binds to an allosteric site on the enzyme, away from the active site. This binding changes the enzyme\'s conformation, reducing its activity. It lowers Vmax but does not affect Km.'
  },
  {
    id: 'gate3',
    examType: 'GATE',
    subject: 'Cell Biology',
    topic: 'Membrane Transport',
    difficulty: 'Medium',
    questionText: 'The sodium-potassium pump is an example of:',
    options: { A: 'Facilitated diffusion', B: 'Primary active transport', C: 'Secondary active transport', D: 'Simple diffusion' },
    correctAnswer: 'B',
    explanation: 'The Na+/K+ pump uses ATP hydrolysis directly to transport Na+ and K+ ions against their concentration gradients, which is the definition of primary active transport.'
  },
  {
    id: 'gate4',
    examType: 'GATE',
    subject: 'Genetics',
    topic: 'Recombinant DNA',
    difficulty: 'Medium',
    questionText: 'Which of the following is NOT a required component for a polymerase chain reaction (PCR)?',
    options: { A: 'DNA template', B: 'Primers', C: 'DNA ligase', D: 'Taq polymerase' },
    correctAnswer: 'C',
    explanation: 'PCR requires a DNA template, forward and reverse primers, a thermostable DNA polymerase (like Taq), and deoxynucleotide triphosphates (dNTPs). DNA ligase is used for joining DNA fragments, typically after restriction digestion, not in PCR.'
  },
  {
    id: 'gate5',
    examType: 'GATE',
    subject: 'Biochemistry',
    topic: 'Carbohydrates',
    difficulty: 'Easy',
    questionText: 'Which of the following is a non-reducing sugar?',
    options: { A: 'Glucose', B: 'Fructose', C: 'Sucrose', D: 'Maltose' },
    correctAnswer: 'C',
    explanation: 'Sucrose is a disaccharide composed of glucose and fructose linked in a way that involves the anomeric carbons of both monosaccharides. This bond prevents it from acting as a reducing agent.'
  },
  {
    id: 'gate6',
    examType: 'GATE',
    subject: 'Immunology',
    topic: 'Vaccines',
    difficulty: 'Medium',
    questionText: 'An attenuated vaccine contains:',
    options: { A: 'Killed pathogens', B: 'Inactivated toxins', C: 'Living but weakened pathogens', D: 'Purified pathogen proteins' },
    correctAnswer: 'C',
    explanation: 'Attenuated vaccines use a version of the living pathogen that has been weakened so it does not cause serious disease in people with healthy immune systems but still elicits a strong immune response.'
  },
  {
    id: 'gate7',
    examType: 'GATE',
    subject: 'Cell Biology',
    topic: 'Cytoskeleton',
    difficulty: 'Medium',
    questionText: 'Which cytoskeletal element is responsible for forming the structural core of cilia and flagella?',
    options: { A: 'Microfilaments (Actin)', B: 'Intermediate filaments', C: 'Microtubules', D: 'Myosin' },
    correctAnswer: 'C',
    explanation: 'The axoneme, which is the core of cilia and flagella, is composed of a characteristic "9+2" arrangement of microtubules.'
  },
  {
    id: 'gate8',
    examType: 'GATE',
    subject: 'Genetics',
    topic: 'Mutations',
    difficulty: 'Hard',
    questionText: 'A mutation that changes a codon for an amino acid to a stop codon is called a:',
    options: { A: 'Missense mutation', B: 'Nonsense mutation', C: 'Silent mutation', D: 'Frameshift mutation' },
    correctAnswer: 'B',
    explanation: 'A nonsense mutation is a point mutation in a sequence of DNA that results in a premature stop codon, leading to a truncated, and often nonfunctional, protein product.'
  },
  {
    id: 'gate9',
    examType: 'GATE',
    subject: 'Biochemistry',
    topic: 'Vitamins',
    difficulty: 'Medium',
    questionText: 'Scurvy is a disease caused by a deficiency of which vitamin, which is crucial for collagen synthesis?',
    options: { A: 'Vitamin A', B: 'Vitamin B12', C: 'Vitamin C', D: 'Vitamin D' },
    correctAnswer: 'C',
    explanation: 'Vitamin C (ascorbic acid) is an essential cofactor for the enzymes prolyl hydroxylase and lysyl hydroxylase, which are required for the proper cross-linking and stabilization of collagen.'
  },
  {
    id: 'gate10',
    examType: 'GATE',
    subject: 'Immunology',
    topic: 'MHC',
    difficulty: 'Hard',
    questionText: 'MHC Class II molecules are typically found on which cells?',
    options: { A: 'All nucleated cells', B: 'Only T cells', C: 'Antigen-presenting cells (APCs)', D: 'Red blood cells' },
    correctAnswer: 'C',
    explanation: 'MHC Class II molecules are found on professional antigen-presenting cells (APCs) such as dendritic cells, macrophages, and B cells. They present exogenous antigens to T-helper cells.'
  },
];
