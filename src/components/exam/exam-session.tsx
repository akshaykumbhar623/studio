'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import type { Question, ExamType, QuestionType } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogCancel, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Icons } from '../icons';
import { ScrollArea } from '../ui/scroll-area';
import { cn } from '@/lib/utils';

const EXAM_DURATIONS: Record<ExamType, number> = {
  CSIR: 180 * 60, // 180 minutes in seconds
  GATE: 180 * 60, // 180 minutes in seconds
};

interface ExamSessionProps {
  examType: ExamType;
  questions: Question[];
  onFinish: (answers: Record<string, string[]>, timeTaken: number) => void;
}

export function ExamSession({ examType, questions, onFinish }: ExamSessionProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [timeLeft, setTimeLeft] = useState(EXAM_DURATIONS[examType]);
  const [startTime] = useState(Date.now());
  const [showExitDialog, setShowExitDialog] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];

  const finishExam = useCallback(() => {
    const timeTaken = Math.floor((Date.now() - startTime) / 1000);
    onFinish(answers, timeTaken);
  }, [answers, onFinish, startTime]);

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

  const handleMcqChange = (questionId: string, option: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: [option] }));
  };
  
  const handleMsqChange = (questionId: string, option: string) => {
    const currentAnswers = answers[questionId] || [];
    const newAnswers = currentAnswers.includes(option)
      ? currentAnswers.filter(a => a !== option)
      : [...currentAnswers, option];
    setAnswers(prev => ({ ...prev, [questionId]: newAnswers }));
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

  const getQuestionStatus = (index: number) => {
    if (answers[questions[index].id]?.length > 0) return 'answered';
    // Could add 'marked for review' status here in the future
    return 'unanswered';
  };

  const QuestionSelector = useMemo(() => (
    <Card>
      <CardHeader>
        <CardContent className="p-2">
          <p className="mb-2 text-center text-sm font-medium">Question Palette</p>
          <ScrollArea className="h-64">
            <div className="grid grid-cols-5 gap-2 p-2">
              {questions.map((q, index) => (
                <Button
                  key={q.id}
                  variant={index === currentQuestionIndex ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setCurrentQuestionIndex(index)}
                  className={cn('h-8 w-8', {
                    'bg-green-600 hover:bg-green-700 text-white': getQuestionStatus(index) === 'answered' && index !== currentQuestionIndex,
                  })}
                >
                  {index + 1}
                </Button>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </CardHeader>
    </Card>
  ), [questions, currentQuestionIndex, answers]);


  return (
    <div className="container mx-auto max-w-7xl py-8 space-y-6">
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
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold">{currentQuestion.questionText}</h2>
               <p className="text-sm text-muted-foreground">
                {currentQuestion.part ? `Part ${currentQuestion.part} | ` : ''}
                {currentQuestion.questionType} | {currentQuestion.marks} Marks
              </p>
            </CardHeader>
            <CardContent>
              {currentQuestion.questionType === 'MCQ' ? (
                 <RadioGroup
                    value={(answers[currentQuestion.id] && answers[currentQuestion.id][0]) || ""}
                    onValueChange={(value) => handleMcqChange(currentQuestion.id, value)}
                    className="space-y-4"
                  >
                    {Object.entries(currentQuestion.options).map(([key, value]) => (
                      <div key={key} className="flex items-center space-x-3 rounded-lg border p-4 transition-colors has-[:checked]:border-primary">
                        <RadioGroupItem value={key} id={`${currentQuestion.id}-${key}`} className="h-5 w-5" />
                        <Label htmlFor={`${currentQuestion.id}-${key}`} className="flex-1 text-base cursor-pointer">{value}</Label>
                      </div>
                    ))}
                  </RadioGroup>
              ) : ( // MSQ
                <div className="space-y-4">
                  {Object.entries(currentQuestion.options).map(([key, value]) => (
                    <div key={key} className="flex items-center space-x-3 rounded-lg border p-4 transition-colors has-[:checked]:border-primary">
                      <Checkbox 
                        id={`${currentQuestion.id}-${key}`}
                        checked={(answers[currentQuestion.id] || []).includes(key)}
                        onCheckedChange={() => handleMsqChange(currentQuestion.id, key)}
                      />
                      <Label htmlFor={`${currentQuestion.id}-${key}`} className="flex-1 text-base cursor-pointer">{value}</Label>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1 space-y-4">
          {QuestionSelector}
          <Card>
            <CardContent className="p-4 flex flex-col space-y-2">
                <div className="flex items-center"><div className="w-4 h-4 rounded-sm bg-green-600 mr-2"></div>Answered</div>
                <div className="flex items-center"><div className="w-4 h-4 rounded-sm border mr-2"></div>Not Answered</div>
                <div className="flex items-center"><div className="w-4 h-4 rounded-sm bg-primary border border-primary mr-2"></div>Current</div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <div className="flex justify-between items-center">
        <Button variant="outline" onClick={handlePrev} disabled={currentQuestionIndex === 0}>
          <Icons.left className="mr-2 h-4 w-4" /> Previous
        </Button>
        <div className="flex gap-2">
            <AlertDialog open={showExitDialog} onOpenChange={setShowExitDialog}>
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
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={finishExam}>Yes, Finish Exam</AlertDialogAction>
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
