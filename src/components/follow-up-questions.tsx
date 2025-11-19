import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FollowUpQuestionsProps {
  questions: string[];
  onFollowUpClick: (question: string) => void;
}

export function FollowUpQuestions({ questions, onFollowUpClick }: FollowUpQuestionsProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold tracking-tight flex items-center gap-2">
        <Sparkles className="h-6 w-6 text-primary" />
        Next Steps
      </h2>
      <div className="flex flex-col items-start gap-3">
        {questions.map((question, index) => (
          <Button
            key={index}
            variant="ghost"
            onClick={() => onFollowUpClick(question)}
            className="h-auto p-2 text-left text-base text-muted-foreground hover:text-foreground"
          >
            {question}
          </Button>
        ))}
      </div>
    </div>
  );
}
