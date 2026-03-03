'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Icons } from '@/components/icons';
import type { Question } from '@/lib/types';
import { aiIncorrectAnswerExplainer } from '@/ai/flows/ai-incorrect-answer-explainer';
import { Skeleton } from '../ui/skeleton';

interface AiExplanationDialogProps {
  question: Question;
  userAnswer: string | null;
}

export function AiExplanationDialog({ question, userAnswer }: AiExplanationDialogProps) {
  const [explanation, setExplanation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGetExplanation = async () => {
    if (!userAnswer) return;
    setIsLoading(true);
    setError('');
    setExplanation('');

    try {
      const isCorrect = userAnswer === question.correctAnswer;
      // For this practice mode, we'll always use the incorrect answer explainer for a detailed breakdown.
      // In a real app, you might use explainMcq for correct answers.
      const result = await aiIncorrectAnswerExplainer({
        questionText: question.questionText,
        options: Object.values(question.options),
        userAnswer: question.options[userAnswer as keyof typeof question.options],
        correctAnswer: question.options[question.correctAnswer],
        explanation: question.explanation,
      });
      setExplanation(result.explanation);
    } catch (e) {
      setError('Sorry, I was unable to generate an explanation at this time. Please try again later.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary" onClick={handleGetExplanation}>
          <Icons.lightbulb className="mr-2 h-4 w-4" />
          Ask AI
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>AI Explanation</DialogTitle>
          <DialogDescription>
            Here's a detailed breakdown from BioRanker AI.
          </DialogDescription>
        </DialogHeader>
        <div className="prose prose-sm dark:prose-invert max-h-[60vh] overflow-y-auto rounded-md border p-4">
          {isLoading && (
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          )}
          {error && <p className="text-red-500">{error}</p>}
          {explanation && <p style={{ whiteSpace: 'pre-wrap' }}>{explanation}</p>}
        </div>
      </DialogContent>
    </Dialog>
  );
}
