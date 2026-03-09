
export interface Question {
  id: number;
  text: string;
  options: {
    value: number;
    label: string;
  }[];
}

export interface PrimaryType {
  min: number;
  max: number;
  title: string;
  description: string;
  bgImage: string;
}

export interface Subtype {
  id: number;
  title: string;
  description: string;
  artToTry: string[];
  archetype: string;
  archetypeBio: string;
  prompt: string;
}

export type QuizState = 'intro' | 'quiz' | 'result';
