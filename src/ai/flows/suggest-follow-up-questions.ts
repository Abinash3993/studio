'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting follow-up questions based on a given summary.
 *
 * The flow takes a summary as input and returns a list of suggested follow-up questions.
 *
 * @example
 * // Example usage:
 * const followUpQuestions = await suggestFollowUpQuestions("The sky is blue.");
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestFollowUpQuestionsInputSchema = z.object({
  summary: z
    .string()
    .describe('The summary for which to suggest follow-up questions.'),
});
export type SuggestFollowUpQuestionsInput = z.infer<
  typeof SuggestFollowUpQuestionsInputSchema
>;

const SuggestFollowUpQuestionsOutputSchema = z.object({
  questions: z
    .array(z.string())
    .describe('A list of suggested follow-up questions.'),
});
export type SuggestFollowUpQuestionsOutput = z.infer<
  typeof SuggestFollowUpQuestionsOutputSchema
>;

export async function suggestFollowUpQuestions(
  input: SuggestFollowUpQuestionsInput
): Promise<SuggestFollowUpQuestionsOutput> {
  return suggestFollowUpQuestionsFlow(input);
}

const suggestFollowUpQuestionsPrompt = ai.definePrompt({
  name: 'suggestFollowUpQuestionsPrompt',
  input: {schema: SuggestFollowUpQuestionsInputSchema},
  output: {schema: SuggestFollowUpQuestionsOutputSchema},
  prompt: `You are an AI assistant designed to generate follow-up questions based on a given summary.

  Summary: {{{summary}}}

  Generate a list of relevant and insightful follow-up questions that would help the user explore the topic in more depth.
  The questions should be clear, concise, and open-ended.
  Return your answer as a list of questions.
  `,
});

const suggestFollowUpQuestionsFlow = ai.defineFlow(
  {
    name: 'suggestFollowUpQuestionsFlow',
    inputSchema: SuggestFollowUpQuestionsInputSchema,
    outputSchema: SuggestFollowUpQuestionsOutputSchema,
  },
  async input => {
    const {output} = await suggestFollowUpQuestionsPrompt(input);
    return output!;
  }
);
