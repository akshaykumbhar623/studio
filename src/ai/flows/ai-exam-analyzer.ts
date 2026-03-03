'use server';
/**
 * @fileOverview An AI assistant that analyzes a student's incorrect exam answers and provides feedback.
 *
 * - analyzeExamPerformance - A function that handles the analysis process.
 * - ExamAnalysisInput - The input type for the analysis function.
 * - ExamAnalysisOutput - The return type for the analysis function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const IncorrectQuestionSchema = z.object({
  questionText: z.string().describe('The full text of the question that was answered incorrectly.'),
  subject: z.string().describe('The subject of the question (e.g., Biochemistry, Genetics).'),
  topic: z.string().describe('The specific topic of the question (e.g., Enzyme Kinetics, DNA Replication).'),
});

const ExamAnalysisInputSchema = z.object({
  incorrectQuestions: z.array(IncorrectQuestionSchema).describe('A list of the questions the student answered incorrectly.'),
});
export type ExamAnalysisInput = z.infer<typeof ExamAnalysisInputSchema>;

const ExamAnalysisOutputSchema = z.object({
  analysis: z.string().describe('A detailed analysis of the student\'s performance in markdown format. It should identify weak areas based on subjects and topics from the incorrect questions and suggest a prioritized list of topics for improvement.'),
});
export type ExamAnalysisOutput = z.infer<typeof ExamAnalysisOutputSchema>;

export async function analyzeExamPerformance(input: ExamAnalysisInput): Promise<ExamAnalysisOutput> {
  return analyzeExamPerformanceFlow(input);
}

const analyzeExamPerformancePrompt = ai.definePrompt({
  name: 'analyzeExamPerformancePrompt',
  input: { schema: ExamAnalysisInputSchema },
  output: { schema: ExamAnalysisOutputSchema },
  prompt: `You are an expert academic advisor for competitive life science exams like CSIR NET and GATE. A student has just completed a mock exam, and you have been provided with a list of the questions they answered incorrectly.

Your task is to analyze this list to identify patterns of weakness and provide actionable feedback.

Here is the list of incorrect questions:
{{#each incorrectQuestions}}
- Subject: {{subject}}, Topic: {{topic}}
  Question: "{{questionText}}"
{{/each}}

Based on this data, please perform the following:
1.  **Identify Weak Areas**: Group the incorrect answers by subject and topic to find recurring patterns.
2.  **Summarize Performance**: Write a brief, encouraging summary of their performance, highlighting the subjects or topics where they seem to be struggling the most.
3.  **Create a Study Plan**: Provide a prioritized list of specific topics that the student should focus on. For each topic, suggest key concepts to review.
4.  **Format the Output**: The analysis must be formatted as a markdown string.

Example Markdown Structure:
### Performance Analysis
Based on your results, it looks like you have a strong foundation in some areas, but there are a few topics where you could use some focused review...

### Key Areas for Improvement
Here is a prioritized list of topics to focus on:

**1. Biochemistry: Enzyme Kinetics**
   - You seem to be struggling with different types of inhibition (competitive vs. non-competitive).
   - **Concepts to Review**: Michaelis-Menten kinetics, Lineweaver-Burk plots, and the specific effects of inhibitors on Vmax and Km.

**2. Genetics: Operon Models**
   - There were a couple of mistakes related to the lac and trp operons.
   - **Concepts to Review**: Positive vs. negative control, the role of inducers and co-repressors, and catabolite repression.

Now, generate the analysis for the provided list of incorrect questions.
Your response MUST be a valid JSON object with a single key "analysis", where the value is the complete markdown-formatted analysis string.
`,
});

const analyzeExamPerformanceFlow = ai.defineFlow(
  {
    name: 'analyzeExamPerformanceFlow',
    inputSchema: ExamAnalysisInputSchema,
    outputSchema: ExamAnalysisOutputSchema,
  },
  async (input) => {
    if (input.incorrectQuestions.length === 0) {
      return { analysis: "### Excellent Performance!\n\nYou answered all questions correctly. There are no specific weak areas to analyze. Great job!" };
    }
    const { output } = await analyzeExamPerformancePrompt(input);
    return output!;
  }
);
