'use client';

import { useState } from 'react';
import type { Question } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { Icons } from '../icons';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { AiExplanationDialog } from './ai-explanation-dialog';

interface QuizSessionProps {
  questions: Question[];
  onEndQuiz: () => void;
}

type AnswerState = 'unanswered' | 'correct' | 'incorrect';

export function QuizSession({ questions, onEndQuiz }: QuizSessionProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [answerState, setAnswerState] = useState<AnswerState>('unanswered');
  const [score, setScore] = useState(0);

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  const handleSubmitAnswer = () => {
    if (!selectedOption) return;

    if (selectedOption === currentQuestion.correctAnswer) {
      setAnswerState('correct');
      setScore(score + 1);
    } else {
      setAnswerState('incorrect');
    }
  };

  const handleNextQuestion = () => {
    setAnswerState('unanswered');
    setSelectedOption(null);
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // End of quiz
      alert(`Quiz finished! Your score: ${score}/${questions.length}`);
      onEndQuiz();
    }
  };

  const getOptionClass = (option: string) => {
    if (answerState === 'unanswered') return '';
    if (option === currentQuestion.correctAnswer) return 'bg-green-100 border-green-300 dark:bg-green-900/50 dark:border-green-700';
    if (option === selectedOption && answerState === 'incorrect') return 'bg-red-100 border-red-300 dark:bg-red-900/50 dark:border-red-700';
    return '';
  };
  
  const getRadioIndicatorClass = (option: string) => {
    if (answerState === 'unanswered') return '';
    if (option === currentQuestion.correctAnswer) return 'text-green-600';
    if (option === selectedOption && answerState === 'incorrect') return 'text-red-600';
    return 'text-primary';
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <Progress value={progress} className="mb-4" />
        <p className="text-sm text-muted-foreground">Question {currentQuestionIndex + 1} of {questions.length}</p>
        <h2 className="text-xl font-semibold">{currentQuestion.questionText}</h2>
      </CardHeader>
      <CardContent>
        <RadioGroup
          value={selectedOption ?? undefined}
          onValueChange={setSelectedOption}
          disabled={answerState !== 'unanswered'}
          className="space-y-4"
        >
          {Object.entries(currentQuestion.options).map(([key, value]) => (
            <div
              key={key}
              className={cn(
                'flex items-center space-x-3 rounded-lg border p-4 transition-colors',
                getOptionClass(key)
              )}
            >
              <RadioGroupItem value={key} id={key} className={cn('h-5 w-5', getRadioIndicatorClass(key))} />
              <Label htmlFor={key} className="flex-1 text-base cursor-pointer">{value}</Label>
            </div>
          ))}
        </RadioGroup>

        {answerState !== 'unanswered' && (
          <Alert className={cn('mt-6', answerState === 'correct' ? 'border-green-300 dark:border-green-700' : 'border-red-300 dark:border-red-700')}>
            {answerState === 'correct' ? <Icons.checkCircle className="h-4 w-4 text-green-600" /> : <Icons.xCircle className="h-4 w-4 text-red-600" />}
            <AlertTitle className={cn(answerState === 'correct' ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400')}>
              {answerState === 'correct' ? 'Correct!' : `Incorrect. The correct answer is ${currentQuestion.correctAnswer}.`}
            </AlertTitle>
            <AlertDescription className="mt-2 text-foreground/80">
              {currentQuestion.explanation}
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={onEndQuiz}>End Quiz</Button>
        {answerState === 'unanswered' ? (
          <Button onClick={handleSubmitAnswer} disabled={!selectedOption}>Submit Answer</Button>
        ) : (
          <div className="flex gap-2">
            <AiExplanationDialog question={currentQuestion} userAnswer={selectedOption} />
            <Button onClick={handleNextQuestion}>
              {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
              <Icons.right className="ml-2 h-4 w-4" />
            </Button>
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
