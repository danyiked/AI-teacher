import Link from "next/link";
import { cn } from "@/lib/utils";

interface Companion {
  id: string;
  name: string;
  subject: string;
  topic: string;
  duration: number;
  icon?: string;
}

interface CompanionsListProps {
  title: string;
  companions?: Companion[];
  className?: string;
}

const getSubjectIcon = (subject: string) => {
  const icons: Record<string, string> = {
    Science: "🧪",
    Maths: "🔢",
    Language: "💬",
    Coding: "💻",
    History: "📜",
  };
  return icons[subject] || "📚";
};

const getSubjectColor = (subject: string) => {
  const colors: Record<string, string> = {
    Science: "#E5D4FF",
    Maths: "#FFE5B4",
    Language: "#D4E5FF",
    Coding: "#FFD4E5",
    History: "#FFE5D4",
  };
  return colors[subject] || "#E5E5E5";
};

export const CompanionsList = ({
  title,
  companions = [],
  className,
}: CompanionsListProps) => {
  return (
    <article className={cn("bg-background rounded-2xl border-2 border-secondary p-4 md:p-8", className)}>
      <h2 className="text-2xl font-bold mb-6 text-foreground">{title}</h2>

      {/* Table Header */}
      <div className="grid grid-cols-[2fr_1fr_1fr] md:grid-cols-[2fr_1fr_1fr] gap-4 pb-4 border-b border-secondary mb-4">
        <div className="font-semibold text-muted-foreground text-sm md:text-base">Lessons</div>
        <div className="font-semibold text-muted-foreground text-sm md:text-base">Subject</div>
        <div className="font-semibold text-muted-foreground text-sm md:text-base text-right">Duration</div>
      </div>

      {/* Table Body */}
      <div className="space-y-4">
        {companions.map((companion) => (
          <Link
            key={companion.id}
            href={`/companions/${companion.id}`}
            className="grid grid-cols-[2fr_1fr_1fr] gap-4 items-center py-4 hover:bg-secondary/50 rounded-lg transition-colors group px-2 md:px-4"
          >
            {/* Lesson Info */}
            <div className="flex items-center gap-4">
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl shrink-0"
                style={{ backgroundColor: getSubjectColor(companion.subject) }}
              >
                {getSubjectIcon(companion.subject)}
              </div>
              <div>
                <h3 className="font-bold text-sm md:text-lg group-hover:text-primary transition-colors text-foreground">
                  {companion.name}
                </h3>
                <p className="text-[10px] md:text-sm text-muted-foreground">Topic: {companion.topic}</p>
              </div>
            </div>

            {/* Subject Badge */}
            <div className="flex justify-start">
              <span className="inline-block px-2 md:px-4 py-1 rounded-full text-[10px] md:text-sm font-semibold bg-gray-900 text-white">
                {companion.subject}
              </span>
            </div>

            {/* Duration */}
            <div className="text-right">
              <span className="text-sm md:text-lg font-semibold text-foreground">{companion.duration} mins</span>
            </div>
          </Link>
        ))}
      </div>

      {companions.length === 0 && (
        <p className="text-center text-gray-500 py-8">
          No sessions yet. Start learning by creating your first AI companion!
        </p>
      )}
    </article>
  );
};
