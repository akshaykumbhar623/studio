import type { Timestamp } from 'firebase/firestore';

export type ExamType = "CSIR" | "GATE";
export type Difficulty = "Easy" | "Medium" | "Hard";
export type Subject = "General Aptitude" | "Biochemistry" | "Cell Biology" | "Genetics" | "Immunology" | "Plant Sciences" | "Animal Physiology" | "Evolution" | "Ecology" | "Bioprocess Engineering" | "Recombinant DNA Technology" | "Microbiology";
export type QuestionTopic = string; // More flexible topic
export type QuestionType = "MCQ" | "MSQ"; // Multiple Choice, Multiple Select
export type QuestionPart = "A" | "B" | "C"; // For CSIR

export interface Question {
  id: string;
  examType: ExamType;
  subject: Subject;
  topic: QuestionTopic;
  difficulty: Difficulty;
  questionText: string;
  questionType: QuestionType;
  part?: QuestionPart; // Optional, for CSIR
  marks: number;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: string[]; // Always an array, e.g., ["A"] for MCQ, ["A", "C"] for MSQ
  explanation: string;
}

export interface UserProfile {
  displayName: string | null;
  email: string | null;
  plan: 'free' | 'premium';
  createdAt: Timestamp;
}

export interface Folder {
  name: string;
  userId: string;
  createdAt: Timestamp;
}

export interface File {
  name: string;
  userId: string;
  folderId?: string;
  size: number;
  createdAt: Timestamp;
}

export interface Note {
  title: string;
  content?: string;
  userId: string;
  createdAt: Timestamp;
}

export interface TeamMember {
  name: string;
  role?: string;
  userId: string;
  createdAt: Timestamp;
}

export interface AnalyticsData {
    totalTests: number;
    averageAccuracy: number;
    strongestSubject: string;
    weakestSubject: string;
    performanceTrend: { date: string; score: number }[];
    subjectBreakdown: { subject: string; correct: number; incorrect: number }[];
}
  
export interface RecentActivity {
    id: string;
    type: 'quiz' | 'exam';
    title: string;
    score: number;
    date: string;
}

export interface ExamResult {
    userId: string;
    examType: ExamType;
    finalScore: number;
    totalMarks: number;
    accuracy: number;
    correctCount: number;
    incorrectCount: number;
    unansweredCount: number;
    subjectBreakdown: { subject: string; correct: number; incorrect: number }[];
    completedAt: Timestamp;
}
