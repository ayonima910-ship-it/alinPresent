export type ChapterId = 'bab5' | 'bab6';

export type FilterScope = 'all' | 'bab5' | 'bab6';

export type ThemeMode = 'light' | 'dark';

export interface DerivationStep {
  stepNumber: number;
  title: string;
  description: string;
  mathBlocks?: string[];
  span?: 'half' | 'full';
  isConclusion?: boolean;
}

export interface ProblemPart {
  label: string;
  content: string;
}

export interface ProblemSlideData {
  id: string;
  folio: string;
  chapter: ChapterId;
  chapterLabel: string;
  subchapterTitle: string;
  tabShortTitle: string;
  sourceRef: string;
  problemStatement: string;
  problemParts?: ProblemPart[];
  materialBasis: string;
  steps: DerivationStep[];
  correctionNote?: string;
  finalSummary: string;
  statusTag: 'Turunan ALIN-5' | 'Solusi Valid' | 'Solusi + Catatan Koreksi';
}

export interface TeamMemberSlot {
  slot: 1 | 2 | 3 | 4;
  nama: string;
  nim: string;
}

export type SlideEntry =
  | { kind: 'cover'; id: 'cover'; label: string }
  | { kind: 'problem'; id: string; label: string; data: ProblemSlideData }
  | { kind: 'summary'; id: 'summary'; label: string };
