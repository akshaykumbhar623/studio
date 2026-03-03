'use client';

import { useState } from 'react';
import type { Question, ExamType } from '@/lib/types';
import { ExamSetup } from '@/components/exam/exam-setup';
import { ExamSession } from '@/components/exam/exam-session';
import { ExamResults } from '@/components/exam/exam-results';
import { csirQuestions, gateQuestions } from '@/lib/exam-data';

export interface ExamConfig {
  examType: ExamType;
}

export interface ExamResult {
  score: number;
  total: number;
  timeTaken: number; // in seconds
  examType: ExamType;
}

export default function ExamPage() {
  const [examConfig, setExamConfig] = useState<ExamConfig | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [results, setResults] = useState<ExamResult | null>(null);

  const handleStartExam = (config: ExamConfig) => {
    setResults(null);
    setExamConfig(config);
    if (config.examType === 'CSIR') {
      setQuestions(csirQuestions);
    } else {
      setQuestions(gateQuestions);
    }
  };

  const handleFinishExam = (score: number, timeTaken: number) => {
    if (!examConfig) return;
    setResults({ score, total: questions.length, timeTaken, examType: examConfig.examType });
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

  if (examConfig) {
    return <ExamSession examType={examConfig.examType} questions={questions} onFinish={handleFinishExam} />;
  }

  return <ExamSetup onStartExam={handleStartExam} />;
}
