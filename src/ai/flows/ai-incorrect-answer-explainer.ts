'use server';
/**
 * @fileOverview An AI assistant that explains why a student's answer to an MCQ was incorrect and provides the correct logic.
 *
 * - aiIncorrectAnswerExplainer - A function that handles the explanation process for incorrect answers.
 * - AiIncorrectAnswerExplainerInput - The input type for the aiIncorrectAnswerExplainer function.
 * - AiIncorrectAnswerExplainerOutput - The return type for the aiIncorrectAnswerExplainer function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiIncorrectAnswerExplainerInputSchema = z.object({
  questionText: z.string().describe('The multiple-choice question text.'),
  options: z.array(z.string()).describe('An array of possible answer options.'),
  userAnswer: z.string().describe('The option selected by the user.'),
  correctAnswer: z.string().describe('The correct answer option.'),
  explanation: z.string().describe('The provided explanation for the correct answer from the database.'),
});
export type AiIncorrectAnswerExplainerInput = z.infer<typeof AiIncorrectAnswerExplainerInputSchema>;

const AiIncorrectAnswerExplainerOutputSchema = z.object({
  explanation: z.string().describe('A detailed explanation from the AI about why the user\'s answer was incorrect and the correct logical reasoning.'),
});
export type AiIncorrectAnswerExplainerOutput = z.infer<typeof AiIncorrectAnswerExplainerOutputSchema>;

export async function aiIncorrectAnswerExplainer(input: AiIncorrectAnswerExplainerInput): Promise<AiIncorrectAnswerExplainerOutput> {
  return aiIncorrectAnswerExplainerFlow(input);
}

const aiIncorrectAnswerExplainerPrompt = ai.definePrompt({
  name: 'aiIncorrectAnswerExplainerPrompt',
  input: {schema: AiIncorrectAnswerExplainerInputSchema},
  output: {schema: AiIncorrectAnswerExplainerOutputSchema},
  prompt: `You are an expert tutor in Life Sciences and Biotechnology, helping students understand their mistakes in multiple-choice questions. Your goal is to provide a clear, concise, and helpful explanation.

A student attempted a question and chose an incorrect answer. Your task is to:
1. Explain clearly why the student's chosen answer was incorrect.
2. Provide the correct logical reasoning for the correct answer, possibly expanding on the given explanation if beneficial.

Here is the question and related information:

Question: {{{questionText}}}

Options:
{{#each options}}
- {{{this}}}
{{/each}}

Student's Chosen Answer: {{{userAnswer}}}
Correct Answer: {{{correctAnswer}}}
Provided Explanation (from database for correct answer): {{{explanation}}}

Based on the above context, provide your detailed explanation focusing on correcting the student's misunderstanding and clarifying the correct concept.`,
});

const aiIncorrectAnswerExplainerFlow = ai.defineFlow(
  {
    name: 'aiIncorrectAnswerExplainerFlow',
    inputSchema: AiIncorrectAnswerExplainerInputSchema,
    outputSchema: AiIncorrectAnswerExplainerOutputSchema,
  },
  async (input) => {
    const {output} = await aiIncorrectAnswerExplainerPrompt(input);
    return output!;
  }
);
