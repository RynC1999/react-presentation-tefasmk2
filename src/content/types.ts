export type Section = 'opening' | 'part1' | 'part2' | 'part3' | 'part4' | 'closing';
export type SlideType =
  | 'cover' | 'speaker' | 'timeline' | 'questions' | 'split' | 'cards'
  | 'comparison' | 'flow' | 'stack' | 'demo' | 'quote' | 'closing' | 'flowlist';

export type Card = { title: string; desc?: string; tag?: string; logo?: string };
export type TimelineItem = { label: string; desc?: string; sub?: string; img?: string; imgPos?: string; imgFit?: 'cover' | 'contain' };
export type Comparison = { left: { title: string; items: string[] }; right: { title: string; items: string[] } };
export type StackRow = { category: string; examples: string; fn: string; icons?: string[] };

export type Slide = {
  id: string;
  section: Section;
  type: SlideType;
  title: string;
  subtitle?: string;
  points?: string[];
  message?: string;
  notes?: string;
  flags?: ('demo' | 'interactive')[];
  info?: string;
  ask?: string;
  questions?: string[];
  cards?: Card[];
  cols?: 2 | 3 | 4;
  timeline?: TimelineItem[];
  flow?: { label: string; sub?: string }[];
  comparison?: Comparison;
  stack?: StackRow[];
  promptKey?: 'teaching' | 'dashboard';
  steps?: string[];
  resultHint?: string;
  resultImg?: string;
  headline?: string;
  statement?: string;
  closingLine?: string;
};

export const sectionLabels: Record<Section, string> = {
  opening: 'Opening',
  part1: 'Part 1 · The AI Revolution',
  part2: 'Part 2 · AI in Everyday Work',
  part3: 'Part 3 · The Modern Tech Stack',
  part4: "Part 4 · What's Next?",
  closing: 'Closing',
};
