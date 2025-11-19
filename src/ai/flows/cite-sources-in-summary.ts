'use server';

/**
 * @fileOverview A flow that generates a summarized response based on multiple sources and cites the sources used.
 *
 * - citeSourcesInSummary - A function that handles the AI-powered search and summarization with source citation.
 * - CiteSourcesInSummaryInput - The input type for the citeSourcesInSummary function.
 * - CiteSourcesInSummaryOutput - The return type for the citeSourcesInSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CiteSourcesInSummaryInputSchema = z.object({
  query: z.string().describe('The search query entered by the user.'),
  searchResults: z.array(z.object({
    title: z.string().describe('The title of the search result.'),
    url: z.string().url().describe('The URL of the search result.'),
    snippet: z.string().describe('A snippet from the search result.'),
  })).describe('The search results to summarize.'),
});
export type CiteSourcesInSummaryInput = z.infer<typeof CiteSourcesInSummaryInputSchema>;

const CiteSourcesInSummaryOutputSchema = z.object({
  summary: z.string().describe('The summarized response with citations.'),
  citations: z.array(z.object({
    title: z.string().describe('The title of the cited source.'),
    url: z.string().url().describe('The URL of the cited source.'),
  })).describe('The sources cited in the summary.'),
  followUpQuestions: z.array(z.string()).describe('Suggested follow-up questions.'),
});
export type CiteSourcesInSummaryOutput = z.infer<typeof CiteSourcesInSummaryOutputSchema>;

export async function citeSourcesInSummary(input: CiteSourcesInSummaryInput): Promise<CiteSourcesInSummaryOutput> {
  return citeSourcesInSummaryFlow(input);
}

const citeSourcesInSummaryPrompt = ai.definePrompt({
  name: 'citeSourcesInSummaryPrompt',
  input: {schema: CiteSourcesInSummaryInputSchema},
  output: {schema: CiteSourcesInSummaryOutputSchema},
  prompt: `You are an AI assistant that summarizes information from multiple sources and cites them.

  Given the following search results:
  {{#each searchResults}}
  Source {{@index}}:
  Title: {{this.title}}
  URL: {{this.url}}
  Snippet: {{this.snippet}}
  {{/each}}

  Generate a summarized response to the query: {{{query}}}.
  Cite the sources used in the summary by including the source number in brackets, e.g., [1].

  Also, suggest three relevant follow-up questions to help the user explore the topic further.

  Your response should be in the following format:
  {
    "summary": "The summarized response with citations.",
    "citations": [
      {
        "title": "Title of the cited source",
        "url": "URL of the cited source"
      }
    ],
    "followUpQuestions": ["Follow-up question 1", "Follow-up question 2", "Follow-up question 3"]
  }`,
});

const citeSourcesInSummaryFlow = ai.defineFlow(
  {
    name: 'citeSourcesInSummaryFlow',
    inputSchema: CiteSourcesInSummaryInputSchema,
    outputSchema: CiteSourcesInSummaryOutputSchema,
  },
  async input => {
    const {output} = await citeSourcesInSummaryPrompt(input);
    return output!;
  }
);
