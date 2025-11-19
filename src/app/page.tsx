"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { useToast } from "@/hooks/use-toast";
import { getAiSummary } from "@/app/actions";
import type { AiResponseType } from "@/app/types";

import { PixaIcon } from "@/components/icons";
import { QueryForm } from "@/components/query-form";
import { LoadingView } from "@/components/loading-view";
import { ResultView } from "@/components/result-view";
import { InitialView } from "@/components/initial-view";

const formSchema = z.object({
  query: z.string().min(3, { message: "Query must be at least 3 characters long." }),
});

type FormValues = z.infer<typeof formSchema>;

export default function Home() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<AiResponseType | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { query: "" },
  });

  const handleFormSubmit = (values: FormValues) => {
    setResult(null);
    startTransition(async () => {
      const { data, error } = await getAiSummary(values.query);
      if (error) {
        toast({ variant: "destructive", title: "Error", description: error });
        return;
      }
      setResult(data);
    });
  };

  const handleFollowUpClick = (question: string) => {
    form.setValue("query", question);
    handleFormSubmit({ query: question });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="container mx-auto px-4 py-8 md:py-16">
      <div className="flex max-w-3xl flex-col items-center mx-auto text-center">
        <PixaIcon className="h-16 w-16 text-primary mb-4" />
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-br from-foreground to-muted-foreground bg-clip-text text-transparent">
          PIXA AI
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-xl">
          Your intelligent research assistant. Ask anything and get clear, cited summaries from across the web.
        </p>
      </div>

      <div className="max-w-2xl mx-auto mt-12">
        <QueryForm form={form} onSubmit={handleFormSubmit} isPending={isPending} />
      </div>

      <div className="max-w-3xl mx-auto mt-16">
        {isPending && <LoadingView />}
        {result && !isPending && <ResultView result={result} onFollowUpClick={handleFollowUpClick} />}
        {!result && !isPending && <InitialView onQuestionClick={handleFollowUpClick} />}
      </div>
    </main>
  );
}
