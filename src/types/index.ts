export interface Option {
  id: string;
  text: string;
}

export interface CodingSpecItem {
  label: string;
  description: string;
}

export interface CodingExample {
  inputs: { label: string; value: string }[];
  outputs: { label: string; value: string }[];
}

export interface Question {
  id: number;
  type: 'single' | 'multi' | 'coding';
  prompt: string;
  title?: string;
  text: string;
  rules?: string[];
  postRulesText?: string;
  notes?: string[];
  options?: Option[];
  // Coding question specific fields
  inputSpec?: string;
  inputSpecItems?: CodingSpecItem[];
  outputSpec?: string;
  outputSpecItems?: CodingSpecItem[];
  examples?: { input: string; output: string }[];
  structuredExamples?: CodingExample[];
  explanation?: string;
  explanationBullets?: string[];
  explanationFooter?: string;
  starterCode?: string;
  starterCodes?: Record<string, string>;
  language?: string;
}

export interface Section {
  id: string;
  name: string;
  questions: Question[];
}

export type AnswersMap = Record<number, string[]>;
export type RevisitFlags = Set<number>;
