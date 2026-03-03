'use client';

import { useState } from 'react';
import type { Question, ExamType } from '@/lib/types';
import { ExamSetup } from '@/components/exam/exam-setup';
import { ExamSession } from '@/components/exam/exam-session';
import { ExamResults } from '@/components/exam/exam-results';
import { csirQuestions, gateQuestions } from '@/lib/exam-data';
import { sample } from 'lodash';

export interface ExamConfig {
  examType: ExamType;
}

export interface DetailedExamResult {
  questions: Question[];
  answers: Record<string, string[]>;
  timeTaken: number;
  examType: ExamType;
}

// Helper to shuffle array and take n items
function shuffleAndTake<T>(arr: T[], num: number): T[] {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, num);
}

export default function ExamPage() {
  const [examConfig, setExamConfig] = useState<ExamConfig | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [results, setResults] = useState<DetailedExamResult | null>(null);

  const handleStartExam = (config: ExamConfig) => {
    setResults(null);
    setExamConfig(config);
    // Shuffle and pick 60 questions for the selected exam
    if (config.examType === 'CSIR') {
      setQuestions(shuffleAndTake(csirQuestions, 60));
    } else {
      setQuestions(shuffleAndTake(gateQuestions, 60));
    }
  };

  const handleFinishExam = (answers: Record<string, string[]>, timeTaken: number) => {
    if (!examConfig) return;
    setResults({ questions, answers, timeTaken, examType: examConfig.examType });
    setExamConfig(null); // Go to results screen
    setQuestions([]);
  };

  const handleRestart = () => {
    setExamConfig(null);
    setResults(null);
    setQuestions([]);
  };

  if (results) {
    return <ExamResults results={results} onRestart={handleRestart} />;
  }

  if (examConfig && questions.length > 0) {
    return <ExamSession examType={examConfig.examType} questions={questions} onFinish={handleFinishExam} />;
  }

  return <ExamSetup onStartExam={handleStartExam} />;
}
