export type CurriculumStatus = 'live' | 'coming-soon';

export interface CurriculumItem {
  id: 'igcse' | 'alevel' | 'ib';
  shortTitle: string;
  title: string;
  codes: string[];
  description: string;
  url: string;
  domainLabel: string;
  actionLabel: string;
  status: CurriculumStatus;
  plannedTopics: string[];
}

export const CURRICULA: CurriculumItem[] = [
  {
    id: 'igcse',
    shortTitle: 'IGCSE',
    title: 'Cambridge IGCSE',
    codes: ['0580', '0606'],
    description:
      'Core & Extended Mathematics (0580) and Additional Mathematics (0606) — 2025–2027 syllabus notes, past papers, topical practice, and interactive tools.',
    url: 'https://igcse.rifkisnote.my.id',
    domainLabel: 'igcse.rifkisnote.my.id',
    actionLabel: 'Open IGCSE Portal',
    status: 'live',
    plannedTopics: [
      'Number, Algebra & Graphs',
      'Coordinate Geometry & Trigonometry',
      'Vectors, Matrices & Transformations',
      'Calculus & Kinematics (0606)',
    ],
  },
  {
    id: 'alevel',
    shortTitle: 'AS & A Level',
    title: 'Cambridge AS & A Level',
    codes: ['9709', '9231'],
    description:
      'Pure Mathematics, Mechanics, Probability & Statistics, and Further Mathematics study notes & past paper archive.',
    url: 'https://alevel.rifkisnote.my.id',
    domainLabel: 'alevel.rifkisnote.my.id',
    actionLabel: 'Open AS & A Level Portal',
    status: 'coming-soon',
    plannedTopics: [
      'Pure Mathematics 1, 2 & 3',
      'Mechanics (Kinematics & Dynamics)',
      'Probability & Statistics 1 & 2',
      'Further Pure, Mechanics & Stats (9231)',
    ],
  },
  {
    id: 'ib',
    shortTitle: 'IB Diploma',
    title: 'IB Diploma Programme',
    codes: ['Math AA', 'Math AI'],
    description:
      'Analysis & Approaches and Applications & Interpretation (SL & HL) revision notes, formula guides, and topical practice.',
    url: 'https://ib.rifkisnote.my.id',
    domainLabel: 'ib.rifkisnote.my.id',
    actionLabel: 'Open IB Diploma Portal',
    status: 'coming-soon',
    plannedTopics: [
      'Number, Algebra & Functions (SL & HL)',
      'Geometry, Trigonometry & Vectors',
      'Statistics, Probability & Modelling',
      'Differential & Integral Calculus',
    ],
  },
];

export function isCurriculumLive(item: Pick<CurriculumItem, 'status'>): boolean {
  return item.status === 'live';
}

export function getLiveCurricula(items: CurriculumItem[] = CURRICULA): CurriculumItem[] {
  return items.filter(isCurriculumLive);
}

export function getPrimaryCurriculum(items: CurriculumItem[] = CURRICULA): CurriculumItem {
  return getLiveCurricula(items)[0] ?? items[0];
}

export function getCurriculumHref(item: CurriculumItem): string {
  return isCurriculumLive(item) ? item.url : `#curriculum-${item.id}`;
}

export function formatCurriculumCodes(codes: string[]): string {
  return codes.join(' · ');
}
