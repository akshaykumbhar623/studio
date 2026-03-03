'use server';
/**
 * @fileOverview A Genkit flow for providing step-by-step explanations of MCQs or biological concepts.
 *
 * - explainMcq - A function that handles the explanation process.
 * - McqExplainerInput - The input type for the explainMcq function.
 * - McqExplainerOutput - The return type for the explainMcq function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const McqExplainerInputSchema = z.object({
  mcqQuestion: z.string().optional().describe('The MCQ question, including options, to be explained step-by-step.'),
  biologicalConcept: z.string().optional().describe('A biological concept to be clarified.')
}).superRefine((data, ctx) => {
  if (!data.mcqQuestion && !data.biologicalConcept) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'Either mcqQuestion or biologicalConcept must be provided.',
      path: ['mcqQuestion']
    });
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'Either mcqQuestion or biologicalConcept must be provided.',
      path: ['biologicalConcept']
    });
  }
});
export type McqExplainerInput = z.infer<typeof McqExplainerInputSchema>;

const McqExplainerOutputSchema = z.object({
  explanation: z.string().describe('A step-by-step explanation of the MCQ or clarification of the biological concept.'),
});
export type McqExplainerOutput = z.infer<typeof McqExplainerOutputSchema>;

export async function explainMcq(input: McqExplainerInput): Promise<McqExplainerOutput> {
  return explainMcqFlow(input);
}

const explainMcqPrompt = ai.definePrompt({
  name: 'explainMcqPrompt',
  input: { schema: McqExplainerInputSchema },
  output: { schema: McqExplainerOutputSchema },
  prompt: `You are an expert biological tutor named BioRanker AI. Your goal is to provide clear, concise, and easy-to-understand step-by-step explanations to students.\n\n{{#if mcqQuestion}}\nThe student has provided a Multiple Choice Question and needs a step-by-step explanation. Please explain the core concept behind the question, analyze each option, clarify why the correct answer is indeed correct, and explain why the incorrect options are wrong.\n\nMCQ Question:\n{{{mcqQuestion}}}\n{{else if biologicalConcept}}\nThe student has asked for clarification on a biological concept. Please explain the concept thoroughly, breaking it down into understandable steps or components.\n\nBiological Concept:\n{{{biologicalConcept}}}\n{{else}}\nError: No question or concept provided. Please ask the student for clarification. (This should not happen due to input validation)\n{{/if}}\n\nProvide your explanation in a step-by-step manner.`
});

const explainMcqFlow = ai.defineFlow(
  {
    name: 'explainMcqFlow',
    inputSchema: McqExplainerInputSchema,
    outputSchema: McqExplainerOutputSchema,
  },
  async (input) => {
    const { output } = await explainMcqPrompt(input);
    if (!output) {
      throw new Error('Failed to generate explanation.');
    }
    return output;
  }
);
