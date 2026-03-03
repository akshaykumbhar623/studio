'use server';

import { explainMcq, type McqExplainerInput } from "@/ai/flows/ai-mcq-explainer";
import { generatePracticeQuestions, type GeneratePracticeQuestionsInput, type GeneratePracticeQuestionsOutput } from "@/ai/flows/ai-practice-question-generator";
import { analyzeExamPerformance, type ExamAnalysisInput } from "@/ai/flows/ai-exam-analyzer";

export async function getExplanationAction(input: McqExplainerInput): Promise<{ explanation?: string; error?: string }> {
  try {
    const result = await explainMcq(input);
    return { explanation: result.explanation };
  } catch (error) {
    console.error(error);
    return { error: 'Failed to get explanation. Please try again.' };
  }
}

export async function generateQuestionsAction(input: GeneratePracticeQuestionsInput): Promise<{ questions?: GeneratePracticeQuestionsOutput; error?: string }> {
  try {
    const questions = await generatePracticeQuestions(input);
    return { questions };
  } catch (error) {
    console.error(error);
    return { error: 'Failed to generate questions. Please try again.' };
  }
}

export async function getAnalysisAction(input: ExamAnalysisInput): Promise<{ analysis?: string; error?: string }> {
  try {
    const result = await analyzeExamPerformance(input);
    return { analysis: result.analysis };
  } catch (error) {
    console.error('Error getting analysis:', error);
    return { error: 'Failed to generate performance analysis. Please try again later.' };
  }
}
