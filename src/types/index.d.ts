export type Subject = 
  | "Science"
  | "Math"
  | "English Literature"
  | "Coding"
  | "Philosophy"
  | "History";

export type VoiceType = "male" | "female";
export type VoiceStyle = "casual" | "formal";

export interface Companion {
  id: string;
  name: string;
  subject: Subject;
  topic: string;
  duration: number;
  bookmarked?: boolean;
}

export interface CompanionFormData {
  name: string;
  subject: Subject;
  topic: string;
  voice: VoiceType;
  style: VoiceStyle;
  duration: number;
}

export interface CreateCompanionParams extends CompanionFormData {
  author: string;
}
