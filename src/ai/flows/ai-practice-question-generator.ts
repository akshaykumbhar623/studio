'use server';
/**
 * @fileOverview A Genkit flow for generating practice questions based on user input.
 *
 * - generatePracticeQuestions - A function that generates practice questions.
 * - GeneratePracticeQuestionsInput - The input type for the generatePracticeQuestions function.
 * - GeneratePracticeQuestionsOutput - The return type for the generatePracticeQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePracticeQuestionsInputSchema = z.object({
  examType: z.string().describe('The type of exam, e.g., CSIR or GATE.'),
  subject: z.string().describe('The subject area for the questions, e.g., Biochemistry.'),
  topic: z.string().optional().describe('An optional specific topic to generate questions about.'),
  difficulty: z.enum(['Easy', 'Medium', 'Hard']).describe('The difficulty level of the questions.'),
  exampleQuestion: z.string().optional().describe('An optional example question to base new questions on.'),
  numQuestions: z.number().int().min(1).max(20).default(3).describe('The number of practice questions to generate (1-20).'),
});
export type GeneratePracticeQuestionsInput = z.infer<typeof GeneratePracticeQuestionsInputSchema>;

const PracticeQuestionOutputSchema = z.object({
  questionText: z.string().describe('The text of the multiple-choice question.'),
  optionA: z.string().describe('The text for option A.'),
  optionB: z.string().describe('The text for option B.'),
  optionC: z.string().describe('The text for option C.'),
  optionD: z.string().describe('The text for option D.'),
  correctAnswer: z.enum(['A', 'B', 'C', 'D']).describe('The letter (A, B, C, or D) corresponding to the correct answer.'),
  explanation: z.string().describe('A detailed explanation for the correct answer.'),
});

const GeneratePracticeQuestionsOutputSchema = z.array(PracticeQuestionOutputSchema).describe('An array of generated practice questions.');
export type GeneratePracticeQuestionsOutput = z.infer<typeof GeneratePracticeQuestionsOutputSchema>;

export async function generatePracticeQuestions(input: GeneratePracticeQuestionsInput): Promise<GeneratePracticeQuestionsOutput> {
  return generatePracticeQuestionsFlow(input);
}

const practiceQuestionGeneratorPrompt = ai.definePrompt({
  name: 'practiceQuestionGeneratorPrompt',
  input: {schema: GeneratePracticeQuestionsInputSchema},
  output: {schema: GeneratePracticeQuestionsOutputSchema},
  prompt: `You are an expert in creating multiple-choice questions for competitive exams like {{examType}} in the subject of {{subject}}.
Your task is to generate {{numQuestions}} new multiple-choice questions with four options (A, B, C, D), a correct answer, and a detailed explanation.
The questions should be of '{{difficulty}}' difficulty.

Constraint: Avoid fabricated references. Ensure the biological concepts are accurate.

{{#if topic}}
Generate questions specifically on the topic: "{{{topic}}}".
{{else if exampleQuestion}}
Generate questions similar to the following example question in terms of style, concept, and difficulty:
"{{{exampleQuestion}}}"
{{/if}}

If both topic and example question are provided, prioritize generating questions related to the example question within the specified topic.

Respond STRICTLY in JSON format, as an array of question objects. Each object should have the following keys:
"questionText": string
"optionA": string
"optionB": string
"optionC": string
"optionD": string
"correctAnswer": "A" | "B" | "C" | "D"
"explanation": string

Example of a single question object:
{
  "questionText": "Which of the following amino acids is non-polar?",
  "optionA": "Lysine",
  "optionB": "Serine",
  "optionC": "Alanine",
  "optionD": "Aspartic Acid",
  "correctAnswer": "C",
  "explanation": "Alanine has a methyl group as its side chain, making it non-polar. Lysine is basic/polar, Serine is polar, and Aspartic Acid is acidic/polar."
}

Generate the array of {{numQuestions}} questions now:`,
});

const generatePracticeQuestionsFlow = ai.defineFlow(
  {
    name: 'generatePracticeQuestionsFlow',
    inputSchema: GeneratePracticeQuestionsInputSchema,
    outputSchema: GeneratePracticeQuestionsOutputSchema,
  },
  async (input) => {
    const {output} = await practiceQuestionGeneratorPrompt(input);
    if (!output) {
      throw new Error('Failed to generate practice questions.');
    }
    return output;
  }
);
