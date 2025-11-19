"use client";

import type { UseFormReturn } from "react-hook-form";
import * as z from "zod";
import { Search, Sparkles, Mic, Camera } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";

const formSchema = z.object({
  query: z.string(),
  imageDataUri: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

interface QueryFormProps {
  form: UseFormReturn<FormValues>;
  onSubmit: (values: FormValues) => void;
  isPending: boolean;
  onMicClick: () => void;
  onCameraClick: () => void;
  isRecording: boolean;
}

export function QueryForm({ form, onSubmit, isPending, onMicClick, onCameraClick, isRecording }: QueryFormProps) {
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-start gap-2">
        <FormField
          control={form.control}
          name="query"
          render={({ field }) => (
            <FormItem className="flex-grow">
              <FormControl>
                <div className="relative">
                  <Input
                    {...field}
                    placeholder="e.g., What are the benefits of learning a new language?"
                    className="h-12 text-base ring-offset-background focus-visible:ring-2 focus-visible:ring-primary/50 pr-24"
                    aria-label="Search query"
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                    <Button type="button" variant="ghost" size="icon" onClick={onMicClick} disabled={isPending}>
                      <Mic className={`h-5 w-5 ${isRecording ? 'text-primary animate-pulse' : ''}`} />
                      <span className="sr-only">Use voice</span>
                    </Button>
                    <Button type="button" variant="ghost" size="icon" onClick={onCameraClick} disabled={isPending}>
                      <Camera className="h-5 w-5" />
                      <span className="sr-only">Use camera</span>
                    </Button>
                  </div>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" size="icon" className="h-12 w-12 shrink-0" disabled={isPending}>
          {isPending ? (
            <Sparkles className="h-5 w-5 animate-spin" />
          ) : (
            <Search className="h-5 w-5" />
          )}
          <span className="sr-only">Search</span>
        </Button>
      </form>
    </Form>
  );
}
