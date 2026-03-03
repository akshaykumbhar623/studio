import type { Question, AnalyticsData, User, RecentActivity, Subject } from './types';

export const mockUser: User = {
  uid: '12345',
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  examPreference: 'CSIR',
  avatarUrl: 'https://picsum.photos/seed/user-avatar/100/100',
};

export const mockQuestions: Question[] = [
  {
    id: 'q1',
    examType: 'CSIR',
    subject: 'Biochemistry',
    topic: 'Enzymes',
    difficulty: 'Easy',
    questionText: 'Which of the following is a characteristic of competitive inhibitors?',
    options: {
      A: 'They bind to the active site of the enzyme.',
      B: 'They decrease the Vmax of the reaction.',
      C: 'They bind to a site other than the active site.',
      D: 'They are structurally dissimilar to the substrate.',
    },
    correctAnswer: 'A',
    explanation: 'Competitive inhibitors are structurally similar to the substrate and bind to the active site, preventing the actual substrate from binding. This increases the apparent Km but does not change Vmax.',
  },
  {
    id: 'q2',
    examType: 'GATE',
    subject: 'Cell Biology',
    topic: 'Cell Cycle',
    difficulty: 'Medium',
    questionText: 'The transition from G1 to S phase in the cell cycle is regulated by which cyclin-CDK complex?',
    options: {
      A: 'Cyclin D-CDK4/6',
      B: 'Cyclin E-CDK2',
      C: 'Cyclin A-CDK2',
      D: 'Cyclin B-CDK1',
    },
    correctAnswer: 'B',
    explanation: 'The G1/S transition is primarily controlled by the Cyclin E-CDK2 complex. Its activation phosphorylates proteins that initiate DNA replication.',
  },
  {
    id: 'q3',
    examType: 'CSIR',
    subject: 'Genetics',
    topic: 'Mendelian Genetics',
    difficulty: 'Hard',
    questionText: 'In a dihybrid cross between two heterozygous individuals (AaBb), what is the expected phenotypic ratio if the genes are completely linked?',
    options: {
      A: '9:3:3:1',
      B: '1:2:1',
      C: '3:1',
      D: '1:1',
    },
    correctAnswer: 'C',
    explanation: 'If genes are completely linked, they are inherited together as a single unit. The cross behaves like a monohybrid cross, resulting in a 3:1 phenotypic ratio, not the 9:3:3:1 ratio seen with independent assortment.',
  },
    {
    id: 'q4',
    examType: 'GATE',
    subject: 'Immunology',
    topic: 'Antibodies',
    difficulty: 'Medium',
    questionText: 'Which antibody isotype is primarily responsible for mucosal immunity?',
    options: {
      A: 'IgG',
      B: 'IgM',
      C: 'IgA',
      D: 'IgE',
    },
    correctAnswer: 'C',
    explanation: 'Secretory IgA is the main immunoglobulin found in mucous secretions, including tears, saliva, and intestinal juice, providing a first line of defense against pathogens at mucosal surfaces.',
  },
  {
    id: 'q5',
    examType: 'CSIR',
    subject: 'Biochemistry',
    topic: 'Enzymes',
    difficulty: 'Medium',
    questionText: 'What does the Michaelis constant (Km) represent?',
    options: {
      A: 'The maximum rate of reaction.',
      B: 'The substrate concentration at which the reaction rate is half of Vmax.',
      C: 'The turnover number of the enzyme.',
      D: 'The enzyme concentration.',
    },
    correctAnswer: 'B',
    explanation: 'Km, the Michaelis constant, is a measure of the affinity of an enzyme for its substrate. It is defined as the substrate concentration at which the reaction velocity is 50% of the maximal velocity (Vmax).',
  },
];

export const mockAnalyticsData: AnalyticsData = {
  totalTests: 12,
  averageAccuracy: 78,
  strongestSubject: 'Cell Biology',
  weakestSubject: 'Genetics',
  performanceTrend: [
    { date: 'Jan', score: 65 },
    { date: 'Feb', score: 70 },
    { date: 'Mar', score: 68 },
    { date: 'Apr', score: 75 },
    { date: 'May', score: 78 },
    { date: 'Jun', score: 82 },
  ],
  subjectBreakdown: [
    { subject: 'Biochemistry', correct: 35, incorrect: 10 },
    { subject: 'Cell Biology', correct: 45, incorrect: 5 },
    { subject: 'Genetics', correct: 20, incorrect: 15 },
    { subject: 'Immunology', correct: 30, incorrect: 8 },
  ],
};

export const mockRecentActivity: RecentActivity[] = [
  { id: 'act1', type: 'quiz', title: 'Biochemistry: Enzymes', score: 80, date: '2 days ago' },
  { id: 'act2', type: 'exam', title: 'GATE Full Mock Test #3', score: 72, date: '5 days ago' },
  { id: 'act3', type: 'quiz', title: 'Cell Biology: Cell Cycle', score: 90, date: '1 week ago' },
];

export const availableSubjects: Subject[] = ["Biochemistry", "Cell Biology", "Genetics", "Immunology"];
