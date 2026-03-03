'use client';

import { useState } from 'react';
import type { Question, ExamType, Subject, Difficulty, QuestionTopic } from '@/lib/types';
import { QuizSetup } from '@/components/practice/quiz-setup';
import { QuizSession } from '@/components/practice/quiz-session';
import { mockQuestions } from '@/lib/data';

export interface QuizConfig {
  examType: ExamType;
  subject: Subject;
  topic?: QuestionTopic;
  numQuestions: number;
  difficulty: Difficulty;
}

export default function PracticePage() {
  const [quizConfig, setQuizConfig] = useState<QuizConfig | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);

  const handleStartQuiz = (config: QuizConfig) => {
    setQuizConfig(config);
    // In a real app, you'd fetch questions from your backend based on the config.
    // For now, we'll just filter the mock questions.
    const filteredQuestions = mockQuestions
      .filter(q => q.examType === config.examType && q.subject === config.subject && q.difficulty === config.difficulty)
      .slice(0, config.numQuestions);
    setQuestions(filteredQuestions.length > 0 ? filteredQuestions : mockQuestions.slice(0, config.numQuestions));
  };

  const handleEndQuiz = () => {
    setQuizConfig(null);
    setQuestions([]);
  };

  return (
    <div className="container mx-auto max-w-4xl py-8">
      {!quizConfig ? (
        <div>
           <h1 className="text-3xl font-bold tracking-tight mb-2">Practice Mode</h1>
           <p className="text-muted-foreground mb-8">Customize your quiz and start practicing.</p>
           <QuizSetup onStartQuiz={handleStartQuiz} />
        </div>
      ) : (
        <QuizSession questions={questions} onEndQuiz={handleEndQuiz} />
      )}
    </div>
  );
}
