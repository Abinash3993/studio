import { Lightbulb, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const exampleQuestions = [
  "What are the latest advancements in AI?",
  "How does blockchain technology work?",
  "Compare and contrast React and Vue.js",
  "What is the future of renewable energy?",
];

interface InitialViewProps {
  onQuestionClick: (question: string) => void;
}

export function InitialView({ onQuestionClick }: InitialViewProps) {
  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-2 text-lg text-muted-foreground">
        <Lightbulb className="h-5 w-5" />
        <span>Try an example</span>
      </div>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {exampleQuestions.map((q) => (
          <Button
            key={q}
            variant="outline"
            className="h-auto justify-between text-left p-4"
            onClick={() => onQuestionClick(q)}
          >
            <span className="text-base">{q}</span>
            <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0 ml-2" />
          </Button>
        ))}
      </div>
    </div>
  );
}
