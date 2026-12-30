export type ExamId = 'neet' | 'jee';
export type SubjectId = 'physics' | 'chemistry' | 'biology' | 'maths';
export type PackKind = 'full' | 'subject';

export const SUPPORT_WHATSAPP_NUMBER = '8797903378';
export const SUPPORT_WHATSAPP_DISPLAY = '+91 87979 03378';
export const SUPPORT_EMAIL = 'support@questionwalabanks.in';
export const SUPPORT_HOURS = '9 AM – 9 PM IST (Mon–Sun)';

export function buildSupportWhatsAppUrl(message: string) {
  return `https://wa.me/${SUPPORT_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface ChapterItem {
  name: string;
  unit: string;
  frequency: string;
  questions: number;
}

export interface SubjectDetail {
  id: SubjectId;
  label: string;
  questions: number;
  chapters: ChapterItem[];
}

export interface Pack {
  slug: string;
  exam: ExamId;
  examLabel: 'NEET UG' | 'JEE Main';
  kind: PackKind;
  subject?: SubjectId;
  title: string;
  subtitle: string;
  questionsCount: number;
  language: 'English';
  format: 'PDF';
  price: number;
  tintBg: string;
  accentText: string;
  coverType: 'image' | 'book3d';
  coverImage?: string;
  libraryImage?: string;
  heroShowcase?: string;
  bullets: string[];
  subjects: SubjectDetail[];
  featuredOrder: number;
}

const NEET_PHYSICS_CHAPTERS: ChapterItem[] = [
  { name: 'Current Electricity & Semiconductors', unit: 'Class 12', frequency: '10/10 yrs', questions: 44 },
  { name: 'Modern Physics (Atoms, Nuclei & Dual Nature)', unit: 'Class 12', frequency: '10/10 yrs', questions: 42 },
  { name: 'Ray & Wave Optics', unit: 'Class 12', frequency: '10/10 yrs', questions: 38 },
  { name: 'Electrostatics & Capacitance', unit: 'Class 12', frequency: '10/10 yrs', questions: 38 },
  { name: 'Laws of Motion, WPE & Rotational Basics', unit: 'Class 11', frequency: '9/10 yrs', questions: 38 },
];

const NEET_CHEMISTRY_CHAPTERS: ChapterItem[] = [
  { name: 'Chemical Bonding & Coordination Compounds', unit: 'Inorganic', frequency: '10/10 yrs', questions: 46 },
  { name: 'General Organic Chemistry (GOC)', unit: 'Organic', frequency: '10/10 yrs', questions: 42 },
  { name: 'Electrochemistry & Chemical Kinetics', unit: 'Physical', frequency: '10/10 yrs', questions: 38 },
  { name: 'Aldehydes, Ketones, Acids & Amines', unit: 'Organic', frequency: '10/10 yrs', questions: 38 },
  { name: 'Thermodynamics & Equilibrium', unit: 'Physical', frequency: '9/10 yrs', questions: 36 },
];

const NEET_BIOLOGY_CHAPTERS: ChapterItem[] = [
  { name: 'Genetics & Molecular Basis of Inheritance', unit: 'Class 12', frequency: '10/10 yrs', questions: 50 },
  { name: 'Human Physiology (Neural, Cardiac & Renal)', unit: 'Class 11', frequency: '10/10 yrs', questions: 44 },
  { name: 'Biotechnology: Principles & Applications', unit: 'Class 12', frequency: '10/10 yrs', questions: 38 },
  { name: 'Cell Cycle, Division & Biomolecules', unit: 'Class 11', frequency: '10/10 yrs', questions: 36 },
  { name: 'Plant Physiology & Photosynthesis', unit: 'Class 11', frequency: '9/10 yrs', questions: 32 },
];

const JEE_PHYSICS_CHAPTERS: ChapterItem[] = [
  { name: 'Modern Physics & Semiconductors', unit: 'Class 12', frequency: '10/10 yrs', questions: 44 },
  { name: 'Current Electricity & Electrostatics', unit: 'Class 12', frequency: '10/10 yrs', questions: 44 },
  { name: 'Magnetism, EMI & Alternating Current', unit: 'Class 12', frequency: '10/10 yrs', questions: 40 },
  { name: 'Thermodynamics & Kinetic Theory', unit: 'Class 11', frequency: '10/10 yrs', questions: 36 },
  { name: 'Rotational Motion & Gravitation', unit: 'Class 11', frequency: '10/10 yrs', questions: 36 },
];

const JEE_CHEMISTRY_CHAPTERS: ChapterItem[] = [
  { name: 'Coordination Compounds & Bonding', unit: 'Inorganic', frequency: '10/10 yrs', questions: 44 },
  { name: 'GOC, Isomerism & Named Reactions', unit: 'Organic', frequency: '10/10 yrs', questions: 46 },
  { name: 'Solutions, Electrochemistry & Kinetics', unit: 'Physical', frequency: '10/10 yrs', questions: 38 },
  { name: 'd & f-Block + Periodic Trends', unit: 'Inorganic', frequency: '10/10 yrs', questions: 36 },
  { name: 'Thermodynamics & Ionic Equilibrium', unit: 'Physical', frequency: '9/10 yrs', questions: 36 },
];

const JEE_MATHS_CHAPTERS: ChapterItem[] = [
  { name: 'Matrices, Determinants & Equations', unit: 'Algebra', frequency: '10/10 yrs', questions: 42 },
  { name: 'Vectors & 3D Geometry', unit: 'Geometry', frequency: '10/10 yrs', questions: 42 },
  { name: 'Definite Integration & Differential Eqns', unit: 'Calculus', frequency: '10/10 yrs', questions: 46 },
  { name: 'Sequence, Series & Binomial Theorem', unit: 'Algebra', frequency: '10/10 yrs', questions: 36 },
  { name: 'Coordinate Geometry (Line, Circle, Conics)', unit: 'Geometry', frequency: '10/10 yrs', questions: 34 },
];

export const PACKS: Pack[] = [
  {
    slug: 'neet-ug-complete',
    exam: 'neet',
    examLabel: 'NEET UG',
    kind: 'full',
    title: 'NEET UG Complete',
    subtitle: 'Physics, Chemistry & Biology',
    questionsCount: 600,
    language: 'English',
    format: 'PDF',
    price: 499,
    tintBg: '#DDF6F3',
    accentText: '#007665',
    coverType: 'image',
    coverImage: '/images/book-neet-ug.png',
    libraryImage: '/images/book-neet-ug-grid.png',
    heroShowcase: '/images/neet-pack-hero.png',
    bullets: [
      '200 questions per subject',
      'Step-by-step solutions',
      'Download and print anytime',
    ],
    subjects: [
      { id: 'physics', label: 'Physics', questions: 200, chapters: NEET_PHYSICS_CHAPTERS },
      { id: 'chemistry', label: 'Chemistry', questions: 200, chapters: NEET_CHEMISTRY_CHAPTERS },
      { id: 'biology', label: 'Biology', questions: 200, chapters: NEET_BIOLOGY_CHAPTERS },
    ],
    featuredOrder: 1,
  },
  {
    slug: 'jee-main-complete',
    exam: 'jee',
    examLabel: 'JEE Main',
    kind: 'full',
    title: 'JEE Main Complete',
    subtitle: 'Physics, Chemistry & Maths',
    questionsCount: 600,
    language: 'English',
    format: 'PDF',
    price: 499,
    tintBg: '#D9E7FD',
    accentText: '#0B40F1',
    coverType: 'image',
    coverImage: '/images/book-jee-main.png',
    libraryImage: '/images/book-jee-main-clean.png',
    heroShowcase: '/images/jee-pack-hero.png',
    bullets: [
      '200 questions per subject',
      'Step-by-step solutions',
      'Download and print anytime',
    ],
    subjects: [
      { id: 'physics', label: 'Physics', questions: 200, chapters: JEE_PHYSICS_CHAPTERS },
      { id: 'chemistry', label: 'Chemistry', questions: 200, chapters: JEE_CHEMISTRY_CHAPTERS },
      { id: 'maths', label: 'Maths', questions: 200, chapters: JEE_MATHS_CHAPTERS },
    ],
    featuredOrder: 2,
  },
  {
    slug: 'neet-ug-biology',
    exam: 'neet',
    examLabel: 'NEET UG',
    kind: 'subject',
    subject: 'biology',
    title: 'NEET UG Biology',
    subtitle: 'Biology',
    questionsCount: 200,
    language: 'English',
    format: 'PDF',
    price: 199,
    tintBg: '#EBE4FD',
    accentText: '#4B2896',
    coverType: 'image',
    coverImage: '/images/book-biology.png',
    libraryImage: '/images/book-biology.png',
    bullets: [
      '200 recurring Biology questions',
      'NCERT-referenced step-by-step solutions',
      'Download and print anytime',
    ],
    subjects: [
      { id: 'biology', label: 'Biology', questions: 200, chapters: NEET_BIOLOGY_CHAPTERS },
    ],
    featuredOrder: 3,
  },
  {
    slug: 'neet-ug-physics',
    exam: 'neet',
    examLabel: 'NEET UG',
    kind: 'subject',
    subject: 'physics',
    title: 'NEET UG Physics',
    subtitle: 'Physics',
    questionsCount: 200,
    language: 'English',
    format: 'PDF',
    price: 199,
    tintBg: '#E8F0FF',
    accentText: '#0B40F1',
    coverType: 'book3d',
    bullets: [
      '200 recurring Physics numericals & concepts',
      'Formula breakdown & worked steps',
      'Download and print anytime',
    ],
    subjects: [
      { id: 'physics', label: 'Physics', questions: 200, chapters: NEET_PHYSICS_CHAPTERS },
    ],
    featuredOrder: 4,
  },
  {
    slug: 'neet-ug-chemistry',
    exam: 'neet',
    examLabel: 'NEET UG',
    kind: 'subject',
    subject: 'chemistry',
    title: 'NEET UG Chemistry',
    subtitle: 'Chemistry',
    questionsCount: 200,
    language: 'English',
    format: 'PDF',
    price: 199,
    tintBg: '#FFF5D6',
    accentText: '#9C5200',
    coverType: 'book3d',
    bullets: [
      '200 Physical, Organic & Inorganic questions',
      'Reaction pathways & NCERT notes',
      'Download and print anytime',
    ],
    subjects: [
      { id: 'chemistry', label: 'Chemistry', questions: 200, chapters: NEET_CHEMISTRY_CHAPTERS },
    ],
    featuredOrder: 5,
  },
  {
    slug: 'jee-main-maths',
    exam: 'jee',
    examLabel: 'JEE Main',
    kind: 'subject',
    subject: 'maths',
    title: 'JEE Main Maths',
    subtitle: 'Maths',
    questionsCount: 200,
    language: 'English',
    format: 'PDF',
    price: 199,
    tintBg: '#ECE9FE',
    accentText: '#4338CA',
    coverType: 'book3d',
    bullets: [
      '200 high-frequency JEE Main Maths questions',
      'Full algebraic & calculus derivations',
      'Download and print anytime',
    ],
    subjects: [
      { id: 'maths', label: 'Maths', questions: 200, chapters: JEE_MATHS_CHAPTERS },
    ],
    featuredOrder: 6,
  },
  {
    slug: 'jee-main-physics',
    exam: 'jee',
    examLabel: 'JEE Main',
    kind: 'subject',
    subject: 'physics',
    title: 'JEE Main Physics',
    subtitle: 'Physics',
    questionsCount: 200,
    language: 'English',
    format: 'PDF',
    price: 199,
    tintBg: '#E8F0FF',
    accentText: '#0B40F1',
    coverType: 'book3d',
    bullets: [
      '200 recurring Physics shift problems',
      'Clear vector & circuit diagrams',
      'Download and print anytime',
    ],
    subjects: [
      { id: 'physics', label: 'Physics', questions: 200, chapters: JEE_PHYSICS_CHAPTERS },
    ],
    featuredOrder: 7,
  },
  {
    slug: 'jee-main-chemistry',
    exam: 'jee',
    examLabel: 'JEE Main',
    kind: 'subject',
    subject: 'chemistry',
    title: 'JEE Main Chemistry',
    subtitle: 'Chemistry',
    questionsCount: 200,
    language: 'English',
    format: 'PDF',
    price: 199,
    tintBg: '#FFF5D6',
    accentText: '#9C5200',
    coverType: 'book3d',
    bullets: [
      '200 shift-tagged Chemistry problems',
      'Exceptions, trends & worked calculations',
      'Download and print anytime',
    ],
    subjects: [
      { id: 'chemistry', label: 'Chemistry', questions: 200, chapters: JEE_CHEMISTRY_CHAPTERS },
    ],
    featuredOrder: 8,
  },
];

export function getPackBySlug(slug: string): Pack | undefined {
  return PACKS.find((p) => p.slug === slug);
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
