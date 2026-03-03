'use client';

import { useMemo, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Icons } from '@/components/icons';
import { Skeleton } from '@/components/ui/skeleton';
import type { DetailedExamResult } from '@/app/(app)/exam/page';
import type { Question } from '@/lib/types';
import { getAnalysisAction } from '@/lib/actions';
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
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  const analysis = useMemo(() => {
    let totalMarks = 0;
    let gainedMarks = 0;
    let negativeMarks = 0;
    let correctCount = 0;
    let incorrectCount = 0;
    let unansweredCount = 0;
    const incorrectQuestions: { questionText: string, subject: string, topic: string }[] = [];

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
          incorrectQuestions.push({
            questionText: q.questionText,
            subject: q.subject,
            topic: q.topic,
          });
        }
      }
    });

    const finalScore = gainedMarks - negativeMarks;
    const accuracy = (correctCount / (correctCount + incorrectCount)) * 100;

    return {
      totalQuestions: results.questions.length,
      correctCount,
      incorrectCount,
      unansweredCount,
      totalMarks,
      finalScore: finalScore.toFixed(2),
      accuracy: accuracy.toFixed(2),
      incorrectQuestions,
    };
  }, [results]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}m ${s}s`;
  };

  const handleGetAiFeedback = async () => {
    setIsAiLoading(true);
    setAiError(null);
    setAiAnalysis(null);
    const { analysis, error } = await getAnalysisAction({ incorrectQuestions: analysis.incorrectQuestions });
    if (analysis) {
        setAiAnalysis(analysis);
    } else {
        setAiError(error || 'An unknown error occurred.');
    }
    setIsAiLoading(false);
  };
  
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
            <div className="p-4"><p className="text-sm text-muted-foreground">Accuracy</p><p className="text-2xl font-bold">{analysis.incorrectCount + analysis.correctCount > 0 ? analysis.accuracy : '0.00'}%</p></div>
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
      
      <Card>
        <CardHeader>
          <CardTitle>AI Performance Analysis</CardTitle>
          <CardDescription>Get personalized feedback on your weak areas and topics to improve.</CardDescription>
        </CardHeader>
        <CardContent>
          {aiAnalysis && (
             <div className="prose prose-sm dark:prose-invert max-w-none rounded-md border bg-secondary/50 p-4">
               <ReactMarkdown>{aiAnalysis}</ReactMarkdown>
            </div>
          )}
          {isAiLoading && (
            <div className="space-y-2 p-4 border rounded-md">
                <Skeleton className="h-4 w-1/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-full" />
            </div>
          )}
          {aiError && (
             <p className="text-destructive text-center p-4">{aiError}</p>
          )}
          {!aiAnalysis && !isAiLoading && !aiError && (
             <div className="text-center p-4 border border-dashed rounded-md">
                <p className="text-muted-foreground">Click the button to generate your personalized study plan.</p>
             </div>
          )}
        </CardContent>
        <CardFooter>
            <Button onClick={handleGetAiFeedback} disabled={isAiLoading || analysis.incorrectQuestions.length === 0}>
                {isAiLoading ? 'Analyzing...' : <><Icons.lightbulb className="mr-2 h-4 w-4" />Get AI Feedback</>}
            </Button>
            {analysis.incorrectQuestions.length === 0 && <p className='ml-4 text-sm text-muted-foreground'>Great job! No incorrect answers to analyze.</p>}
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
