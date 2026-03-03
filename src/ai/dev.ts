import { config } from 'dotenv';
config();

import '@/ai/flows/ai-incorrect-answer-explainer.ts';
import '@/ai/flows/ai-mcq-explainer.ts';
import '@/ai/flows/ai-practice-question-generator.ts';
import '@/ai/flows/ai-exam-analyzer.ts';
