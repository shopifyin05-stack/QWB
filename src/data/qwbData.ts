export type Language = 'hinglish' | 'en';
export type ExamType = 'neet' | 'jee';
export type SubjectId = 'physics' | 'chemistry' | 'biology' | 'maths';
export type PolicyType = 'refund' | 'privacy' | 'terms';

export const WHATSAPP_NUMBER = '8797903378';
export const WHATSAPP_DISPLAY = '+91 87979 03378';

/**
 * Editable owner & verification details.
 * Replace the bracketed placeholders with your real details before running ads.
 */
export const BUSINESS_INFO = {
  brandName: 'QWB — Question Wala Bank',
  founderName: '[Your Full Name]',
  founderInitials: 'QW',
  founderPhotoUrl: '', // Optional: place founder.jpg in /public and set to '/founder.jpg'
  role: {
    hinglish: 'Founder & Content Lead',
    en: 'Founder & Content Lead',
  },
  city: '[Your City, State]',
  email: '[support@yourdomain.com]',
  supportHours: '9 AM – 9 PM IST (Mon–Sun)',
  languages: 'English & Hindi / Hinglish',
  paymentGateway: 'ZapUPI Merchant Checkout (UPI, Net Banking, Cards)',
  jurisdiction: '[Your City, India]',
  lastPolicyUpdate: 'December 2026',
  verificationBio: {
    hinglish:
      'Solutions ko official NTA answer keys aur NCERT textbooks se cross-check kiya jata hai. [Yahan apna / reviewer ka real background add karein — jaise B.Sc/B.Tech/MBBS ya teaching experience.]',
    en:
      'Solutions are cross-checked against official NTA answer keys and NCERT textbooks. [Add your or your academic reviewer’s real background here — e.g., degree, subject specialization, or teaching experience.]',
  },
};

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface TopicRow {
  chapter: string;
  unit: string;
  repeatCount: string;
  avgQuestions: string;
  weightPct: number;
  pdfQuestions: number;
  patternNote: Record<Language, string>;
}

export interface SampleQuestion {
  id: string;
  exam: ExamType;
  subject: SubjectId;
  subjectLabel: string;
  chapter: string;
  yearTags: string[];
  difficulty: 'Easy–Mod' | 'Moderate';
  repeatRate: string;
  question: string;
  options: { key: 'A' | 'B' | 'C' | 'D'; text: string }[];
  correctKey: 'A' | 'B' | 'C' | 'D';
  ncertRef: string;
  steps: Record<Language, string[]>;
  trapWarning: Record<Language, string>;
}

export interface BankPackage {
  id: 'single' | 'complete' | 'combo';
  exam: ExamType;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  price: number;
  tag?: Record<Language, string>;
  highlight?: boolean;
  pagesCount: number;
  questionsCount: number;
  features: Record<Language, string[]>;
}

export interface FaqItem {
  id: string;
  audience: 'students' | 'parents';
  q: Record<Language, string>;
  a: Record<Language, string>;
}

export const SUBJECT_META: Record<
  SubjectId,
  { label: string; short: string; pdfPages: number }
> = {
  physics: { label: 'Physics', short: 'PHY', pdfPages: 156 },
  chemistry: { label: 'Chemistry', short: 'CHEM', pdfPages: 168 },
  biology: { label: 'Biology', short: 'BIO', pdfPages: 182 },
  maths: { label: 'Mathematics', short: 'MATH', pdfPages: 196 },
};

export const EXAM_SUBJECT_PAGES: Record<ExamType, Record<SubjectId, number>> = {
  neet: { biology: 182, physics: 156, chemistry: 168, maths: 0 },
  jee: { maths: 196, physics: 168, chemistry: 172, biology: 0 },
};

export const EXAM_SUBJECTS: Record<ExamType, SubjectId[]> = {
  neet: ['biology', 'physics', 'chemistry'],
  jee: ['maths', 'physics', 'chemistry'],
};

export const HIGH_YIELD_TOPICS: Record<ExamType, Record<SubjectId, TopicRow[]>> = {
  neet: {
    biology: [
      {
        chapter: 'Genetics & Molecular Basis of Inheritance',
        unit: 'Class 12 · Unit VII',
        repeatCount: '10/10 yrs',
        avgQuestions: '8–11 Qs/yr',
        weightPct: 95,
        pdfQuestions: 240,
        patternNote: {
          hinglish: 'Pedigree charts, Lac operon aur DNA replication enzymes baar-baar pooche jaate hain.',
          en: 'Pedigree analysis, Lac operon, and DNA replication enzymes recur almost every year.',
        },
      },
      {
        chapter: 'Human Physiology (Neural, Cardiac & Renal)',
        unit: 'Class 11 · Unit V',
        repeatCount: '10/10 yrs',
        avgQuestions: '7–10 Qs/yr',
        weightPct: 88,
        pdfQuestions: 215,
        patternNote: {
          hinglish: 'ECG waves, counter-current mechanism aur hormone feedback loops NCERT se direct.',
          en: 'ECG waves, counter-current mechanism, and hormone feedback loops from NCERT.',
        },
      },
      {
        chapter: 'Biotechnology: Principles & Applications',
        unit: 'Class 12 · Unit IX',
        repeatCount: '10/10 yrs',
        avgQuestions: '6–8 Qs/yr',
        weightPct: 82,
        pdfQuestions: 165,
        patternNote: {
          hinglish: 'Restriction enzymes, pBR322 vector sites aur PCR steps pe statement-based traps.',
          en: 'Statement-based traps around restriction enzymes, pBR322 sites, and PCR steps.',
        },
      },
      {
        chapter: 'Cell Cycle, Division & Biomolecules',
        unit: 'Class 11 · Unit III',
        repeatCount: '10/10 yrs',
        avgQuestions: '6–7 Qs/yr',
        weightPct: 76,
        pdfQuestions: 150,
        patternNote: {
          hinglish: 'Meiosis I prophase stages aur enzyme inhibition match-the-following questions.',
          en: 'Meiosis I prophase substages and enzyme inhibition match-the-following items.',
        },
      },
      {
        chapter: 'Plant Physiology & Photosynthesis',
        unit: 'Class 11 · Unit IV',
        repeatCount: '9/10 yrs',
        avgQuestions: '4–6 Qs/yr',
        weightPct: 68,
        pdfQuestions: 135,
        patternNote: {
          hinglish: 'C3 vs C4 pathway ATP count, Krebs cycle intermediates aur phytohormones.',
          en: 'C3 vs C4 ATP stoichiometry, Krebs cycle intermediates, and phytohormone roles.',
        },
      },
    ],
    physics: [
      {
        chapter: 'Modern Physics (Atoms, Nuclei & Dual Nature)',
        unit: 'Class 12 · Unit VIII',
        repeatCount: '10/10 yrs',
        avgQuestions: '5–6 Qs/yr',
        weightPct: 92,
        pdfQuestions: 160,
        patternNote: {
          hinglish: 'De Broglie wavelength, photoelectric graphs aur binding energy numericals.',
          en: 'De Broglie wavelength, photoelectric graphs, and binding energy numericals.',
        },
      },
      {
        chapter: 'Current Electricity & Semiconductors',
        unit: 'Class 12 · Unit II & IX',
        repeatCount: '10/10 yrs',
        avgQuestions: '5–6 Qs/yr',
        weightPct: 87,
        pdfQuestions: 175,
        patternNote: {
          hinglish: 'Logic gates truth table, diode circuit aur Wheatstone/meter bridge balance.',
          en: 'Logic gate truth tables, diode bias circuits, and Wheatstone/meter bridge balance.',
        },
      },
      {
        chapter: 'Ray & Wave Optics',
        unit: 'Class 12 · Unit VI',
        repeatCount: '10/10 yrs',
        avgQuestions: '3–5 Qs/yr',
        weightPct: 79,
        pdfQuestions: 145,
        patternNote: {
          hinglish: 'YDSE fringe width, prism minimum deviation aur lens maker formula combinations.',
          en: 'YDSE fringe width, prism minimum deviation, and lens maker formula combinations.',
        },
      },
      {
        chapter: 'Electrostatics & Capacitance',
        unit: 'Class 12 · Unit I',
        repeatCount: '10/10 yrs',
        avgQuestions: '3–4 Qs/yr',
        weightPct: 74,
        pdfQuestions: 140,
        patternNote: {
          hinglish: 'Dielectric insertion (battery connected vs disconnected) aur equipotential surfaces.',
          en: 'Dielectric insertion cases (battery on/off) and equipotential surface questions.',
        },
      },
      {
        chapter: 'Laws of Motion, WPE & Rotational Basics',
        unit: 'Class 11 · Unit III–V',
        repeatCount: '10/10 yrs',
        avgQuestions: '4–5 Qs/yr',
        weightPct: 72,
        pdfQuestions: 155,
        patternNote: {
          hinglish: 'Moment of inertia theorems, rolling acceleration ratio aur variable force work.',
          en: 'Moment of inertia theorems, rolling acceleration ratios, and variable-force work.',
        },
      },
    ],
    chemistry: [
      {
        chapter: 'Chemical Bonding & Coordination Compounds',
        unit: 'Inorganic · Class 11–12',
        repeatCount: '10/10 yrs',
        avgQuestions: '5–6 Qs/yr',
        weightPct: 93,
        pdfQuestions: 185,
        patternNote: {
          hinglish: 'VSEPR geometry, hybridisation, CFT splitting aur magnetic moment questions.',
          en: 'VSEPR shapes, hybridization, CFT splitting energy, and spin-only magnetic moment.',
        },
      },
      {
        chapter: 'General Organic Chemistry (GOC) & Mechanisms',
        unit: 'Organic · Class 11',
        repeatCount: '10/10 yrs',
        avgQuestions: '4–6 Qs/yr',
        weightPct: 88,
        pdfQuestions: 195,
        patternNote: {
          hinglish: 'Carbocation stability, acidic/basic strength order aur SN1/SN2 rate comparison.',
          en: 'Carbocation stability, acidity/basicity ranking, and SN1/SN2 reactivity orders.',
        },
      },
      {
        chapter: 'Electrochemistry & Chemical Kinetics',
        unit: 'Physical · Class 12',
        repeatCount: '10/10 yrs',
        avgQuestions: '4–5 Qs/yr',
        weightPct: 82,
        pdfQuestions: 150,
        patternNote: {
          hinglish: 'Nernst equation, Kohlrausch law aur 1st order half-life/Arrhenius plot questions.',
          en: 'Nernst equation, Kohlrausch law, first-order half-life, and Arrhenius plots.',
        },
      },
      {
        chapter: 'Aldehydes, Ketones, Carboxylic Acids & Amines',
        unit: 'Organic · Class 12',
        repeatCount: '10/10 yrs',
        avgQuestions: '4–5 Qs/yr',
        weightPct: 79,
        pdfQuestions: 165,
        patternNote: {
          hinglish: 'Aldol, Cannizzaro, Tollen’s/Iodoform test aur Gabriel phthalimide selectivity.',
          en: 'Aldol, Cannizzaro, Tollens/Iodoform tests, and Gabriel phthalimide selectivity.',
        },
      },
      {
        chapter: 'Thermodynamics & Chemical Equilibrium',
        unit: 'Physical · Class 11',
        repeatCount: '9/10 yrs',
        avgQuestions: '3–4 Qs/yr',
        weightPct: 71,
        pdfQuestions: 140,
        patternNote: {
          hinglish: 'Gibbs free energy sign table, Kp–Kc relation aur buffer/Ksp solubility traps.',
          en: 'Gibbs energy sign cases, Kp–Kc conversions, and buffer/Ksp solubility numericals.',
        },
      },
    ],
    maths: [],
  },
  jee: {
    maths: [
      {
        chapter: 'Matrices, Determinants & System of Equations',
        unit: 'Algebra · Class 12',
        repeatCount: '10/10 yrs',
        avgQuestions: '2–3 Qs/shift',
        weightPct: 94,
        pdfQuestions: 190,
        patternNote: {
          hinglish: 'Cramer’s rule infinite/no solution, adjoint properties aur Cayley–Hamilton identity.',
          en: 'Cramer’s rule consistency conditions, adjoint identities, and Cayley–Hamilton.',
        },
      },
      {
        chapter: 'Vectors & 3D Geometry',
        unit: 'Geometry · Class 12',
        repeatCount: '10/10 yrs',
        avgQuestions: '2–3 Qs/shift',
        weightPct: 91,
        pdfQuestions: 185,
        patternNote: {
          hinglish: 'Skew lines shortest distance, foot of perpendicular aur image of a point.',
          en: 'Shortest distance between skew lines, foot of perpendicular, and image of a point.',
        },
      },
      {
        chapter: 'Definite Integration & Differential Equations',
        unit: 'Calculus · Class 12',
        repeatCount: '10/10 yrs',
        avgQuestions: '3–4 Qs/shift',
        weightPct: 86,
        pdfQuestions: 225,
        patternNote: {
          hinglish: 'King’s rule, Leibniz rule aur linear differential equation integrating factor.',
          en: 'King’s property, Leibniz differentiation under integral, and linear ODEs.',
        },
      },
      {
        chapter: 'Sequence & Series + Binomial Theorem',
        unit: 'Algebra · Class 11',
        repeatCount: '10/10 yrs',
        avgQuestions: '2–3 Qs/shift',
        weightPct: 79,
        pdfQuestions: 165,
        patternNote: {
          hinglish: 'Telescoping sigma sums, remainder mod problems aur coefficient of x^k.',
          en: 'Telescoping series, modular remainder tricks, and general term coefficients.',
        },
      },
      {
        chapter: 'Coordinate Geometry (Line, Circle, Conics)',
        unit: 'Geometry · Class 11',
        repeatCount: '10/10 yrs',
        avgQuestions: '3–4 Qs/shift',
        weightPct: 76,
        pdfQuestions: 210,
        patternNote: {
          hinglish: 'Focal chord properties, tangent condition aur common chord/orthogonality.',
          en: 'Focal chord identities, tangent conditions, and orthogonality setups.',
        },
      },
    ],
    physics: [
      {
        chapter: 'Modern Physics & Semiconductors',
        unit: 'Class 12 · Unit VIII–IX',
        repeatCount: '10/10 yrs',
        avgQuestions: '3–4 Qs/shift',
        weightPct: 95,
        pdfQuestions: 170,
        patternNote: {
          hinglish: 'Bohr hydrogen transition lines, Zener diode power aur binding energy Q-value.',
          en: 'Bohr transition series, Zener regulator circuits, and nuclear Q-values.',
        },
      },
      {
        chapter: 'Current Electricity & Electrostatics',
        unit: 'Class 12 · Unit I–II',
        repeatCount: '10/10 yrs',
        avgQuestions: '3–4 Qs/shift',
        weightPct: 89,
        pdfQuestions: 195,
        patternNote: {
          hinglish: 'RC circuit steady-state, Gauss law flux symmetry aur galvanometer conversion.',
          en: 'RC transients, Gauss law symmetry shortcuts, and galvanometer conversions.',
        },
      },
      {
        chapter: 'Magnetism, EMI & Alternating Current',
        unit: 'Class 12 · Unit III–IV',
        repeatCount: '10/10 yrs',
        avgQuestions: '2–3 Qs/shift',
        weightPct: 81,
        pdfQuestions: 165,
        patternNote: {
          hinglish: 'LCR resonance Q-factor, motional EMF rods aur charged particle helical path.',
          en: 'LCR resonance & power factor, motional EMF rods, and helical trajectories.',
        },
      },
      {
        chapter: 'Thermodynamics & Kinetic Theory of Gases',
        unit: 'Class 11 · Unit VIII–IX',
        repeatCount: '10/10 yrs',
        avgQuestions: '2–3 Qs/shift',
        weightPct: 78,
        pdfQuestions: 145,
        patternNote: {
          hinglish: 'Polytropic molar heat capacity, Carnot efficiency aur PV/PT graph conversion.',
          en: 'Polytropic heat capacities, Carnot efficiency, and PV/PT cycle conversions.',
        },
      },
      {
        chapter: 'Rotational Motion & Gravitation',
        unit: 'Class 11 · Unit V–VI',
        repeatCount: '10/10 yrs',
        avgQuestions: '2–3 Qs/shift',
        weightPct: 73,
        pdfQuestions: 160,
        patternNote: {
          hinglish: 'Angular momentum conservation, escape/orbital speed ratio aur depth variation.',
          en: 'Angular momentum conservation, orbital energy ratios, and g variation.',
        },
      },
    ],
    chemistry: [
      {
        chapter: 'Coordination Compounds & Chemical Bonding',
        unit: 'Inorganic · Class 11–12',
        repeatCount: '10/10 yrs',
        avgQuestions: '3–4 Qs/shift',
        weightPct: 92,
        pdfQuestions: 185,
        patternNote: {
          hinglish: 'MOT bond order, geometrical/optical isomerism aur spectrochemical series.',
          en: 'MOT bond orders, coordination isomerism counts, and spectrochemical series.',
        },
      },
      {
        chapter: 'GOC, Isomerism & Named Reactions',
        unit: 'Organic · Class 11–12',
        repeatCount: '10/10 yrs',
        avgQuestions: '4–5 Qs/shift',
        weightPct: 87,
        pdfQuestions: 215,
        patternNote: {
          hinglish: 'Reagent-sequence product questions aur aromaticity/hyperconjugation stability.',
          en: 'Multi-step reagent chains and aromaticity/hyperconjugation stability.',
        },
      },
      {
        chapter: 'Solutions, Electrochemistry & Kinetics',
        unit: 'Physical · Class 12',
        repeatCount: '10/10 yrs',
        avgQuestions: '3–4 Qs/shift',
        weightPct: 83,
        pdfQuestions: 160,
        patternNote: {
          hinglish: 'Numerical-value favorites: van ’t Hoff factor, Nernst EMF, half-life ratio.',
          en: 'Numerical-value items: van ’t Hoff factor, Nernst EMF, and integrated rate laws.',
        },
      },
      {
        chapter: 'd & f-Block + Periodic Trends',
        unit: 'Inorganic · Class 11–12',
        repeatCount: '10/10 yrs',
        avgQuestions: '2–3 Qs/shift',
        weightPct: 76,
        pdfQuestions: 140,
        patternNote: {
          hinglish: 'KMnO4 / K2Cr2O7 pH reactions aur lanthanoid contraction exceptions.',
          en: 'KMnO4/K2Cr2O7 pH reactions, oxidation states, and lanthanoid contraction.',
        },
      },
      {
        chapter: 'Thermodynamics & Ionic Equilibrium',
        unit: 'Physical · Class 11',
        repeatCount: '9/10 yrs',
        avgQuestions: '2–3 Qs/shift',
        weightPct: 71,
        pdfQuestions: 145,
        patternNote: {
          hinglish: 'Isothermal vs adiabatic expansion work aur salt hydrolysis pH approximations.',
          en: 'Reversible vs irreversible work and salt hydrolysis pH estimates.',
        },
      },
    ],
    biology: [],
  },
};

/** Exact mathematical helpers — guarantees every total matches the chapter table. */
export function getSubjectQuestionCount(exam: ExamType, subject: SubjectId): number {
  return (HIGH_YIELD_TOPICS[exam][subject] || []).reduce((sum, r) => sum + r.pdfQuestions, 0);
}

export function getExamTotalQuestions(exam: ExamType): number {
  return EXAM_SUBJECTS[exam].reduce(
    (sum, sub) => sum + getSubjectQuestionCount(exam, sub),
    0
  );
}

export function getExamTotalPages(exam: ExamType): number {
  return EXAM_SUBJECTS[exam].reduce(
    (sum, sub) => sum + EXAM_SUBJECT_PAGES[exam][sub],
    0
  );
}

export function getMockBundleStats(exam: ExamType) {
  const mockCount = 10;
  const qsPerMock = exam === 'neet' ? 180 : 75;
  const mockQs = mockCount * qsPerMock;
  const mockPages = exam === 'neet' ? 160 : 150;
  return {
    mockCount,
    qsPerMock,
    mockQs,
    mockPages,
    combinedQs: getExamTotalQuestions(exam) + mockQs,
    combinedPages: getExamTotalPages(exam) + mockPages,
  };
}

export const SAMPLE_QUESTIONS: SampleQuestion[] = [
  {
    id: 'neet-bio-1',
    exam: 'neet',
    subject: 'biology',
    subjectLabel: 'NEET Biology · Genetics',
    chapter: 'Molecular Basis of Inheritance',
    yearTags: ['NEET 2018', '2021', '2024 Pattern'],
    difficulty: 'Moderate',
    repeatRate: 'Asked in 8 of 10 yrs',
    question:
      'In the Lac operon of E. coli, which of the following enzymes is coded by the structural gene "y" and what is its primary function?',
    options: [
      { key: 'A', text: 'β-galactosidase — hydrolyses lactose into glucose and galactose' },
      { key: 'B', text: 'Permease — increases cell permeability to β-galactosides' },
      { key: 'C', text: 'Transacetylase — transfers acetyl group from acetyl-CoA to β-galactosides' },
      { key: 'D', text: 'Repressor protein — binds to operator region to block transcription' },
    ],
    correctKey: 'B',
    ncertRef: 'NCERT Class 12 Biology · Ch. 6 (The Lac Operon, p. 116)',
    steps: {
      hinglish: [
        'Lac operon mein 3 structural genes hote hain: z, y, aur a (yaad rakhne ka code: Z-B, Y-P, A-T).',
        'z gene → β-galactosidase (lactose ko todta hai).',
        'y gene → Permease (cell ki membrane ko lactose ke liye permeable banata hai).',
        'a gene → Transacetylase. Repressor protein "i" (inhibitor) gene se banta hai, "y" se nahi.',
      ],
      en: [
        'The Lac operon has three structural genes: z, y, and a.',
        'z codes for β-galactosidase (hydrolyses lactose into glucose and galactose).',
        'y codes for permease, increasing membrane permeability to β-galactosides.',
        'a codes for transacetylase. The repressor is coded by the regulatory i gene, not y.',
      ],
    },
    trapWarning: {
      hinglish: 'Exam trap: "i" ka matlab inducer nahi, inhibitor hota hai — kai baar option twist hota hai.',
      en: 'Common trap: the "i" gene stands for inhibitor, not inducer—frequently used as a distractor.',
    },
  },
  {
    id: 'neet-phy-1',
    exam: 'neet',
    subject: 'physics',
    subjectLabel: 'NEET Physics · Modern Physics',
    chapter: 'Dual Nature of Radiation & Matter',
    yearTags: ['NEET 2019', '2022', '2023 Pattern'],
    difficulty: 'Easy–Mod',
    repeatRate: 'Asked in 9 of 10 yrs',
    question:
      'An α-particle and a proton are accelerated from rest through the same potential difference V. What is the ratio of their de Broglie wavelengths (λ_α : λ_p)?',
    options: [
      { key: 'A', text: '1 : 2√2' },
      { key: 'B', text: '2√2 : 1' },
      { key: 'C', text: '1 : 4' },
      { key: 'D', text: '1 : 2' },
    ],
    correctKey: 'A',
    ncertRef: 'NCERT Class 12 Physics · Ch. 11 (Wave Nature of Matter)',
    steps: {
      hinglish: [
        'Formula lagao: λ = h / √(2m q V). Kyunki h aur V dono same hain, λ ∝ 1 / √(m·q).',
        'α-particle ke liye: mass m_α = 4 m_p aur charge q_α = 2 q_p.',
        'Toh λ_α / λ_p = √[(m_p · q_p) / (4 m_p · 2 q_p)] = √(1 / 8) = 1 / (2√2).',
        'Hence ratio = 1 : 2√2 (Option A).',
      ],
      en: [
        'Use λ = h / √(2mqV). With h and V identical, λ ∝ 1 / √(mq).',
        'For an α-particle: m_α = 4m_p and q_α = 2q_p.',
        'Therefore λ_α / λ_p = √[(m_p q_p) / (4m_p · 2q_p)] = 1 / √8 = 1 / (2√2).',
        'Final ratio λ_α : λ_p = 1 : 2√2 (Option A).',
      ],
    },
    trapWarning: {
      hinglish: 'Dhyan rakhna: mass 4× aur charge 2× dono multiply honge (8), sirf mass lene par 1:2 (galat) aayega.',
      en: 'Avoid using mass alone: both mass (4×) and charge (2×) multiply under the square root to give 8.',
    },
  },
  {
    id: 'jee-math-1',
    exam: 'jee',
    subject: 'maths',
    subjectLabel: 'JEE Main Maths · Matrices',
    chapter: 'Matrices & Determinants',
    yearTags: ['JEE Main 2020', '2022', '2024 Pattern'],
    difficulty: 'Moderate',
    repeatRate: 'Asked in 10 of 10 yrs',
    question:
      'If A is a square matrix of order 3 such that |A| = 4, then what is the value of |2 · adj(A)|?',
    options: [
      { key: 'A', text: '32' },
      { key: 'B', text: '64' },
      { key: 'C', text: '128' },
      { key: 'D', text: '256' },
    ],
    correctKey: 'C',
    ncertRef: 'NCERT Class 12 Maths · Ch. 4 (Properties of Adjoint)',
    steps: {
      hinglish: [
        'Order n = 3 hai. Pehle scalar bahar nikaalo: |k·B| = kⁿ |B|.',
        'Isliye |2 · adj(A)| = 2³ · |adj(A)| = 8 · |adj(A)|.',
        'Identity: |adj(A)| = |A|^(n−1) = 4^(3−1) = 4² = 16.',
        'Multiply karo: 8 × 16 = 128 (Option C).',
      ],
      en: [
        'Here order n = 3. Factor out the scalar using |kB| = kⁿ |B|.',
        '|2 · adj(A)| = 2³ · |adj(A)| = 8 · |adj(A)|.',
        'Using |adj(A)| = |A|^(n−1): |adj(A)| = 4² = 16.',
        'Therefore |2 · adj(A)| = 8 × 16 = 128 (Option C).',
      ],
    },
    trapWarning: {
      hinglish: 'Common mistake: students 2³ = 8 karne ke bajaye direct 2 × 16 = 32 tick kar dete hain.',
      en: 'Most frequent mistake: multiplying by 2 instead of 2³ = 8, leading to the trap option 32.',
    },
  },
  {
    id: 'jee-chem-1',
    exam: 'jee',
    subject: 'chemistry',
    subjectLabel: 'JEE Main Chemistry · Coordination',
    chapter: 'Coordination Compounds',
    yearTags: ['JEE Main 2021', '2023', '2024 Pattern'],
    difficulty: 'Easy–Mod',
    repeatRate: 'Asked in 10 of 10 yrs',
    question:
      'Which of the following complexes exhibits maximum spin-only magnetic moment (in BM)?',
    options: [
      { key: 'A', text: '[Fe(CN)₆]³⁻' },
      { key: 'B', text: '[Fe(H₂O)₆]³⁺' },
      { key: 'C', text: '[Co(NH₃)₆]³⁺' },
      { key: 'D', text: '[Ni(CN)₄]²⁻' },
    ],
    correctKey: 'B',
    ncertRef: 'NCERT Class 12 Chemistry · Ch. 5 (VBT & Magnetic Behaviour)',
    steps: {
      hinglish: [
        'Magnetic moment μ = √[n(n+2)] BM, jahaan n = unpaired electrons.',
        '[Fe(CN)₆]³⁻: Fe³⁺ (d⁵) + CN⁻ (strong field) → pairing hogi → n = 1 (√3 ≈ 1.73 BM).',
        '[Fe(H₂O)₆]³⁺: Fe³⁺ (d⁵) + H₂O (weak field) → NO pairing → n = 5 (√35 ≈ 5.92 BM).',
        '[Co(NH₃)₆]³⁺ (d⁶, strong) aur [Ni(CN)₄]²⁻ (d⁸, strong) dono diamagnetic hain (n = 0). Answer = Option B.',
      ],
      en: [
        'Spin-only magnetic moment μ = √[n(n+2)] BM, where n is the number of unpaired electrons.',
        '[Fe(CN)₆]³⁻: Fe³⁺ (3d⁵) with strong-field CN⁻ pairs up → n = 1 (1.73 BM).',
        '[Fe(H₂O)₆]³⁺: Fe³⁺ (3d⁵) with weak-field H₂O stays high-spin → n = 5 (5.92 BM).',
        '[Co(NH₃)₆]³⁺ and [Ni(CN)₄]²⁻ are both low-spin diamagnetic (n = 0). Correct answer: B.',
      ],
    },
    trapWarning: {
      hinglish: 'Quick check: d⁵ high-spin (weak ligand) ka μ maximum (5.92 BM) hota hai.',
      en: 'Quick check: high-spin d⁵ with a weak-field ligand gives the maximum 5.92 BM among these options.',
    },
  },
];

export function getPackagesForExam(exam: ExamType, singleSubject: SubjectId): BankPackage[] {
  const singleQs = getSubjectQuestionCount(exam, singleSubject);
  const singlePages = EXAM_SUBJECT_PAGES[exam][singleSubject];
  const fullQs = getExamTotalQuestions(exam);
  const fullPages = getExamTotalPages(exam);
  const combo = getMockBundleStats(exam);
  const examName = exam === 'neet' ? 'NEET UG' : 'JEE Main';
  const stream = exam === 'neet' ? 'PCB' : 'PCM';

  return [
    {
      id: 'single',
      exam,
      title: { hinglish: 'Single Subject PDF', en: 'Single Subject PDF' },
      subtitle: {
        hinglish: 'Pehle 1 subject se shuru karo',
        en: 'Start with one subject first',
      },
      price: 149,
      pagesCount: singlePages,
      questionsCount: singleQs,
      features: {
        hinglish: [
          `${SUBJECT_META[singleSubject].label} ka complete ${examName} pattern PDF (${singleQs.toLocaleString('en-IN')} Qs)`,
          '2016–2025 repeat pattern ke hisaab se chapter-wise sorted',
          'Step-by-step solved answers with NCERT references',
          'Save directly on your phone or print in B&W',
        ],
        en: [
          `Complete ${examName} ${SUBJECT_META[singleSubject].label} PDF (${singleQs.toLocaleString('en-IN')} Qs)`,
          'Chapter-wise sorted by 2016–2025 repeat patterns',
          'Step-by-step solutions with NCERT references',
          'Download once, read on any device or print in B&W',
        ],
      },
    },
    {
      id: 'complete',
      exam,
      title: { hinglish: `Complete ${examName} (${stream})`, en: `Complete ${examName} (${stream})` },
      subtitle: {
        hinglish: `All 3 subjects — ${fullQs.toLocaleString('en-IN')} solved questions`,
        en: `All 3 subjects — ${fullQs.toLocaleString('en-IN')} solved questions`,
      },
      price: 349,
      tag: { hinglish: 'All 3 Subjects', en: 'All 3 Subjects' },
      highlight: true,
      pagesCount: fullPages,
      questionsCount: fullQs,
      features: {
        hinglish: [
          `Complete ${stream} PDFs: ${EXAM_SUBJECTS[exam]
            .map((s) => `${SUBJECT_META[s].short} (${getSubjectQuestionCount(exam, s)})`)
            .join(' + ')}`,
          'Repeat-year tags on every question pattern (2016–2025)',
          'Worked solutions, common-trap notes & NCERT refs',
          'One-time payment — save locally with no expiry or app lock',
        ],
        en: [
          `Complete ${stream} PDFs: ${EXAM_SUBJECTS[exam]
            .map((s) => `${SUBJECT_META[s].short} (${getSubjectQuestionCount(exam, s)})`)
            .join(' + ')}`,
          'Repeat-year tags on every question pattern (2016–2025)',
          'Worked solutions, common-trap notes & NCERT refs',
          'One-time payment — save locally, no expiry or login lock',
        ],
      },
    },
    {
      id: 'combo',
      exam,
      title: { hinglish: `${examName} Bank + ${combo.mockCount} Mocks`, en: `${examName} Bank + ${combo.mockCount} Mocks` },
      subtitle: {
        hinglish: `${fullQs.toLocaleString('en-IN')} PYQ Qs + ${combo.mockQs.toLocaleString('en-IN')} mock test Qs`,
        en: `${fullQs.toLocaleString('en-IN')} PYQ Qs + ${combo.mockQs.toLocaleString('en-IN')} mock test Qs`,
      },
      price: 499,
      pagesCount: combo.combinedPages,
      questionsCount: combo.combinedQs,
      features: {
        hinglish: [
          `Complete ${examName} ${stream} Bank (${fullPages} pages, ${fullQs.toLocaleString('en-IN')} Qs)`,
          `${combo.mockCount} full-length NTA-pattern mock PDFs (${combo.qsPerMock} Qs each = ${combo.mockQs.toLocaleString('en-IN')} Qs)`,
          'Separate answer keys & printable test layout',
          `Priority WhatsApp delivery & support (${BUSINESS_INFO.supportHours})`,
        ],
        en: [
          `Complete ${examName} ${stream} Bank (${fullPages} pages, ${fullQs.toLocaleString('en-IN')} Qs)`,
          `${combo.mockCount} full-length NTA-pattern mock PDFs (${combo.qsPerMock} Qs each = ${combo.mockQs.toLocaleString('en-IN')} Qs)`,
          'Separate answer keys & printable layout for timed practice',
          `Priority WhatsApp support (${BUSINESS_INFO.supportHours})`,
        ],
      },
    },
  ];
}

export const FAQS: FaqItem[] = [
  {
    id: 'paper-leak',
    audience: 'parents',
    q: {
      hinglish: 'Kya ye koi paper leak ya fake guarantee wala guess paper hai?',
      en: 'Is this a paper leak or a guaranteed guess paper?',
    },
    a: {
      hinglish:
        'Nahi. QWB kisi leaked paper ya exact question ki guarantee ka daawa nahi karta. Ye 2016–2025 ke official public NEET UG aur JEE Main papers ke repeat pattern par based revision question bank hai.',
      en: 'No. QWB does not claim leaked papers or guaranteed exact exam questions. It is a revision question bank organized around recurring patterns in official 2016–2025 NEET UG and JEE Main papers.',
    },
  },
  {
    id: 'freq-score',
    audience: 'students',
    q: {
      hinglish: 'Chapter table mein "Frequency Score" kaise calculate hota hai?',
      en: 'How is "Frequency Score" calculated in the chapter index?',
    },
    a: {
      hinglish:
        'Frequency Score (0–100%) ek simple weighted index hai: 60% weight is baat pe ki pichle 10 saal mein chapter kitni baar aaya (e.g. 10/10 yrs), aur 40% weight uske average questions-per-paper share pe.',
      en: 'Frequency Score (0–100%) is a weighted index combining how many of the last 10 years a chapter appeared (60% weight) with its average share of questions per paper (40% weight).',
    },
  },
  {
    id: 'delivery',
    audience: 'students',
    q: {
      hinglish: 'Payment ke baad PDF kab aur kaise milega?',
      en: 'How and when will I receive the PDF after paying?',
    },
    a: {
      hinglish: `Support hours (${BUSINESS_INFO.supportHours}) mein payment confirm hone ke 15–30 minute ke andar PDF download link WhatsApp par share kar diya jata hai. Agar koi issue aaye to +91 87979 03378 par message karein.`,
      en: `During support hours (${BUSINESS_INFO.supportHours}), your PDF download link is shared on WhatsApp within 15–30 minutes of payment confirmation. Message +91 87979 03378 anytime if a link fails.`,
    },
  },
  {
    id: 'hidden-fee',
    audience: 'parents',
    q: {
      hinglish: 'Kya koi monthly subscription ya auto-debit charge hai?',
      en: 'Is there any subscription or auto-debit charge?',
    },
    a: {
      hinglish:
        'Nahi. Har pack one-time payment hai (₹149, ₹349, ya ₹499). Koi auto-renewal, app lock, ya extra checkout fee nahi hai.',
      en: 'No. Every plan is a single one-time payment (₹149, ₹349, or ₹499) with no auto-renewal, login lock, or hidden fees added later.',
    },
  },
  {
    id: 'support-refund',
    audience: 'parents',
    q: {
      hinglish: 'Refund ya replacement policy kya hai?',
      en: 'What is the refund and replacement policy?',
    },
    a: {
      hinglish:
        'Agar payment deduct ho jaye aur 24 ghante mein PDF deliver na ho, ya wrong exam/subject file mil jaye aur hum usse replace na kar paayein, to full refund 5–7 business days mein diya jata hai. PDF download hone ke baad digital product hone ke kaaran refund applicable nahi hai. Full written policy footer mein available hai.',
      en: 'If payment succeeds and your PDF is not delivered within 24 hours—or the wrong file is sent and unresolved—you receive a full refund within 5–7 business days. Because PDFs are digital files, orders cannot be refunded once successfully downloaded. See the written Refund Policy in the footer.',
    },
  },
  {
    id: 'print-mobile',
    audience: 'students',
    q: {
      hinglish: 'Kya PDF phone pe readable hai aur B&W print nikal sakte hain?',
      en: 'Can I read the PDFs on mobile and print in black-and-white?',
    },
    a: {
      hinglish:
        'Haan. PDFs saaf white background aur dark text mein formatted hain (no heavy dark watermarks), isliye Android phones pe clearly khulte hain aur economical B&W printing ke liye suitable hain.',
      en: 'Yes. PDFs use clean dark-on-white typography without heavy dark watermarks, making them easy to read on Android phones and economical to print in black-and-white.',
    },
  },
];

export const COPY = {
  hinglish: {
    nav: {
      topics: 'Topic Index',
      sample: 'Sample PDF',
      about: 'About',
      pricing: 'Pricing',
      faq: 'FAQ',
    },
  },
  en: {
    nav: {
      topics: 'Topic Index',
      sample: 'Sample PDF',
      about: 'About',
      pricing: 'Pricing',
      faq: 'FAQ',
    },
  },
};
