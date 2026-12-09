export type Section = 'opening' | 'part1' | 'part2' | 'part3' | 'part4' | 'closing';
export type SlideType =
  | 'cover' | 'speaker' | 'timeline' | 'questions' | 'split' | 'cards'
  | 'comparison' | 'flow' | 'stack' | 'demo' | 'quote' | 'closing' | 'flowlist' | 'divider';

export type Card = { title: string; desc?: string; tag?: string; logo?: string; items?: string[] };
export type TimelineItem = { label: string; desc?: string; sub?: string; img?: string; imgPos?: string; imgFit?: 'cover' | 'contain'; code?: string };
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
  cols?: 2 | 3 | 4 | 5;
  logoBox?: boolean;
  still?: boolean;
  flowGroup?: boolean;
  cardGroup?: boolean;
  boxGroup?: boolean;
  label?: string;
  compact?: boolean;
  concept?: string;
  example?: string;
  exampleLabel?: string;
  boxes?: { label: string; text: string }[];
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
  finale?: string;
};

export const sectionLabels: Record<Section, string> = {
  opening: 'Opening',
  part1: 'Part 1 · The Technology & AI Revolution',
  part2: 'Part 2 · AI & Industry Transformation',
  part3: 'Part 3 · The Modern Tech Stack',
  part4: "Part 4 · What's Next?",
  closing: 'Closing',
};
