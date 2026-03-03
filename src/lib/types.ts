export type ExamType = "CSIR" | "GATE";
export type Difficulty = "Easy" | "Medium" | "Hard";
export type Subject = "Biochemistry" | "Cell Biology" | "Genetics" | "Immunology";
export type QuestionTopic = "Enzymes" | "Cell Cycle" | "Mendelian Genetics" | "Antibodies";

export interface Question {
  id: string;
  examType: ExamType;
  subject: Subject;
  topic: QuestionTopic;
  difficulty: Difficulty;
  questionText: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: "A" | "B" | "C" | "D";
  explanation: string;
}

export interface User {
  uid: string;
  name: string;
  email: string;
  examPreference: ExamType;
  avatarUrl: string;
}

export interface AnalyticsData {
  totalTests: number;
  averageAccuracy: number;
  strongestSubject: Subject;
  weakestSubject: Subject;
  performanceTrend: { date: string; score: number }[];
  subjectBreakdown: { subject: Subject; correct: number; incorrect: number }[];
}

export interface RecentActivity {
  id: string;
  type: 'quiz' | 'exam';
  title: string;
  score: number;
  date: string;
}
