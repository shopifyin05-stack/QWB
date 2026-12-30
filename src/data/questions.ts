import { ExamId, SubjectId } from './catalog';

export interface SampleQuestion {
  id: string;
  exam: ExamId;
  subject: SubjectId;
  subjectLabel: string;
  chapter: string;
  prompt: string;
  options: { key: 'A' | 'B' | 'C' | 'D'; text: string }[];
  correctKey: 'A' | 'B' | 'C' | 'D';
  solutionHeading: string;
  equationLines: (
    | { type: 'text'; value: string }
    | {
        type: 'frac';
        lhs: string;
        num: string;
        den: string;
        rhs?: string;
        highlight?: string;
      }
  )[];
  explanation: string;
}

export const SAMPLE_QUESTIONS: Record<ExamId, SampleQuestion[]> = {
  neet: [
    {
      id: 'neet-1',
      exam: 'neet',
      subject: 'physics',
      subjectLabel: 'Physics',
      chapter: 'Current electricity',
      prompt:
        'A 6 V battery is connected across a 3 Ω resistor. What current flows through it?',
      options: [
        { key: 'A', text: '0.5 A' },
        { key: 'B', text: '2 A' },
        { key: 'C', text: '3 A' },
        { key: 'D', text: '18 A' },
      ],
      correctKey: 'B',
      solutionHeading: 'Ohm’s law',
      equationLines: [
        { type: 'frac', lhs: 'I =', num: 'V', den: 'R' },
        { type: 'frac', lhs: 'I =', num: '6', den: '3', rhs: '=', highlight: '2 A' },
      ],
      explanation: 'Divide the voltage by the resistance to find the current.',
    },
    {
      id: 'neet-2',
      exam: 'neet',
      subject: 'biology',
      subjectLabel: 'Biology',
      chapter: 'Molecular basis of inheritance',
      prompt:
        'In the Lac operon of E. coli, which enzyme is coded by the structural gene “y”?',
      options: [
        { key: 'A', text: 'β-galactosidase' },
        { key: 'B', text: 'Permease' },
        { key: 'C', text: 'Transacetylase' },
        { key: 'D', text: 'Repressor protein' },
      ],
      correctKey: 'B',
      solutionHeading: 'Lac operon genes',
      equationLines: [
        { type: 'text', value: 'z → β-galactosidase' },
        { type: 'text', value: 'y → Permease · a → Transacetylase' },
      ],
      explanation:
        'Gene y codes for permease, increasing cell permeability to β-galactosides. The repressor is coded by the regulatory i gene.',
    },
    {
      id: 'neet-3',
      exam: 'neet',
      subject: 'physics',
      subjectLabel: 'Physics',
      chapter: 'Laws of motion',
      prompt:
        'A block of mass m slides down a smooth inclined plane of angle θ. What is its acceleration along the incline?',
      options: [
        { key: 'A', text: 'g sin θ' },
        { key: 'B', text: 'g cos θ' },
        { key: 'C', text: 'g tan θ' },
        { key: 'D', text: 'g' },
      ],
      correctKey: 'A',
      solutionHeading: 'Component of gravity',
      equationLines: [
        { type: 'text', value: 'F = mg sin θ' },
        { type: 'frac', lhs: 'a =', num: 'mg sin θ', den: 'm', rhs: '=', highlight: 'g sin θ' },
      ],
      explanation:
        'Because the surface is smooth (no friction), only the component of weight parallel to the incline drives acceleration.',
    },
    {
      id: 'neet-4',
      exam: 'neet',
      subject: 'chemistry',
      subjectLabel: 'Chemistry',
      chapter: 'Chemical kinetics',
      prompt:
        'For a first-order reaction with rate constant k = 0.693 min⁻¹, what is the half-life?',
      options: [
        { key: 'A', text: '0.5 min' },
        { key: 'B', text: '1 min' },
        { key: 'C', text: '2 min' },
        { key: 'D', text: '1.44 min' },
      ],
      correctKey: 'B',
      solutionHeading: 'First-order half-life',
      equationLines: [
        { type: 'frac', lhs: 't₁/₂ =', num: '0.693', den: 'k' },
        { type: 'frac', lhs: 't₁/₂ =', num: '0.693', den: '0.693', rhs: '=', highlight: '1 min' },
      ],
      explanation:
        'A first-order half-life does not depend on the initial reactant concentration.',
    },
    {
      id: 'neet-5',
      exam: 'neet',
      subject: 'biology',
      subjectLabel: 'Biology',
      chapter: 'Biotechnology',
      prompt:
        'Which enzyme is used in PCR because it stays stable at high temperatures during denaturation?',
      options: [
        { key: 'A', text: 'DNA ligase' },
        { key: 'B', text: 'Taq polymerase' },
        { key: 'C', text: 'EcoRI' },
        { key: 'D', text: 'RNase' },
      ],
      correctKey: 'B',
      solutionHeading: 'Thermostable enzyme',
      equationLines: [
        { type: 'text', value: 'Denaturation ≈ 94 °C' },
        { type: 'text', value: 'Source: Thermus aquaticus' },
      ],
      explanation:
        'Taq polymerase is isolated from a thermophilic bacterium, so it remains active through repeated heating cycles in PCR.',
    },
  ],
  jee: [
    {
      id: 'jee-1',
      exam: 'jee',
      subject: 'maths',
      subjectLabel: 'Maths',
      chapter: 'Linear equations',
      prompt: 'If 2x + 3 = 11, what is the value of x?',
      options: [
        { key: 'A', text: '2' },
        { key: 'B', text: '3' },
        { key: 'C', text: '4' },
        { key: 'D', text: '5' },
      ],
      correctKey: 'C',
      solutionHeading: 'Isolate the variable',
      equationLines: [
        { type: 'text', value: '2x + 3 = 11  ⇒  2x = 8' },
        { type: 'frac', lhs: 'x =', num: '8', den: '2', rhs: '=', highlight: '4' },
      ],
      explanation: 'Subtract 3 from both sides, then divide the remaining value by 2.',
    },
    {
      id: 'jee-2',
      exam: 'jee',
      subject: 'physics',
      subjectLabel: 'Physics',
      chapter: 'Current electricity',
      prompt:
        'Two resistors of R each in series are connected in parallel with a 2R resistor. What is the equivalent resistance?',
      options: [
        { key: 'A', text: 'R / 2' },
        { key: 'B', text: 'R' },
        { key: 'C', text: '2R' },
        { key: 'D', text: '3R' },
      ],
      correctKey: 'B',
      solutionHeading: 'Series then parallel',
      equationLines: [
        { type: 'text', value: 'R₁ = R + R = 2R' },
        { type: 'frac', lhs: 'Rₑq =', num: '2R × 2R', den: '2R + 2R', rhs: '=', highlight: 'R' },
      ],
      explanation:
        'Combine the two series resistors first to get 2R, then take the parallel equivalent of two equal 2R branches.',
    },
    {
      id: 'jee-3',
      exam: 'jee',
      subject: 'maths',
      subjectLabel: 'Maths',
      chapter: 'Matrices & determinants',
      prompt: 'If A is a square matrix of order 3 with |A| = 4, what is |2 · adj(A)|?',
      options: [
        { key: 'A', text: '32' },
        { key: 'B', text: '64' },
        { key: 'C', text: '128' },
        { key: 'D', text: '256' },
      ],
      correctKey: 'C',
      solutionHeading: 'Adjoint identity',
      equationLines: [
        { type: 'text', value: '|2 · adj(A)| = 2³ · |A|³⁻¹' },
        { type: 'text', value: '= 8 × 4² = 8 × 16 = 128' },
      ],
      explanation:
        'Remember to raise the scalar 2 to the matrix order (n = 3) before multiplying by |adj(A)| = |A|².',
    },
    {
      id: 'jee-4',
      exam: 'jee',
      subject: 'chemistry',
      subjectLabel: 'Chemistry',
      chapter: 'Coordination compounds',
      prompt:
        'Which complex shows the maximum spin-only magnetic moment among the following?',
      options: [
        { key: 'A', text: '[Fe(CN)₆]³⁻' },
        { key: 'B', text: '[Fe(H₂O)₆]³⁺' },
        { key: 'C', text: '[Co(NH₃)₆]³⁺' },
        { key: 'D', text: '[Ni(CN)₄]²⁻' },
      ],
      correctKey: 'B',
      solutionHeading: 'Unpaired electrons',
      equationLines: [
        { type: 'text', value: 'μ = √[n(n + 2)] BM' },
        { type: 'text', value: 'High-spin d⁵: n = 5 ⇒ 5.92 BM' },
      ],
      explanation:
        'H₂O is a weak-field ligand, so Fe³⁺ (3d⁵) stays high-spin with 5 unpaired electrons—the highest count here.',
    },
    {
      id: 'jee-5',
      exam: 'jee',
      subject: 'physics',
      subjectLabel: 'Physics',
      chapter: 'Dual nature of matter',
      prompt:
        'An α-particle and a proton accelerate through the same potential difference V. Find λ_α : λ_p.',
      options: [
        { key: 'A', text: '1 : 2√2' },
        { key: 'B', text: '2√2 : 1' },
        { key: 'C', text: '1 : 4' },
        { key: 'D', text: '1 : 2' },
      ],
      correctKey: 'A',
      solutionHeading: 'de Broglie wavelength',
      equationLines: [
        { type: 'frac', lhs: 'λ =', num: 'h', den: '√(2mqV)' },
        { type: 'frac', lhs: 'λ_α / λ_p =', num: '1', den: '√(4 × 2)', rhs: '=', highlight: '1 : 2√2' },
      ],
      explanation:
        'An α-particle has 4× the mass and 2× the charge of a proton, giving a factor of √8 = 2√2 in the denominator.',
    },
  ],
};
