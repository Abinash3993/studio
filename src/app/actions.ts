"use server";

import { summarizeWebContent } from "@/ai/flows/summarize-web-content";
import type { SummarizeWebContentOutput } from "@/ai/flows/summarize-web-content";

export async function getAiSummary(
  query: string
): Promise<{ data: SummarizeWebContentOutput | null; error: string | null }> {
  if (!query) {
    return { data: null, error: "Query cannot be empty." };
  }

  try {
    const result = await summarizeWebContent({ query });
    return { data: result, error: null };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
    return { data: null, error: `Failed to get summary: ${errorMessage}` };
  }
}
