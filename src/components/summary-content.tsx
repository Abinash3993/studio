import type { Source } from "@/app/types";

interface SummaryContentProps {
  summary: string;
  sources: Source[];
}

export function SummaryContent({ summary, sources }: SummaryContentProps) {
  const parts = summary.split(/(\[\d+\])/g).filter(Boolean);

  return (
    <p className="text-lg leading-relaxed text-foreground/90">
      {parts.map((part, index) => {
        const citationMatch = part.match(/\[(\d+)\]/);
        if (citationMatch) {
          const sourceIndex = parseInt(citationMatch[1], 10) - 1;
          if (sources[sourceIndex]) {
            return (
              <sup key={index} className="mx-0.5 font-sans">
                <a
                  href={`#source-${sourceIndex}`}
                  title={sources[sourceIndex].title}
                  className="inline-flex items-center justify-center w-5 h-5 text-xs font-bold no-underline rounded-full bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  {sourceIndex + 1}
                </a>
              </sup>
            );
          }
        }
        return <span key={index}>{part}</span>;
      })}
    </p>
  );
}
