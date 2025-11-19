"use server";

import { summarizeWebContent, type SummarizeWebContentInput } from "@/ai/flows/summarize-web-content";
import type { SummarizeWebContentOutput } from "@/ai/flows/summarize-web-content";

export async function getAiSummary(
  input: SummarizeWebContentInput
): Promise<{ data: SummarizeWebContentOutput | null; error: string | null }> {
  if (!input.query && !input.imageDataUri) {
    return { data: null, error: "Query or image must be provided." };
  }

  try {
    const result = await summarizeWebContent(input);
    return { data: result, error: null };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
    return { data: null, error: `Failed to get summary: ${errorMessage}` };
  }
}
