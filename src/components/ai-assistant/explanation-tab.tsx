'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { getExplanationAction } from '@/lib/actions';
import { Icons } from '../icons';
import { Skeleton } from '../ui/skeleton';

const formSchema = z.object({
  prompt: z.string().min(10, 'Please enter at least 10 characters.'),
});

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export function ExplanationTab() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { prompt: '' },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    const userMessage: Message = { role: 'user', content: values.prompt };
    setMessages((prev) => [...prev, userMessage]);

    const { explanation, error } = await getExplanationAction({ biologicalConcept: values.prompt });

    if (explanation) {
      const assistantMessage: Message = { role: 'assistant', content: explanation };
      setMessages((prev) => [...prev, assistantMessage]);
    } else if (error) {
      const errorMessage: Message = { role: 'assistant', content: error };
      setMessages((prev) => [...prev, errorMessage]);
    }

    setIsLoading(false);
    form.reset();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Concept Clarification</CardTitle>
        <CardDescription>
          Ask about any biological concept or paste an MCQ for a step-by-step explanation.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="max-h-[400px] min-h-[200px] overflow-y-auto rounded-md border p-4 space-y-4">
            {messages.length === 0 && !isLoading && (
                 <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                    <Icons.lightbulb className="h-10 w-10 mb-2" />
                    <p>Your AI-powered conversation will appear here.</p>
                </div>
            )}
            {messages.map((message, index) => (
              <div key={index} className={message.role === 'user' ? 'flex justify-end' : 'flex'}>
                <div
                  className={`max-w-[80%] rounded-lg p-3 ${
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary'
                  }`}
                >
                  <p className="text-sm" style={{whiteSpace: 'pre-wrap'}}>{message.content}</p>
                </div>
              </div>
            ))}
             {isLoading && (
                <div className="flex">
                    <div className="max-w-[80%] rounded-lg p-3 bg-secondary space-y-2">
                        <Skeleton className="h-4 w-48" />
                        <Skeleton className="h-4 w-64" />
                        <Skeleton className="h-4 w-56" />
                    </div>
                </div>
            )}
          </div>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex gap-2">
              <FormField
                control={form.control}
                name="prompt"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormControl>
                      <Textarea
                        placeholder="e.g., Explain the process of glycolysis..."
                        {...field}
                        rows={1}
                        className="min-h-0"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading ? 'Thinking...' : 'Send'}
              </Button>
            </form>
          </Form>
        </div>
      </CardContent>
    </Card>
  );
}
