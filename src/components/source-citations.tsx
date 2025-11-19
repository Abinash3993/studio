import type { Source } from "@/app/types";
import { Book } from "lucide-react";

interface SourceCitationsProps {
  sources: Source[];
}

export function SourceCitations({ sources }: SourceCitationsProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold tracking-tight flex items-center gap-2">
        <Book className="h-6 w-6 text-primary" />
        Sources
      </h2>
      <ul className="space-y-3">
        {sources.map((source, index) => (
          <li key={index} id={`source-${index}`} className="group" tabIndex={-1}>
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 rounded-lg border bg-card hover:border-primary/50 transition-all focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <div className="flex items-center gap-2">
                <span className="flex items-center justify-center w-5 h-5 text-xs font-bold rounded-full bg-secondary text-secondary-foreground border">
                  {index + 1}
                </span>
                <p className="font-medium text-foreground truncate">{source.title}</p>
              </div>
              <p className="mt-1 text-sm text-muted-foreground truncate">{source.url}</p>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
