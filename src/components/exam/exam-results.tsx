'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Icons } from '@/components/icons';
import type { ExamResult } from '@/app/(app)/exam/page';

interface ExamResultsProps {
  results: ExamResult;
  onRestart: () => void;
}

export function ExamResults({ results, onRestart }: ExamResultsProps) {
    
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}m ${s}s`;
  };

  const accuracy = results.total > 0 ? ((results.score / results.total) * 100).toFixed(1) : 0;

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-10rem)]">
      <Card className="w-full max-w-lg text-center">
        <CardHeader>
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Icons.checkCircle className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-3xl">Exam Finished!</CardTitle>
            <CardDescription>You have completed the {results.examType} mock exam. Here's how you performed.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="grid grid-cols-3 divide-x rounded-lg border">
                <div className="p-4">
                    <p className="text-sm text-muted-foreground">Score</p>
                    <p className="text-2xl font-bold">{results.score}/{results.total}</p>
                </div>
                <div className="p-4">
                    <p className="text-sm text-muted-foreground">Accuracy</p>
                    <p className="text-2xl font-bold">{accuracy}%</p>
                </div>
                <div className="p-4">
                    <p className="text-sm text-muted-foreground">Time Taken</p>
                    <p className="text-2xl font-bold">{formatTime(results.timeTaken)}</p>
                </div>
            </div>
        </CardContent>
        <CardFooter>
            <Button className="w-full" onClick={onRestart}>
                <Icons.practice className="mr-2 h-4 w-4" />
                Back to Exam Selection
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
