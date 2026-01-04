import Link from "next/link";
import Image from "next/image";
import { Clock } from "lucide-react";

interface CompanionCardProps {
  id: string;
  name: string;
  topic: string;
  subject: string;
  duration: number;
  color: string;
}

export const CompanionCard = ({
  id,
  name,
  topic,
  subject,
  duration,
  color,
}: CompanionCardProps) => {
  return (
    <article
      className="relative p-6 rounded-2xl border-2 border-gray-900 flex flex-col gap-4 hover:shadow-lg transition-shadow"
      style={{ backgroundColor: color }}
    >
      {/* Header with Subject Badge and Bookmark */}
      <div className="flex justify-between items-start">
        <div className="px-3 py-1 rounded-full text-xs font-bold bg-gray-900 text-white w-fit">
          {subject}
        </div>
        <button className="p-2 hover:bg-black/10 rounded-full transition-colors">
          <Image
            src="/icons/bookmark.svg"
            alt="Bookmark"
            width={16}
            height={16}
          />
        </button>
      </div>

      {/* Title and Topic */}
      <div className="flex-1">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{name}</h3>
        <p className="text-sm text-gray-800 font-medium">Topic: {topic}</p>
      </div>

      {/* Duration */}
      <div className="flex items-center gap-2 text-gray-900">
        <Clock className="w-4 h-4" />
        <span className="text-sm font-bold">{duration} mins duration</span>
      </div>

      {/* Launch Button */}
      <Link href={`/companions/${id}`} className="w-full">
        <button className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-3 px-4 rounded-lg transition-colors">
          Launch Lesson
        </button>
      </Link>
    </article>
  );
};
