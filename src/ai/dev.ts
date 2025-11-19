import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-web-content.ts';
import '@/ai/flows/suggest-follow-up-questions.ts';
import '@/ai/flows/cite-sources-in-summary.ts';