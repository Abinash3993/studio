"use client";

import type { UseFormReturn } from "react-hook-form";
import * as z from "zod";
import { Search, Sparkles, Mic, Camera, X } from "lucide-react";
import Image from "next/image";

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
  const imageDataUri = form.watch("imageDataUri");
  const query = form.watch("query");
  const isSubmitDisabled = isPending || (!query && !imageDataUri);

  const removeImage = () => {
    form.setValue("imageDataUri", undefined);
    const fileInput = document.getElementById('file-input') as HTMLInputElement | null;
    if (fileInput) {
      fileInput.value = '';
    }
  };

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
                  {imageDataUri && (
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 h-8 w-8 flex items-center">
                      <div className="relative h-8 w-8 rounded-md overflow-hidden">
                        <Image src={imageDataUri} alt="Uploaded image" fill={true} objectFit="cover" />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={removeImage}
                          className="absolute top-0 right-0 h-4 w-4 p-0 bg-black/50 hover:bg-black/70 text-white rounded-full"
                          style={{ transform: 'translate(25%, -25%)' }}
                        >
                          <X className="h-3 w-3" />
                          <span className="sr-only">Remove image</span>
                        </Button>
                      </div>
                    </div>
                  )}
                  <Input
                    {...field}
                    placeholder="Describe an image or ask a question..."
                    className={`h-12 text-base ring-offset-background focus-visible:ring-2 focus-visible:ring-primary/50 pr-24 ${imageDataUri ? 'pl-14' : ''}`}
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
        <Button type="submit" size="icon" className="h-12 w-12 shrink-0" disabled={isSubmitDisabled}>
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
