'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Question, ExamType } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogCancel } from '@/components/ui/alert-dialog';
import { Icons } from '../icons';

const EXAM_DURATIONS = {
  CSIR: 120 * 60, // 120 minutes in seconds
  GATE: 180 * 60, // 180 minutes in seconds
};

interface ExamSessionProps {
  examType: ExamType;
  questions: Question[];
  onFinish: (score: number, timeTaken: number) => void;
}

export function ExamSession({ examType, questions, onFinish }: ExamSessionProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | null>>({});
  const [timeLeft, setTimeLeft] = useState(EXAM_DURATIONS[examType]);
  const [startTime] = useState(Date.now());

  const currentQuestion = questions[currentQuestionIndex];
  
  const finishExam = useCallback(() => {
    let newScore = 0;
    for (const question of questions) {
      if (answers[question.id] === question.correctAnswer) {
        newScore++;
      }
    }
    const timeTaken = Math.floor((Date.now() - startTime) / 1000);
    onFinish(newScore, timeTaken);
  }, [answers, questions, onFinish, startTime]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prevTime => {
        if (prevTime <= 1) {
          clearInterval(timer);
          finishExam();
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [finishExam]);

  const handleOptionChange = (questionId: string, option: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: option }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
    const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${h}:${m}:${s}`;
  };

  return (
    <div className="container mx-auto max-w-4xl py-8 space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">{examType === 'CSIR' ? 'CSIR NET Lifescience' : 'GATE Biotechnology'}</h1>
            <p className="text-muted-foreground">Question {currentQuestionIndex + 1} of {questions.length}</p>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-destructive px-4 py-2 text-destructive-foreground">
            <Icons.clock className="h-5 w-5" />
            <span className="text-lg font-mono font-semibold">{formatTime(timeLeft)}</span>
          </div>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="text-xl font-semibold">{currentQuestion.questionText}</h2>
        </CardHeader>
        <CardContent>
          <RadioGroup
            value={answers[currentQuestion.id] ?? undefined}
            onValueChange={(value) => handleOptionChange(currentQuestion.id, value)}
            className="space-y-4"
          >
            {Object.entries(currentQuestion.options).map(([key, value]) => (
              <div
                key={key}
                className="flex items-center space-x-3 rounded-lg border p-4 transition-colors has-[:checked]:border-primary"
              >
                <RadioGroupItem value={key} id={key} className="h-5 w-5" />
                <Label htmlFor={key} className="flex-1 text-base cursor-pointer">{value}</Label>
              </div>
            ))}
          </RadioGroup>
        </CardContent>
      </Card>
      
      <div className="flex justify-between items-center">
        <Button variant="outline" onClick={handlePrev} disabled={currentQuestionIndex === 0}>
          <Icons.left className="mr-2 h-4 w-4" /> Previous
        </Button>
        <div className="flex gap-2">
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive">Finish Exam</Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you sure you want to finish?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will submit all your answers and end the exam. You cannot undo this action.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogAction onClick={finishExam}>Yes, Finish Exam</AlertDialogAction>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>

            {currentQuestionIndex < questions.length - 1 ? (
                <Button onClick={handleNext}>
                    Next <Icons.right className="ml-2 h-4 w-4" />
                </Button>
            ) : (
                <Button onClick={handleNext} disabled>
                    Next <Icons.right className="ml-2 h-4 w-4" />
                </Button>
            )}
        </div>
      </div>
    </div>
  );
}
