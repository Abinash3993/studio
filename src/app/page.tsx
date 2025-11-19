"use client";

import { useState, useTransition, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Search, BrainCircuit, BookCheck, Image as ImageIcon, Mic } from "lucide-react";


import { useToast } from "@/hooks/use-toast";
import { getAiSummary } from "@/app/actions";
import type { AiResponseType } from "@/app/types";

import { PixaIcon } from "@/components/icons";
import { QueryForm } from "@/components/query-form";
import { LoadingView } from "@/components/loading-view";
import { ResultView } from "@/components/result-view";
import { InitialView } from "@/components/initial-view";

const formSchema = z.object({
  query: z.string(),
  imageDataUri: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const features = [
  {
    icon: BrainCircuit,
    title: "AI-Powered Summaries",
    description: "Get concise, easy-to-read summaries from multiple sources, powered by advanced AI.",
  },
  {
    icon: BookCheck,
    title: "Cited Sources",
    description: "Every summary includes citations, so you can verify the information and explore topics further.",
  },
    {
    icon: ImageIcon,
    title: "Visual Search",
    description: "Upload an image to get information, ask questions, or identify what's in the picture.",
  },
  {
    icon: Mic,
    title: "Voice Queries",
    description: "Simply speak your question and let our AI find the answers for you. It's that easy.",
  },
];


export default function Home() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<AiResponseType | null>(null);
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isRecording, setIsRecording] = useState(false);
  const recognitionRef = useRef<any>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { query: "", imageDataUri: undefined },
  });

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        form.setValue("query", transcript);
        handleFormSubmit({ ...form.getValues(), query: transcript });
        setIsRecording(false);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error("Speech recognition error", event.error);
        toast({ variant: "destructive", title: "Voice Error", description: event.error });
        setIsRecording(false);
      };

      recognitionRef.current.onend = () => {
        setIsRecording(false);
      };
    }
  }, [form, toast]);

  const handleFormSubmit = (values: FormValues) => {
    if (!values.query && !values.imageDataUri) {
      return; // Do not submit if both are empty
    }
    setResult(null);
    startTransition(async () => {
      // Use "Describe this image" as query if only image is present
      const submissionValues = {
        ...values,
        query: values.imageDataUri && !values.query ? "Describe this image" : values.query,
      };

      const { data, error } = await getAiSummary(submissionValues);
      if (error) {
        toast({ variant: "destructive", title: "Error", description: error });
        return;
      }
      setResult(data);
      // Do not reset image data URI here so it stays visible
    });
  };

  const handleFollowUpClick = (question: string) => {
    form.setValue("query", question);
    form.setValue("imageDataUri", undefined); // Clear image for follow-up
    handleFormSubmit({ query: question });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  
  const handleMicClick = () => {
    if (isRecording) {
      recognitionRef.current?.stop();
    } else {
      recognitionRef.current?.start();
      setIsRecording(true);
      toast({ title: "Listening...", description: "Speak your query now." });
    }
  };

  const handleCameraClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (loadEvent) => {
        const dataUri = loadEvent.target?.result as string;
        form.setValue("imageDataUri", dataUri);
        // Do not auto-submit here, user will press the search button
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <>
    <main className="container mx-auto px-4 py-8 md:py-16">
      <div className="flex max-w-3xl flex-col items-center mx-auto text-center">
        <PixaIcon className="h-12 w-12 text-primary mb-4" />
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-br from-foreground to-muted-foreground bg-clip-text text-transparent">
          PIXA AI
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-xl">
          Your intelligent research assistant. Ask anything and get clear, cited summaries from across the web.
        </p>
      </div>

      <div className="max-w-2xl mx-auto mt-12" id="search-section">
        <QueryForm 
          form={form} 
          onSubmit={handleFormSubmit} 
          isPending={isPending}
          onMicClick={handleMicClick}
          onCameraClick={handleCameraClick}
          isRecording={isRecording}
        />
        <input 
          type="file" 
          id="file-input"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept="image/*"
        />
      </div>

      <div className="max-w-3xl mx-auto mt-16">
        {isPending && <LoadingView />}
        {result && !isPending && <ResultView result={result} onFollowUpClick={handleFollowUpClick} />}
        {!result && !isPending && <InitialView onQuestionClick={handleFollowUpClick} />}
      </div>
    </main>

    <section className="py-16 md:py-24 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Features</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Discover what makes PIXA AI the smartest way to search.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="flex flex-col items-center md:items-start text-center md:text-left md:flex-row gap-4">
                  <div className="flex-shrink-0 h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">{feature.title}</h3>
                    <p className="mt-2 text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

    <footer className="py-8 bg-background">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} PIXA AI. All rights reserved.</p>
        </div>
    </footer>
    </>
  );
}
