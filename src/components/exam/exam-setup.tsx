'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Icons } from '@/components/icons';
import type { ExamConfig } from '@/app/(app)/exam/page';
import type { ExamType } from '@/lib/types';

interface ExamSetupProps {
  onStartExam: (config: ExamConfig) => void;
}

const exams = [
  {
    type: 'CSIR',
    title: 'CSIR NET Lifescience',
    description: 'A full-length mock test simulating the CSIR NET exam pattern.',
    duration: '120 mins',
    questions: '10',
  },
  {
    type: 'GATE',
    title: 'GATE Biotechnology',
    description: 'A full-length mock test based on the GATE Biotechnology syllabus.',
    duration: '180 mins',
    questions: '10',
  },
];

export function ExamSetup({ onStartExam }: ExamSetupProps) {
  return (
    <div className="container mx-auto max-w-4xl py-8">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight">Real Exam Mode</h1>
        <p className="text-muted-foreground">Select an exam to start your full-length timed test.</p>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        {exams.map((exam) => (
          <Card key={exam.type}>
            <CardHeader>
              <CardTitle>{exam.title}</CardTitle>
              <CardDescription>{exam.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground flex items-center"><Icons.clock className="mr-2 h-4 w-4" /> Duration</span>
                <span className="font-medium">{exam.duration}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground flex items-center"><Icons.helpCircle className="mr-2 h-4 w-4" /> Questions</span>
                <span className="font-medium">{exam.questions}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full" onClick={() => onStartExam({ examType: exam.type as ExamType })}>
                Start Exam
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
