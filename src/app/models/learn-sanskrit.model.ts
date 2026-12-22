export interface SanskritQuestion {
  id: string;
  kind: 'choice' | 'input';
  prompt: string;
  cue?: string;
  options?: string[];
  answer?: number;
  accepted?: string[];
  explanation: string;
}

export interface SanskritPractice {
  recall: { front: string; back: string; note: string };
  questions: SanskritQuestion[];
}

export interface SanskritLesson {
  id: string;
  number: number;
  title: string;
  excerpt?: string;
  sourceHash?: string;
  pending?: boolean;
  html?: string;
  answersHtml?: string;
  afterHtml?: string;
  bookInsertionOffsets?: number[];
  exploreHtml?: string;
  exploreBookInsertionOffsets?: number[];
  practiceHtml?: string;
  masteryHtml?: string;
  sourcesHtml?: string;
  readingMinutes?: number;
  practice?: SanskritPractice;
  practiceHash?: string;
}

export interface SanskritCourse {
  version: number;
  title: string;
  description: string;
  draft: boolean;
  ui?: Record<string, string>;
  modules: { id: string; title: string; outcome: string; lessons: SanskritLesson[] }[];
}
