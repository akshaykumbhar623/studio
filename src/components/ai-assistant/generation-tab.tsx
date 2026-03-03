'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { generateQuestionsAction } from '@/lib/actions';
import type { GeneratePracticeQuestionsOutput } from '@/ai/flows/ai-practice-question-generator';
import { availableSubjects } from '@/lib/data';
import { Icons } from '../icons';
import { Skeleton } from '../ui/skeleton';

const formSchema = z.object({
  examType: z.enum(['CSIR', 'GATE']),
  subject: z.enum(["Biochemistry", "Cell Biology", "Genetics", "Immunology"]),
  numQuestions: z.coerce.number().min(1).max(20),
  difficulty: z.enum(['Easy', 'Medium', 'Hard']),
  topic: z.string().optional(),
});

export function GenerationTab() {
  const [generatedQuestions, setGeneratedQuestions] = useState<GeneratePracticeQuestionsOutput>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      examType: 'CSIR',
      subject: 'Biochemistry',
      numQuestions: 3,
      difficulty: 'Medium',
      topic: '',
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    setError(null);
    setGeneratedQuestions([]);
    const { questions, error } = await generateQuestionsAction(values);
    if (questions) {
      setGeneratedQuestions(questions);
    } else {
      setError(error || 'An unknown error occurred.');
    }
    setIsLoading(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Practice Question Generator</CardTitle>
        <CardDescription>
          Generate custom MCQs on any topic to test your knowledge.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField name="examType" control={form.control} render={({ field }) => (
                <FormItem>
                  <FormLabel>Exam Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                    <SelectContent>
                      <SelectItem value="CSIR">CSIR NET</SelectItem>
                      <SelectItem value="GATE">GATE</SelectItem>
                    </SelectContent>
                  </Select>
                </FormItem>
              )} />
              <FormField name="subject" control={form.control} render={({ field }) => (
                <FormItem>
                  <FormLabel>Subject</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                    <SelectContent>
                      {availableSubjects.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </FormItem>
              )} />
              <FormField name="difficulty" control={form.control} render={({ field }) => (
                <FormItem>
                  <FormLabel>Difficulty</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                    <SelectContent>
                      <SelectItem value="Easy">Easy</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="Hard">Hard</SelectItem>
                    </SelectContent>
                  </Select>
                </FormItem>
              )} />
              <FormField name="numQuestions" control={form.control} render={({ field }) => (
                <FormItem>
                  <FormLabel>Number (1-20)</FormLabel>
                  <FormControl><Input type="number" {...field} /></FormControl>
                </FormItem>
              )} />
               <div className="sm:col-span-2">
                 <FormField name="topic" control={form.control} render={({ field }) => (
                  <FormItem>
                    <FormLabel>Topic (Optional)</FormLabel>
                    <FormControl><Input placeholder="e.g., Krebs Cycle" {...field} /></FormControl>
                  </FormItem>
                )} />
               </div>
            </div>
            <Button type="submit" disabled={isLoading}>{isLoading ? 'Generating...' : 'Generate Questions'}</Button>
          </form>
        </Form>
        <div className="mt-8">
          {isLoading && (
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}
            </div>
          )}
          {error && <p className="text-destructive">{error}</p>}
          {generatedQuestions.length > 0 && (
            <Accordion type="single" collapsible className="w-full">
              {generatedQuestions.map((q, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger>{`Question ${index + 1}: ${q.questionText.substring(0, 80)}...`}</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-2 p-2">
                      <p className="font-medium">{q.questionText}</p>
                      <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                        <li>A: {q.optionA}</li>
                        <li>B: {q.optionB}</li>
                        <li>C: {q.optionC}</li>
                        <li>D: {q.optionD}</li>
                      </ul>
                      <p className="pt-2"><strong>Correct Answer: {q.correctAnswer}</strong></p>
                      <p className="text-sm text-muted-foreground pt-1">{q.explanation}</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          )}
          {!isLoading && !error && generatedQuestions.length === 0 && (
            <div className="mt-8 text-center text-muted-foreground">
                <p>Generated questions will appear here.</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
