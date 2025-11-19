import type { AiResponseType } from "@/app/types";
import { Separator } from "@/components/ui/separator";
import { SummaryContent } from "@/components/summary-content";
import { SourceCitations } from "@/components/source-citations";
import { FollowUpQuestions } from "@/components/follow-up-questions";
import { Sparkles } from 'lucide-react';


interface ResultViewProps {
  result: AiResponseType;
  onFollowUpClick: (question: string) => void;
}

export function ResultView({ result, onFollowUpClick }: ResultViewProps) {
  const { summary, sources, followUpQuestions } = result;

  return (
    <article className="space-y-12">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight flex items-center gap-2 mb-4">
          <Sparkles className="h-6 w-6 text-primary" />
          Summary
        </h2>
        <SummaryContent summary={summary} sources={sources} />
      </div>

      {sources?.length > 0 && <Separator />}

      {sources?.length > 0 && <SourceCitations sources={sources} />}
      
      {followUpQuestions?.length > 0 && <Separator />}

      {followUpQuestions?.length > 0 && (
        <FollowUpQuestions questions={followUpQuestions} onFollowUpClick={onFollowUpClick} />
      )}
    </article>
  );
}
