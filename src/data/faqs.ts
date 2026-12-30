export interface FaqEntry {
  id: string;
  q: string;
  a: string;
  defaultOpen?: boolean;
}

export const HOME_FAQS: FaqEntry[] = [
  {
    id: 'appear',
    q: 'Will these questions appear in my exam?',
    a: 'No one can guarantee that. QWB helps you practise recurring concepts from past papers.',
    defaultOpen: true,
  },
  {
    id: 'ai-generated',
    q: 'How are QWB questions and solutions prepared?',
    a: 'QWB uses AI-assisted tools to analyse past-paper trends and organise practice questions and step-by-step worked solutions. Because automated tools can occasionally make mistakes, we recommend trying the free sample first and cross-checking key formulas with official NCERT textbooks.',
  },
  {
    id: 'refund-policy',
    q: 'What is the refund policy for digital PDFs?',
    a: 'Because QWB packs are instant-access digital PDFs, completed purchases are final once unlocked in My library. For details — including support for duplicate bank debits or technical access issues within 7 days — please see our Policy page.',
  },
  {
    id: 'one-time',
    q: 'Is this a one-time payment?',
    a: 'Yes. Pay once for any exam or subject pack with no subscription or auto-renewal. Download and print your PDF as many times as you need.',
  },
  {
    id: 'access-pdf',
    q: 'How do I access my PDF?',
    a: 'Sign in with the email used at checkout using a 6-digit verification code. Your purchased packs stay ready to open or download anytime in My library.',
  },
  {
    id: 'print',
    q: 'Can I read on my phone and also print in black & white?',
    a: 'Yes. Every question bank is formatted as a clean, high-contrast digital PDF that reads comfortably on mobile screens, tablets, laptops, and printed A4 sheets.',
  },
];

export const PACK_FAQS: FaqEntry[] = [
  {
    id: 'pack-solutions',
    q: 'Are step-by-step solutions included inside the PDF?',
    a: 'Yes. Every question includes an AI-assisted worked solution with formulas, units, and concept notes so you can review mistakes immediately. Cross-check key exam concepts with official NCERT textbooks.',
    defaultOpen: true,
  },
  {
    id: 'pack-policy',
    q: 'How is this pack created and what is the policy?',
    a: 'QWB packs are prepared with AI-assisted tools to highlight recurring past-paper concepts. Please review our Policy page before checkout for full details on content methodology and digital PDF purchases.',
  },
  {
    id: 'pack-expiry',
    q: 'Does my library access ever expire?',
    a: 'No. Your purchase is a one-time payment. Sign in with your delivery email anytime to reopen or re-download your edition from My library.',
  },
  {
    id: 'pack-updates',
    q: 'Is QWB affiliated with NTA or official exam bodies?',
    a: 'No. QWB provides independent practice material structured around publicly available past paper trends and NCERT concepts.',
  },
];

export type RecoveryStateKey =
  | 'email-expired'
  | 'payment-pending'
  | 'payment-failed'
  | 'already-purchased'
  | 'empty-library'
  | 'download-interrupted';

export interface RecoveryStateInfo {
  key: RecoveryStateKey;
  eyebrow: string;
  title: string;
  body: string;
  ctaLabel: string;
  bgClass: string;
  eyebrowColor: string;
  ctaColor: string;
}

export const RECOVERY_STATES: Record<RecoveryStateKey, RecoveryStateInfo> = {
  'email-expired': {
    key: 'email-expired',
    eyebrow: 'EMAIL VERIFICATION',
    title: 'That code has expired.',
    body: 'Request a new code for the same email, or change the address and keep your selected pack.',
    ctaLabel: 'Resend code',
    bgClass: 'bg-[#E8F0FF]',
    eyebrowColor: 'text-[#0B40F1]',
    ctaColor: 'text-[#0B40F1]',
  },
  'payment-pending': {
    key: 'payment-pending',
    eyebrow: 'PAYMENT PENDING',
    title: 'We’re checking your payment.',
    body: 'Please wait before paying again. You can check this order in My library while we confirm it.',
    ctaLabel: 'Check order status',
    bgClass: 'bg-[#FFF5D6]',
    eyebrowColor: 'text-[#875800]',
    ctaColor: 'text-[#875800]',
  },
  'payment-failed': {
    key: 'payment-failed',
    eyebrow: 'PAYMENT FAILED',
    title: 'Payment could not be completed.',
    body: 'If money left your account, contact support with your order reference before trying again.',
    ctaLabel: 'Return to checkout',
    bgClass: 'bg-[#FFF1EF]',
    eyebrowColor: 'text-[#9F1E1E]',
    ctaColor: 'text-[#9F1E1E]',
  },
  'already-purchased': {
    key: 'already-purchased',
    eyebrow: 'ALREADY PURCHASED',
    title: 'This pack is in your library.',
    body: 'You already own this edition. Open the PDF or download it again from your library.',
    ctaLabel: 'Open My library',
    bgClass: 'bg-[#DDF9F2]',
    eyebrowColor: 'text-[#007665]',
    ctaColor: 'text-[#007665]',
  },
  'empty-library': {
    key: 'empty-library',
    eyebrow: 'EMPTY LIBRARY',
    title: 'No packs here yet.',
    body: 'If you already paid, check that you signed in with the email shown on your receipt.',
    ctaLabel: 'Check sign-in email',
    bgClass: 'bg-[#E8F0FF]',
    eyebrowColor: 'text-[#0B40F1]',
    ctaColor: 'text-[#0B40F1]',
  },
  'download-interrupted': {
    key: 'download-interrupted',
    eyebrow: 'DOWNLOAD INTERRUPTED',
    title: 'Your pack is still available.',
    body: 'Reconnect and open the pack again. If the problem continues, contact support from My library.',
    ctaLabel: 'Return to My library',
    bgClass: 'bg-[#E8F0FF]',
    eyebrowColor: 'text-[#0B40F1]',
    ctaColor: 'text-[#0B40F1]',
  },
};
