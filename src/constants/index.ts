// Subject configuration
export const SUBJECTS = [
  "Science",
  "Maths",
  "Language",
  "Coding",
  "History",
] as const;

export type Subject = (typeof SUBJECTS)[number];

// Voice configuration
export const VOICES = {
  male_casual: "billy",
  male_formal: "george",
  female_casual: "sarah",
  female_formal: "jessica",
} as const;

// Subject colors
const SUBJECT_COLORS: Record<string, string> = {
  Science: "#E5D4FF",
  Maths: "#FFE5B4",
  Language: "#D4E5FF",
  Coding: "#FFD4E5",
  History: "#FFE5D4",
};

export function getSubjectColor(subject: string): string {
  return SUBJECT_COLORS[subject] || "#E5E5E5";
}

// Dummy data for recent sessions
export const RECENT_SESSIONS = [
  {
    id: "1",
    name: "Neura the Brainy Explorer",
    subject: "Science",
    topic: "Neural Networks of the Brain",
    duration: 45,
    icon: "🧪",
  },
  {
    id: "2",
    name: "Algebrina, the Eq Queen",
    subject: "Maths",
    topic: "Solving Linear Equations",
    duration: 20,
    icon: "🔢",
  },
  {
    id: "3",
    name: "Verb the Vocabulary Builder",
    subject: "English Literature",
    topic: "Language Learning",
    duration: 30,
    bookmarked: true,
  },
];
