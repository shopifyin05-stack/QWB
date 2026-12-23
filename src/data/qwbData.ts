export type Language = 'hinglish' | 'en';
export type ExamType = 'neet' | 'jee';
export type SubjectId = 'physics' | 'chemistry' | 'biology' | 'maths';

export const WHATSAPP_NUMBER = '8797903378';
export const WHATSAPP_DISPLAY = '+91 87979 03378';

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface TopicRow {
  chapter: string;
  unit: string;
  repeatCount: string; // e.g. "9/10 yrs"
  avgQuestions: string; // e.g. "3–4 Qs/yr"
  weightPct: number; // 0-100 visual bar width
  pdfQuestions: number;
  priority: 'Very High' | 'High' | 'Core';
  patternNote: Record<Language, string>;
}

export interface SampleQuestion {
  id: string;
  exam: ExamType;
  subject: SubjectId;
  subjectLabel: string;
  chapter: string;
  yearTags: string[];
  difficulty: 'Easy–Mod' | 'Moderate' | 'Tricky';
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
  exam: ExamType | 'both';
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  price: number;
  originalPrice?: number;
  badge?: Record<Language, string>;
  highlight?: boolean;
  pagesLabel: string;
  questionsLabel: string;
  features: Record<Language, string[]>;
  bestFor: Record<Language, string>;
}

export interface FaqItem {
  id: string;
  audience: 'students' | 'parents';
  q: Record<Language, string>;
  a: Record<Language, string>;
}

export const SUBJECT_META: Record<
  SubjectId,
  { label: string; short: string; colorClass: string; badgeClass: string; barClass: string }
> = {
  physics: {
    label: 'Physics',
    short: 'PHY',
    colorClass: 'text-navy',
    badgeClass: 'bg-navy-50 text-navy border-navy-100',
    barClass: 'bg-navy',
  },
  chemistry: {
    label: 'Chemistry',
    short: 'CHEM',
    colorClass: 'text-verified-dark',
    badgeClass: 'bg-verified-soft text-verified-dark border-teal-200',
    barClass: 'bg-verified',
  },
  biology: {
    label: 'Biology',
    short: 'BIO',
    colorClass: 'text-ambermark',
    badgeClass: 'bg-ambermark-soft text-ambermark border-amber-200',
    barClass: 'bg-ambermark',
  },
  maths: {
    label: 'Mathematics',
    short: 'MATH',
    colorClass: 'text-ambermark',
    badgeClass: 'bg-ambermark-soft text-ambermark border-amber-200',
    barClass: 'bg-ambermark',
  },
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
        priority: 'Very High',
        patternNote: {
          hinglish: 'Pedigree charts, Lac operon aur DNA replication enzymes har saal ghum ke aate hain.',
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
        priority: 'Very High',
        patternNote: {
          hinglish: 'ECG waves, counter-current mechanism aur hormone feedback loops NCERT lines se direct.',
          en: 'ECG waves, counter-current mechanism, and hormone feedback loops lifted directly from NCERT.',
        },
      },
      {
        chapter: 'Biotechnology: Principles & Applications',
        unit: 'Class 12 · Unit IX',
        repeatCount: '10/10 yrs',
        avgQuestions: '6–8 Qs/yr',
        weightPct: 82,
        pdfQuestions: 165,
        priority: 'Very High',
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
        priority: 'High',
        patternNote: {
          hinglish: 'Meiosis I prophase stages (Leptotene–Diakinesis) aur enzyme inhibition match-the-following.',
          en: 'Meiosis I prophase substages and enzyme inhibition match-the-following questions.',
        },
      },
      {
        chapter: 'Plant Physiology & Photosynthesis',
        unit: 'Class 11 · Unit IV',
        repeatCount: '9/10 yrs',
        avgQuestions: '4–6 Qs/yr',
        weightPct: 68,
        pdfQuestions: 135,
        priority: 'High',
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
        priority: 'Very High',
        patternNote: {
          hinglish: 'De-Broglie wavelength, photoelectric threshold graph aur binding energy numericals — highest ROI.',
          en: 'De Broglie wavelength, photoelectric graphs, and binding energy — highest marks-per-hour ROI.',
        },
      },
      {
        chapter: 'Current Electricity & Semiconductors',
        unit: 'Class 12 · Unit II & IX',
        repeatCount: '10/10 yrs',
        avgQuestions: '5–6 Qs/yr',
        weightPct: 87,
        pdfQuestions: 175,
        priority: 'Very High',
        patternNote: {
          hinglish: 'Logic gates truth table, Zener/diode circuit aur Wheatstone/meter bridge balance.',
          en: 'Logic gate truth tables, diode bias circuits, and Wheatstone/meter bridge problems.',
        },
      },
      {
        chapter: 'Ray & Wave Optics',
        unit: 'Class 12 · Unit VI',
        repeatCount: '10/10 yrs',
        avgQuestions: '3–5 Qs/yr',
        weightPct: 79,
        pdfQuestions: 145,
        priority: 'High',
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
        priority: 'High',
        patternNote: {
          hinglish: 'Dielectric insertion (battery connected vs disconnected) aur equipotential surfaces.',
          en: 'Dielectric insertion cases (battery on/off) and equipotential surface reasoning.',
        },
      },
      {
        chapter: 'Laws of Motion, WPE & Rotational Basics',
        unit: 'Class 11 · Unit III–V',
        repeatCount: '10/10 yrs',
        avgQuestions: '4–5 Qs/yr',
        weightPct: 72,
        pdfQuestions: 155,
        priority: 'Core',
        patternNote: {
          hinglish: 'Moment of inertia theorems, rolling acceleration ratio aur variable force work.',
          en: 'Moment of inertia theorems, rolling acceleration ratios, and variable-force work integrals.',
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
        priority: 'Very High',
        patternNote: {
          hinglish: 'VSEPR geometry, hybridisation, CFT splitting (CFSE) aur magnetic moment tricks.',
          en: 'VSEPR shapes, hybridization, CFT splitting energy, and spin-only magnetic moment.',
        },
      },
      {
        chapter: 'General Organic Chemistry (GOC) & Reaction Mechanisms',
        unit: 'Organic · Class 11',
        repeatCount: '10/10 yrs',
        avgQuestions: '4–6 Qs/yr',
        weightPct: 88,
        pdfQuestions: 195,
        priority: 'Very High',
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
        priority: 'High',
        patternNote: {
          hinglish: 'Nernst equation, Kohlrausch law aur 1st order half-life/Arrhenius plot questions.',
          en: 'Nernst equation, Kohlrausch law, first-order half-life, and Arrhenius plot problems.',
        },
      },
      {
        chapter: 'Aldehydes, Ketones, Carboxylic Acids & Amines',
        unit: 'Organic · Class 12',
        repeatCount: '10/10 yrs',
        avgQuestions: '4–5 Qs/yr',
        weightPct: 79,
        pdfQuestions: 165,
        priority: 'High',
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
        priority: 'Core',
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
        priority: 'Very High',
        patternNote: {
          hinglish: 'Cramer’s rule infinite/no solution, adjoint properties aur Cayley–Hamilton identity.',
          en: 'Cramer’s rule consistency conditions, adjoint identities, and Cayley–Hamilton applications.',
        },
      },
      {
        chapter: 'Vectors & 3D Geometry',
        unit: 'Geometry · Class 12',
        repeatCount: '10/10 yrs',
        avgQuestions: '2–3 Qs/shift',
        weightPct: 91,
        pdfQuestions: 185,
        priority: 'Very High',
        patternNote: {
          hinglish: 'Skew lines shortest distance, foot of perpendicular aur image of a point — guaranteed ROI.',
          en: 'Shortest distance between skew lines, foot of perpendicular, and reflection problems.',
        },
      },
      {
        chapter: 'Definite Integration & Differential Equations',
        unit: 'Calculus · Class 12',
        repeatCount: '10/10 yrs',
        avgQuestions: '3–4 Qs/shift',
        weightPct: 86,
        pdfQuestions: 225,
        priority: 'Very High',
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
        priority: 'High',
        patternNote: {
          hinglish: 'Telescoping sigma sums, remainder mod problems aur coefficient of x^k.',
          en: 'Telescoping series, modular remainder tricks, and general term coefficients.',
        },
      },
      {
        chapter: 'Coordinate Geometry (Straight Line, Circle, Conics)',
        unit: 'Geometry · Class 11',
        repeatCount: '10/10 yrs',
        avgQuestions: '3–4 Qs/shift',
        weightPct: 76,
        pdfQuestions: 210,
        priority: 'Core',
        patternNote: {
          hinglish: 'Focal chord properties, tangent condition aur common chord/orthogonality.',
          en: 'Focal chord identities, tangent conditions, and radical axis/orthogonality setups.',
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
        priority: 'Very High',
        patternNote: {
          hinglish: 'Bohr hydrogen transition lines, Zener diode power aur binding energy Q-value.',
          en: 'Bohr transition series, Zener regulator circuits, and nuclear reaction Q-values.',
        },
      },
      {
        chapter: 'Current Electricity & Electrostatics',
        unit: 'Class 12 · Unit I–II',
        repeatCount: '10/10 yrs',
        avgQuestions: '3–4 Qs/shift',
        weightPct: 89,
        pdfQuestions: 195,
        priority: 'Very High',
        patternNote: {
          hinglish: 'RC circuit steady-state, Gauss law flux symmetry aur potentiometer/galvanometer conversion.',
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
        priority: 'High',
        patternNote: {
          hinglish: 'LCR resonance Q-factor, motional EMF rods aur charged particle helical path.',
          en: 'LCR resonance & power factor, motional EMF rods, and helical magnetic trajectories.',
        },
      },
      {
        chapter: 'Thermodynamics & Kinetic Theory of Gases',
        unit: 'Class 11 · Unit VIII–IX',
        repeatCount: '10/10 yrs',
        avgQuestions: '2–3 Qs/shift',
        weightPct: 78,
        pdfQuestions: 145,
        priority: 'High',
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
        priority: 'Core',
        patternNote: {
          hinglish: 'Angular momentum conservation, escape/orbital speed ratio aur g variation with depth.',
          en: 'Angular momentum conservation, orbital energy ratios, and gravity depth/height variation.',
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
        priority: 'Very High',
        patternNote: {
          hinglish: 'MOT bond order, geometrical/optical isomerism aur spectrochemical series.',
          en: 'MOT bond orders, coordination isomerism counts, and spectrochemical ligand ranking.',
        },
      },
      {
        chapter: 'GOC, Isomerism & Named Reactions',
        unit: 'Organic · Class 11–12',
        repeatCount: '10/10 yrs',
        avgQuestions: '4–5 Qs/shift',
        weightPct: 87,
        pdfQuestions: 215,
        priority: 'Very High',
        patternNote: {
          hinglish: 'Reagent-sequence product questions (ozonolysis → aldol → reduction) & hyperconjugation.',
          en: 'Multi-step reagent chains and aromaticity/hyperconjugation stability comparisons.',
        },
      },
      {
        chapter: 'Solutions, Electrochemistry & Kinetics',
        unit: 'Physical · Class 12',
        repeatCount: '10/10 yrs',
        avgQuestions: '3–4 Qs/shift',
        weightPct: 83,
        pdfQuestions: 160,
        priority: 'High',
        patternNote: {
          hinglish: 'Integer-type numericals: van ’t Hoff factor, cell EMF at non-standard [M], t₁/₂ ratio.',
          en: 'Numerical-value favorites: van ’t Hoff factor, Nernst EMF, and integrated rate laws.',
        },
      },
      {
        chapter: 'd & f-Block + Periodic Trends',
        unit: 'Inorganic · Class 11–12',
        repeatCount: '10/10 yrs',
        avgQuestions: '2–3 Qs/shift',
        weightPct: 76,
        pdfQuestions: 140,
        priority: 'High',
        patternNote: {
          hinglish: 'KMnO4 / K2Cr2O7 oxidising colour/pH reactions aur lanthanoid contraction exceptions.',
          en: 'KMnO4/K2Cr2O7 pH reactions, oxidation states, and lanthanoid contraction exceptions.',
        },
      },
      {
        chapter: 'Thermodynamics & Ionic Equilibrium',
        unit: 'Physical · Class 11',
        repeatCount: '9/10 yrs',
        avgQuestions: '2–3 Qs/shift',
        weightPct: 71,
        pdfQuestions: 145,
        priority: 'Core',
        patternNote: {
          hinglish: 'Isothermal vs adiabatic expansion work aur salt hydrolysis pH approximations.',
          en: 'Reversible vs irreversible work calculations and salt hydrolysis pH estimates.',
        },
      },
    ],
    biology: [],
  },
};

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
      hinglish: 'Exam trap: "i" ka matlab inducer nahi, inhibitor hota hai — NEET mein 3 baar ye option twist kiya gaya hai.',
      en: 'Common trap: the "i" gene stands for inhibitor, not inducer—frequently tested as a distractor in NEET.',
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
        'Direct formula lagao: λ = h / √(2m q V). Kyunki h aur V dono same hain, λ ∝ 1 / √(m·q).',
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
      hinglish: 'Dhyan rakhna: mass 4× aur charge 2× dono multiply honge (8), sirf mass se divide karoge toh 1:2 (galat) aayega.',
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
        'Order n = 3 hai. Pehle scalar ko bahar nikaalo: |k·B| = kⁿ |B|.',
        'Isliye |2 · adj(A)| = 2³ · |adj(A)| = 8 · |adj(A)|.',
        'Standard identity: |adj(A)| = |A|^(n−1) = 4^(3−1) = 4² = 16.',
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
      hinglish: 'Sabse common galti: students 2 ko power 3 (8) karne ke bajaye direct 2 × 16 = 32 tick kar dete hain.',
      en: 'Most frequent mistake: multiplying by 2 instead of 2³ = 8, leading to the trap option 32.',
    },
  },
  {
    id: 'jee-chem-1',
    exam: 'jee',
    subject: 'chemistry',
    subjectLabel: 'JEE & NEET Chemistry · Coordination',
    chapter: 'Coordination Compounds',
    yearTags: ['JEE 2021', 'NEET 2022', '2024 Pattern'],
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
      hinglish: 'Shortcut: d⁵ high-spin (weak ligand) ka μ hamesha maximum (5.92 BM) hota hai — option dekhte hi solve.',
      en: 'Quick check: high-spin d⁵ with a weak-field ligand always gives the maximum possible 5.92 BM.',
    },
  },
];

export const PACKAGES: Record<ExamType, BankPackage[]> = {
  neet: [
    {
      id: 'single',
      exam: 'neet',
      title: { hinglish: 'Single Subject Starter PDF', en: 'Single Subject Starter PDF' },
      subtitle: {
        hinglish: 'Pehle 1 subject try karo — zero risk',
        en: 'Try one subject first with minimal risk',
      },
      price: 149,
      originalPrice: 299,
      pagesLabel: '140–190 Pages',
      questionsLabel: '800–1,000 Qs',
      bestFor: { hinglish: 'Weak subject cover karne ke liye', en: 'Fixing one weak subject' },
      features: {
        hinglish: [
          'Physics, Chemistry ya Biology — apni choice ka 1 complete PDF',
          'Last 10 yrs (2016–2025) repeat pattern sorted questions',
          'Step-by-step solved answer key with NCERT page references',
          'Print-ready clean layout (phone & laptop friendly)',
        ],
        en: [
          'Choose any 1 complete PDF: Physics, Chemistry, or Biology',
          '10-year (2016–2025) pattern-sorted repeating questions',
          'Step-by-step solutions with NCERT page references',
          'Print-ready clean PDF layout for phone, tablet, or print',
        ],
      },
    },
    {
      id: 'complete',
      exam: 'neet',
      title: { hinglish: 'Complete NEET PCB Bank', en: 'Complete NEET PCB Bank' },
      subtitle: {
        hinglish: 'All 3 Subjects + Formula & Diagram Sheets',
        en: 'All 3 Subjects + Formula & Diagram Sheets',
      },
      price: 349,
      originalPrice: 799,
      badge: { hinglish: 'Most Chosen by Students', en: 'Most Chosen' },
      highlight: true,
      pagesLabel: '520+ Pages',
      questionsLabel: '2,800+ Qs',
      bestFor: { hinglish: 'Class 11, 12 & Droppers (Full Prep)', en: 'Class 11, 12 & Droppers' },
      features: {
        hinglish: [
          'Complete Physics + Chemistry + Biology (PCB) PDFs',
          'Har question pe repeat-year tag (e.g. 2019 · 2022 · 2024)',
          'NCERT line-by-line mapped solutions + Common Trap notes',
          'Bonus: High-Yield Formula Sheet & Reaction Summary PDF',
          'One-time payment — lifetime PDF access on your phone',
        ],
        en: [
          'Complete Physics + Chemistry + Biology (PCB) PDF bundle',
          'Year-frequency tags on every question pattern',
          'NCERT-mapped step-by-step solutions + trap warnings',
          'Bonus: High-Yield Formula Sheet & Named Reactions PDF',
          'One-time payment — keep the PDFs forever',
        ],
      },
    },
    {
      id: 'combo',
      exam: 'both',
      title: { hinglish: 'NEET Mastery + Mock Revision', en: 'NEET Mastery + Mock Revision' },
      subtitle: {
        hinglish: 'PCB Bank + 10 Full-Length Pattern Tests PDF',
        en: 'PCB Bank + 10 Full-Length Pattern Tests PDF',
      },
      price: 499,
      originalPrice: 1199,
      badge: { hinglish: 'Best Value for Parents', en: 'Best Value' },
      pagesLabel: '680+ Pages',
      questionsLabel: '4,600+ Qs',
      bestFor: { hinglish: 'Serious rankers & full revision plan', en: 'Serious rankers & final revision' },
      features: {
        hinglish: [
          'Everything in Complete NEET PCB Bank (520+ pages)',
          '10 Full-Length NTA-pattern Mock Test PDFs + Answer Keys',
          '30-Day High-Yield Chapter Priority Revision Planner PDF',
          'OMR-friendly printable test layout for self-practice at home',
          'Priority WhatsApp support for PDF download & syllabus queries',
        ],
        en: [
          'Everything in the Complete NEET PCB Bank (520+ pages)',
          '10 full-length NTA-pattern mock test PDFs with keys',
          '30-day high-yield chapter priority revision planner PDF',
          'Printable layout for timed OMR practice at home',
          'Priority WhatsApp support for delivery & syllabus queries',
        ],
      },
    },
  ],
  jee: [
    {
      id: 'single',
      exam: 'jee',
      title: { hinglish: 'Single Subject Starter PDF', en: 'Single Subject Starter PDF' },
      subtitle: {
        hinglish: 'Pehle 1 subject try karo — zero risk',
        en: 'Try one subject first with minimal risk',
      },
      price: 149,
      originalPrice: 299,
      pagesLabel: '150–200 Pages',
      questionsLabel: '750–950 Qs',
      bestFor: { hinglish: 'Maths/Physics practice boost', en: 'Targeting one weak subject' },
      features: {
        hinglish: [
          'Maths, Physics ya Chemistry — apni choice ka 1 complete PDF',
          'Last 10 yrs JEE Main + selected Advanced pattern questions',
          'MCQ + Integer-type questions with complete step solutions',
          'Clean dark-on-white print-ready PDF',
        ],
        en: [
          'Choose any 1 complete PDF: Maths, Physics, or Chemistry',
          '10-year JEE Main + core Advanced pattern questions',
          'MCQ and numerical-value items with full step solutions',
          'Clean, print-ready layout for mobile, tablet, or print',
        ],
      },
    },
    {
      id: 'complete',
      exam: 'jee',
      title: { hinglish: 'Complete JEE PCM Bank', en: 'Complete JEE PCM Bank' },
      subtitle: {
        hinglish: 'All 3 Subjects + Formula & Shortcut Sheets',
        en: 'All 3 Subjects + Formula & Shortcut Sheets',
      },
      price: 349,
      originalPrice: 799,
      badge: { hinglish: 'Most Chosen by Students', en: 'Most Chosen' },
      highlight: true,
      pagesLabel: '540+ Pages',
      questionsLabel: '2,600+ Qs',
      bestFor: { hinglish: 'Class 11, 12 & Droppers (Session 1 & 2)', en: 'Class 11, 12 & Droppers' },
      features: {
        hinglish: [
          'Complete Physics + Chemistry + Maths (PCM) PDFs',
          'Shift-wise AI repeat frequency tagging (2016–2025)',
          'Step-by-step solved numericals + common mistake alerts',
          'Bonus: JEE Formula Handbook & Organic Reagents PDF',
          'One-time payment — zero subscription, lifetime access',
        ],
        en: [
          'Complete Physics + Chemistry + Maths (PCM) PDF bundle',
          'Shift-wise repeat frequency tags (2016–2025)',
          'Detailed worked numericals + common trap warnings',
          'Bonus: JEE Formula Handbook & Organic Reagents PDF',
          'One-time payment — no subscription, keep forever',
        ],
      },
    },
    {
      id: 'combo',
      exam: 'both',
      title: { hinglish: 'JEE Main + Adv Revision Pack', en: 'JEE Main + Adv Revision Pack' },
      subtitle: {
        hinglish: 'PCM Bank + 10 Full Mock Tests & Error Tracker',
        en: 'PCM Bank + 10 Full Mock Tests & Error Tracker',
      },
      price: 499,
      originalPrice: 1199,
      badge: { hinglish: 'Best Value for Parents', en: 'Best Value' },
      pagesLabel: '700+ Pages',
      questionsLabel: '4,200+ Qs',
      bestFor: { hinglish: 'High-percentile attempt & final mock prep', en: 'High-percentile & mock revision' },
      features: {
        hinglish: [
          'Everything in Complete JEE PCM Bank (540+ pages)',
          '10 Full-Length JEE Main Pattern Mock PDFs + Solutions',
          'Selected JEE Advanced multi-concept pattern bridge set',
          '30-Day High-ROI Chapter Priority Tracker PDF',
          'Priority WhatsApp support for PDF & download help',
        ],
        en: [
          'Everything in Complete JEE PCM Bank (540+ pages)',
          '10 full-length JEE Main pattern mock PDFs + solutions',
          'Curated multi-concept bridge set for Advanced prep',
          '30-day high-ROI chapter priority tracker PDF',
          'Priority WhatsApp support for delivery & queries',
        ],
      },
    },
  ],
};

export const FAQS: FaqItem[] = [
  {
    id: 'paper-leak',
    audience: 'parents',
    q: {
      hinglish: 'Kya ye koi "paper leak" ya fake guarantee wala guess paper hai?',
      en: 'Is this a "paper leak" or a fake guaranteed guess paper?',
    },
    a: {
      hinglish:
        'Bilkul nahi. QWB kisi paper leak ya fixed question ki guarantee ka daawa nahi karta. Hamara AI model pichle 10 saal (2016–2025) ke official public NEET aur JEE papers ko study karke batata hai ki kaunse concepts, formulas aur question types baar-baar repeat hote hain — taaki bacha smart aur focused revision kar sake.',
      en: 'No. QWB does not claim leaked papers or guaranteed exact exam questions. Our AI model analyzes 10 years (2016–2025) of official past NEET and JEE papers to surface repeating concepts, formulas, and question patterns so students revise what matters most.',
    },
  },
  {
    id: 'delivery',
    audience: 'students',
    q: {
      hinglish: 'Payment ke baad PDF kaise aur kab milega?',
      en: 'How and when will I receive the PDF after paying?',
    },
    a: {
      hinglish:
        'Payment confirm hote hi aapko direct download link aur WhatsApp par PDF delivery mil jaati hai (usually 2–5 minutes ke andar). Agar kisi wajah se link open na ho, to hamare WhatsApp number +91 87979 03378 par message karo — real human team turant dobara bhej degi.',
      en: 'Once payment is confirmed, your PDF bundle is shared via direct download link and WhatsApp (typically within 2–5 minutes). If any link fails, message our WhatsApp support at +91 87979 03378 and our team will re-send it immediately.',
    },
  },
  {
    id: 'hidden-fee',
    audience: 'parents',
    q: {
      hinglish: 'Kya koi monthly subscription ya auto-debit charge hai?',
      en: 'Is there any monthly subscription or recurring auto-debit?',
    },
    a: {
      hinglish:
        'Nahi. Ye 100% one-time payment hai (₹149, ₹349, ya ₹499). Koi app login mandate nahi, koi auto-renewal nahi, aur koi extra GST ya hidden fee checkout par nahi judti.',
      en: 'No. Every plan is a single one-time payment (₹149, ₹349, or ₹499). There is no auto-debit, no recurring subscription, and no hidden fees added at checkout.',
    },
  },
  {
    id: 'sample-first',
    audience: 'students',
    q: {
      hinglish: 'Kya main kharidne se pehle quality check kar sakta hoon?',
      en: 'Can I check the question quality before purchasing?',
    },
    a: {
      hinglish:
        'Haan! Is page par "Sample PDF Dekho" button click karke tum Physics, Chemistry, Biology aur Maths ke real format wale questions, year-tags aur step-by-step NCERT solutions free mein dekh aur print kar sakte ho. Pasand aaye tabhi order karo.',
      en: 'Yes. Tap "Preview Free Sample" anywhere on this page to inspect formatted Physics, Chemistry, Biology, and Maths questions with year tags and step-by-step NCERT solutions before buying.',
    },
  },
  {
    id: 'print-mobile',
    audience: 'students',
    q: {
      hinglish: 'Kya PDF phone pe clearly padh sakte hain aur print bhi nikalwa sakte hain?',
      en: 'Can I read the PDFs on a budget phone and print them out?',
    },
    a: {
      hinglish:
        'Bilkul. Saare PDFs lightweight hain, white background aur sharp dark text ke saath banaye gaye hain (no annoying giant dark watermarks). Kisi bhi Android phone pe smooth khulte hain aur black-and-white photocopy/print mein ink kam lagti hai.',
      en: 'Yes. All PDFs are lightweight, crisp dark-on-white documents without disruptive heavy watermarks. They open smoothly on budget Android phones and print economically in black-and-white.',
    },
  },
  {
    id: 'support-refund',
    audience: 'parents',
    q: {
      hinglish: 'Agar wrong PDF mil jaye ya file na khule to kya hoga?',
      en: 'What if I receive the wrong subject or a file fails to open?',
    },
    a: {
      hinglish:
        'Agar payment deduct ho gaya aur 30 minute ke andar PDF nahi mili, ya wrong exam/subject receive ho gaya, to hum turant replace karte hain ya WhatsApp verification ke baad full refund initiate karte hain. Aapka paisa safe hai.',
      en: 'If payment succeeds and you do not receive your PDF within 30 minutes—or receive the wrong exam/subject—we immediately send the correct file or issue a full refund after quick WhatsApp verification.',
    },
  },
];

export const COPY = {
  hinglish: {
    nav: {
      how: 'Kaise Bana',
      topics: 'Top Chapters',
      sample: 'Free Sample',
      parents: 'Parents Guide',
      pricing: 'Pricing',
      faq: 'FAQ',
      help: 'WhatsApp Help',
    },
    hero: {
      eyebrow: 'NEET UG & JEE Main · 10-Year Pattern Bank',
      titleLine1: 'Pichle 10 saal ke papers se',
      titleAccent: 'baar-baar aane wale',
      titleLine2: 'sahi questions — clean PDF mein.',
      subtitle:
        'Humne apna AI model 2016–2025 ke official NEET aur JEE questions par train kiya hai — taaki tum 2,000-page ki moti books mein confuse na ho. Seedha high-repeat topics, solved step-by-step answers, aur NCERT line tags.',
      disclaimer:
        'Koi paper leak ya fake guarantee nahi — pure 10-year official exam pattern analysis.',
      ctaPrimary: 'Free Sample PDF Dekho',
      ctaSecondary: 'Full PDF Bank Dekho — ₹349',
      parentQuickLink: 'Parents: Payment & Trust Details yahan padhein →',
      statLine: 'Instant PDF · One-time UPI · No subscription',
    },
    trustStrip: [
      { value: '2016–2025', label: '10 yrs official papers analyzed' },
      { value: 'NCERT', label: 'Line-mapped solved answers' },
      { value: '₹149 se', label: 'One-time · Zero auto-debit' },
      { value: 'Print-Ready', label: 'Clean phone & A4 PDF format' },
    ],
    method: {
      eyebrow: 'Transparent Process',
      title: 'Ye "Random Guess" nahi hai. Dekho PDF actually kaise bana hai.',
      subtitle:
        'Indian students aur parents ko "70% guarantee" wale Telegram scammers ne bahut pareshan kiya hai. Isliye hum pehle process dikhate hain.',
      steps: [
        {
          num: '01',
          title: '10 Years Official Data',
          desc: 'NEET UG (2016–2025) aur JEE Main shifts ke sabhi official questions ko chapter aur sub-topic wise digitize kiya gaya.',
        },
        {
          num: '02',
          title: 'AI Pattern Clustering',
          desc: 'Hamara trained model har saal repeat hone wale concepts, numerical templates aur statement traps ko frequency score deta hai.',
        },
        {
          num: '03',
          title: 'Human Answer Verification',
          desc: 'Sirf AI pe chhodna risky hota hai — isliye har question ka solution NCERT page aur step-by-step logic ke saath verify kiya gaya.',
        },
        {
          num: '04',
          title: 'Clean, Print-Ready PDF',
          desc: 'Heavy watermarks ya blurry scans nahi. Budget Android phone pe fast khule aur saste B&W print mein crystal clear aaye.',
        },
      ],
      isTitle: 'QWB Actually Kya Hai',
      isList: [
        '10-year official PYQ pattern pe based focused revision bank',
        'Har question ke saath year-tag, trap alert & NCERT reference',
        'Ek transparent website + real WhatsApp support (+91 87979 03378)',
        'Sample dekho, satisfy ho jao, tabhi ₹149/₹349 pay karo',
      ],
      notTitle: 'QWB Kya NAHI Hai',
      notList: [
        'Koi "leaked paper" ya illegal exam material nahi',
        'Koi fake "100% same question aayega" wala jhootha claim nahi',
        'Koi monthly app subscription ya hidden auto-debit nahi',
        'Koi spam calls ya fake countdown timer pressure nahi',
      ],
    },
    explorer: {
      eyebrow: '10-Year Pattern Insights',
      title: 'Kaunse chapters se sabse zyada repeat questions aate hain?',
      subtitle:
        'NEET ya JEE choose karo aur apni subject ki real pattern summary dekho. Yehi exact priority order hamare PDFs ke andar milta hai.',
      note: 'Indicative distribution based on 2016–2025 official paper trend analysis.',
      cols: {
        chapter: 'Chapter & Unit',
        repeat: 'Repeat Rate',
        weight: 'Pattern Weight',
        qs: 'In QWB PDF',
      },
      cta: 'Sample Questions Preview Karo',
    },
    sample: {
      eyebrow: 'Try Before You Pay',
      title: 'Pehle actual question & solution quality dekho — bilkul free.',
      subtitle:
        'Online PDF kharidne se pehle dar lagna normal hai. Neeche real QWB format ke 4 questions hain — solution khol kar khud check karo.',
      revealBtn: 'Step-by-Step Solution Dekho',
      hideBtn: 'Solution Hide Karo',
      openModalBtn: 'Full Printable Sample PDF Open Karo',
    },
    parents: {
      eyebrow: 'For Parents & Guardians',
      title: 'Parents ke liye: Har rupee ka clear value, zero tension.',
      subtitle:
        'Aajkal bache online coaching aur PDFs pe confuse ho jaate hain. QWB ko aise design kiya hai ki parents bhi 2 minute mein samajh sakein ki paisa kis cheez ka hai.',
      pillars: [
        {
          title: 'Single One-Time Payment',
          desc: 'Sirf ₹149–₹499 ek baar. Koi ₹40,000 course lock-in nahi, koi monthly EMI ya hidden GST surprise nahi.',
        },
        {
          title: 'Time Bachata Hai, Confusion Nahi',
          desc: 'Bacha 5 alag-alag bulky books ghumane ki jagah pehle high-repeat topics master karta hai — revision fast aur focused hota hai.',
        },
        {
          title: 'Honest Academic Claims',
          desc: 'Hum "paper leak" ya "guaranteed AIR" jaisa jhooth nahi bolte. Ye strict syllabus-aligned PYQ pattern practice hai.',
        },
        {
          title: 'Real Human Support on WhatsApp',
          desc: 'Payment se pehle ya baad mein koi bhi sawaal ho — seedha +91 87979 03378 par WhatsApp karke baat kar sakte hain.',
        },
      ],
      tableTitle: 'Clear Comparison: Aapka Paisa Kahan Safe Hai?',
      askBtn: 'Parent Query? WhatsApp pe Poochein',
    },
    pricing: {
      eyebrow: 'Transparent Pricing',
      title: 'Seedha, honest one-time pricing. Koi hidden charge nahi.',
      subtitle:
        'Pehle ₹149 ka 1 subject try karna ho ya complete PCB/PCM bundle lena ho — apni zaroorat ke hisaab se choose karo.',
      selectSubjectLabel: 'Single Subject PDF ke liye subject chuno:',
      oneTime: 'One-time payment · No subscription',
      buyBtn: 'Order Now — UPI / Cards',
      sampleBtn: 'Pehle Free Sample Dekho',
      safeLine: 'Instant PDF delivery via link & WhatsApp · Support: +91 87979 03378',
    },
    faq: {
      eyebrow: 'Clear Answers',
      title: 'Aam sawaal (Students & Parents dono ke liye)',
      allTab: 'All Questions',
      parentsTab: 'Parents Ke Liye',
      studentsTab: 'Students Ke Liye',
    },
  },
  en: {
    nav: {
      how: 'How It Works',
      topics: 'Top Chapters',
      sample: 'Free Sample',
      parents: 'For Parents',
      pricing: 'Pricing',
      faq: 'FAQ',
      help: 'WhatsApp Help',
    },
    hero: {
      eyebrow: 'NEET UG & JEE Main · 10-Year Pattern Bank',
      titleLine1: 'The most repeated',
      titleAccent: 'NEET & JEE question patterns',
      titleLine2: '— built into clean PDFs.',
      subtitle:
        'We trained our AI model on 10 years (2016–2025) of official NEET and JEE papers to identify which topics and question styles keep coming back. Every PDF is NCERT-mapped and solved step by step.',
      disclaimer:
        'Not a paper leak or fake guarantee — honest 10-year official exam pattern analysis.',
      ctaPrimary: 'Preview Free Sample PDF',
      ctaSecondary: 'View Full PDF Bank — ₹349',
      parentQuickLink: 'Parents: Read our transparency & payment guide →',
      statLine: 'Instant PDF · One-time UPI · No subscription',
    },
    trustStrip: [
      { value: '2016–2025', label: '10 yrs official papers analyzed' },
      { value: 'NCERT', label: 'Line-mapped solved answers' },
      { value: 'From ₹149', label: 'One-time · Zero auto-debit' },
      { value: 'Print-Ready', label: 'Clean phone & A4 PDF format' },
    ],
    method: {
      eyebrow: 'Transparent Process',
      title: 'Not random guesses. See exactly how the question bank is built.',
      subtitle:
        'Students and parents are rightly skeptical of "70% guaranteed" PDF sellers on Telegram. So we explain our full workflow upfront.',
      steps: [
        {
          num: '01',
          title: '10 Years Official Data',
          desc: 'Official NEET UG (2016–2025) and JEE Main shift papers structured by chapter, unit, and concept.',
        },
        {
          num: '02',
          title: 'AI Pattern Clustering',
          desc: 'Our trained model ranks recurring concepts, numerical templates, and common distractor traps by repeat frequency.',
        },
        {
          num: '03',
          title: 'Human Answer Verification',
          desc: 'We never ship unverified AI answers — every solution is checked step by step with exact NCERT page references.',
        },
        {
          num: '04',
          title: 'Clean, Print-Ready PDF',
          desc: 'No heavy blocking watermarks or blurry scans. Opens smoothly on budget Android phones and prints crisply in B&W.',
        },
      ],
      isTitle: 'What QWB Is',
      isList: [
        'A focused revision bank built from 10-year official PYQ patterns',
        'Every question tagged with repeat years, trap notes & NCERT refs',
        'Transparent website + direct WhatsApp support (+91 87979 03378)',
        'Inspect free sample pages first — pay only if you like the quality',
      ],
      notTitle: 'What QWB Is NOT',
      notList: [
        'Not a "leaked paper" or unauthorized exam claim',
        'Not a fake "100% exact question guarantee" promise',
        'Not a recurring subscription or hidden auto-debit trap',
        'No fake countdown timers or aggressive sales calls',
      ],
    },
    explorer: {
      eyebrow: '10-Year Pattern Insights',
      title: 'Which chapters repeat the most across NEET & JEE?',
      subtitle:
        'Select your exam and subject to view the high-yield chapter breakdown. Our PDF question banks follow this exact priority order.',
      note: 'Indicative distribution based on 2016–2025 official paper trend analysis.',
      cols: {
        chapter: 'Chapter & Unit',
        repeat: 'Repeat Rate',
        weight: 'Pattern Weight',
        qs: 'In QWB PDF',
      },
      cta: 'Preview Sample Questions',
    },
    sample: {
      eyebrow: 'Try Before You Pay',
      title: 'Check the exact question & solution quality — free.',
      subtitle:
        'Being cautious about buying PDFs online is smart. Inspect 4 real-format QWB questions below and toggle the step-by-step solutions.',
      revealBtn: 'Show Step-by-Step Solution',
      hideBtn: 'Hide Solution',
      openModalBtn: 'Open Printable Sample PDF Viewer',
    },
    parents: {
      eyebrow: 'For Parents & Guardians',
      title: 'Built for peace of mind: clear value, zero surprises.',
      subtitle:
        'Parents often pay for study materials. QWB lays out exactly what your child receives, how much it costs, and how to reach a real person.',
      pillars: [
        {
          title: 'Single One-Time Payment',
          desc: 'Just ₹149–₹499 once. No ₹40,000 course lock-in, no monthly EMI, and no surprise GST added later.',
        },
        {
          title: 'Focused Revision, Less Burnout',
          desc: 'Instead of drowning in 5 bulky reference books, students master repeating high-yield concepts first.',
        },
        {
          title: 'Honest Academic Positioning',
          desc: 'No "paper leak" claims or fabricated AIR promises. Pure syllabus-aligned PYQ pattern practice.',
        },
        {
          title: 'Direct WhatsApp Support',
          desc: 'Questions before or after paying? Message +91 87979 03378 anytime and speak with a real team member.',
        },
      ],
      tableTitle: 'Honest Comparison: How QWB Fits In',
      askBtn: 'Parent Question? Ask on WhatsApp',
    },
    pricing: {
      eyebrow: 'Transparent Pricing',
      title: 'Honest one-time pricing. No hidden charges.',
      subtitle:
        'Start small with a single ₹149 subject PDF or unlock the complete PCB/PCM pattern bank for the entire year.',
      selectSubjectLabel: 'Choose subject for the Single Subject PDF:',
      oneTime: 'One-time payment · No subscription',
      buyBtn: 'Order Now — UPI / Cards',
      sampleBtn: 'Preview Free Sample First',
      safeLine: 'Instant PDF delivery via link & WhatsApp · Support: +91 87979 03378',
    },
    faq: {
      eyebrow: 'Clear Answers',
      title: 'Frequently asked questions (Students & Parents)',
      allTab: 'All Questions',
      parentsTab: 'For Parents',
      studentsTab: 'For Students',
    },
  },
};
