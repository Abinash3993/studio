"use client";

import type { UseFormReturn } from "react-hook-form";
import * as z from "zod";
import { Search, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";

const formSchema = z.object({
  query: z.string().min(3, { message: "Query must be at least 3 characters long." }),
});

type FormValues = z.infer<typeof formSchema>;

interface QueryFormProps {
  form: UseFormReturn<FormValues>;
  onSubmit: (values: FormValues) => void;
  isPending: boolean;
}

export function QueryForm({ form, onSubmit, isPending }: QueryFormProps) {
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-start gap-2">
        <FormField
          control={form.control}
          name="query"
          render={({ field }) => (
            <FormItem className="flex-grow">
              <FormControl>
                <Input
                  {...field}
                  placeholder="e.g., What are the benefits of learning a new language?"
                  className="h-12 text-base ring-offset-background focus-visible:ring-2 focus-visible:ring-primary/50"
                  aria-label="Search query"
                />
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
