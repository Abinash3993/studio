'use server';

/**
 * @fileOverview Summarizes content from multiple web sources based on a user query.
 *
 * - summarizeWebContent - A function that takes a query and returns a summarized response with cited sources and follow-up questions.
 * - SummarizeWebContentInput - The input type for the summarizeWebContent function.
 * - SummarizeWebContentOutput - The return type for the summarizeWebContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeWebContentInputSchema = z.object({
  query: z.string().describe('The search query to summarize web content for.'),
  imageDataUri: z.optional(z.string().describe(
      "An image, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    )),
});

export type SummarizeWebContentInput = z.infer<typeof SummarizeWebContentInputSchema>;

const SummarizeWebContentOutputSchema = z.object({
  summary: z.string().describe('The summarized content from multiple web sources.'),
  sources: z.array(
    z.object({
      title: z.string().describe('The title of the source.'),
      url: z.string().url().describe('The URL of the source.'),
    })
  ).describe('The sources used to generate the summary.'),
  followUpQuestions: z.array(
    z.string().describe('Suggested follow-up questions related to the topic.')
  ).describe('Suggested follow-up questions to explore the topic further.'),
});

export type SummarizeWebContentOutput = z.infer<typeof SummarizeWebContentOutputSchema>;

// Define a tool to search the web and return snippets.
const webSearch = ai.defineTool({
  name: 'webSearch',
  description: 'Searches the web and returns snippets of relevant content.',
  inputSchema: z.object({
    query: z.string().describe('The search query.'),
  }),
  outputSchema: z.array(z.object({
    title: z.string().describe('The title of the web page.'),
    url: z.string().url().describe('The URL of the web page.'),
    snippet: z.string().describe('A snippet of the web page content.'),
  })),
}, async (input) => {
  // TODO: Implement the web search functionality here.
  // This is a placeholder; replace with actual web search implementation.
  // For now, return mock data.
  return [
    {
      title: 'Example Web Page 1',
      url: 'https://example.com/page1',
      snippet: 'This is a snippet from example web page 1 about the query.',
    },
    {
      title: 'Example Web Page 2',
      url: 'https://example.com/page2',
      snippet: 'This is a snippet from example web page 2 related to the query.',
    },
  ];
});

const summarizePrompt = ai.definePrompt({
  name: 'summarizePrompt',
  tools: [webSearch],
  input: { schema: SummarizeWebContentInputSchema },
  output: { schema: SummarizeWebContentOutputSchema },
  prompt: `You are an AI assistant that summarizes information from multiple web sources.

  {{#if imageDataUri}}
  An image has been provided. Analyze the image and use it as the primary context for the summary.
  Image: {{media url=imageDataUri}}
  {{/if}}

  Given the following query: {{{query}}}
  
  {{#if imageDataUri}}
  If the query is related to the image, answer it. Otherwise, describe the image.
  {{else}}
  1. Use the webSearch tool to find relevant web pages.
  2. Summarize the content from the web pages into a concise summary.
  {{/if}}

  3. Cite the sources used in the summary if applicable.
  4. Suggest relevant follow-up questions to help users explore the topic further.

  Output the summary, sources, and follow-up questions in the format specified in the output schema.
`,
});

const summarizeWebContentFlow = ai.defineFlow(
  {
    name: 'summarizeWebContentFlow',
    inputSchema: SummarizeWebContentInputSchema,
    outputSchema: SummarizeWebContentOutputSchema,
  },
  async input => {
    const { output } = await summarizePrompt(input);
    return output!;
  }
);

export async function summarizeWebContent(input: SummarizeWebContentInput): Promise<SummarizeWebContentOutput> {
  return summarizeWebContentFlow(input);
}
