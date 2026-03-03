'use client';

import { useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Icons } from '@/components/icons';
import type { DetailedExamResult } from '@/app/(app)/exam/page';
import type { Question } from '@/lib/types';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { cn } from '@/lib/utils';


interface ExamResultsProps {
  results: DetailedExamResult;
  onRestart: () => void;
}

const getNegativeMarks = (question: Question): number => {
    if (question.examType === 'CSIR') {
        // -25% for all incorrect MCQs
        return question.questionType === 'MCQ' ? question.marks * 0.25 : 0;
    }
    if (question.examType === 'GATE') {
        if (question.questionType === 'MCQ') {
            return question.marks === 1 ? 1/3 : 2/3;
        }
        return 0; // No negative marking for MSQ/NAT
    }
    return 0;
};

export function ExamResults({ results, onRestart }: ExamResultsProps) {
  const analysis = useMemo(() => {
    let totalMarks = 0;
    let gainedMarks = 0;
    let negativeMarks = 0;
    let correctCount = 0;
    let incorrectCount = 0;
    let unansweredCount = 0;

    results.questions.forEach(q => {
      totalMarks += q.marks;
      const userAnswer = results.answers[q.id];

      if (!userAnswer || userAnswer.length === 0) {
        unansweredCount++;
      } else {
        const isCorrect = q.correctAnswer.length === userAnswer.length && q.correctAnswer.every(a => userAnswer.includes(a));
        
        if (isCorrect) {
          correctCount++;
          gainedMarks += q.marks;
        } else {
          incorrectCount++;
          negativeMarks += getNegativeMarks(q);
        }
      }
    });

    const finalScore = gainedMarks - negativeMarks;
    const accuracy = (correctCount + incorrectCount) > 0 ? (correctCount / (correctCount + incorrectCount)) * 100 : 0;

    return {
      totalQuestions: results.questions.length,
      correctCount,
      incorrectCount,
      unansweredCount,
      totalMarks,
      finalScore: finalScore.toFixed(2),
      accuracy: accuracy.toFixed(2),
    };
  }, [results]);
  
  return (
    <div className="container mx-auto max-w-4xl py-8 space-y-8">
      <Card className="text-center">
        <CardHeader>
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Icons.checkCircle className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-3xl">Exam Finished!</CardTitle>
            <CardDescription>Here's how you performed on the {results.examType} mock exam.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-4 divide-x rounded-lg border">
            <div className="p-4"><p className="text-sm text-muted-foreground">Final Score</p><p className="text-2xl font-bold">{analysis.finalScore}<span className="text-base font-normal text-muted-foreground">/{analysis.totalMarks}</span></p></div>
            <div className="p-4"><p className="text-sm text-muted-foreground">Accuracy</p><p className="text-2xl font-bold">{analysis.accuracy}%</p></div>
            <div className="p-4"><p className="text-sm text-muted-foreground">Correct</p><p className="text-2xl font-bold text-green-600">{analysis.correctCount}</p></div>
            <div className="p-4"><p className="text-sm text-muted-foreground">Incorrect</p><p className="text-2xl font-bold text-red-600">{analysis.incorrectCount}</p></div>
        </CardContent>
         <CardFooter className="flex-col gap-4 pt-4">
            <Button className="w-full" onClick={onRestart}>
                <Icons.practice className="mr-2 h-4 w-4" />
                Back to Exam Selection
            </Button>
        </CardFooter>
      </Card>

      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="review">
          <AccordionTrigger className="text-lg font-semibold">Review Your Answers</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-6 mt-4">
              {results.questions.map((q, index) => {
                const userAnswer = results.answers[q.id] || [];
                const isCorrect = q.correctAnswer.length === userAnswer.length && q.correctAnswer.every(a => userAnswer.includes(a));
                const isUnanswered = userAnswer.length === 0;
                
                return (
                  <Card key={q.id} className={cn(isUnanswered ? '' : (isCorrect ? 'border-green-400' : 'border-red-400'))}>
                    <CardHeader>
                      <CardTitle className="text-base">Question {index + 1}: {q.questionText}</CardTitle>
                      <CardDescription>Your answer: {isUnanswered ? 'Not Answered' : userAnswer.join(', ')} | Correct Answer: {q.correctAnswer.join(', ')}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{q.explanation}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
