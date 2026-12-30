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
    q: 'Are these questions and solutions created using AI?',
    a: 'Yes. We are transparent about it: QWB uses Artificial Intelligence (AI) tools to analyse past-paper trends and generate, structure, and explain our practice questions and worked solutions. Because AI can occasionally make errors, please try the free sample first and always cross-check key formulas and facts against official NCERT textbooks and exam notices.',
  },
  {
    id: 'refund-policy',
    q: 'Can I get a return or refund after buying?',
    a: 'No. Because QWB packs are instant-access digital PDFs that cannot be returned once unlocked, all completed sales are strictly final — no returns, refunds, cancellations, or exchanges. Only verifiable technical payment failures (such as a duplicate bank debit without access) are reviewed by our support desk within 7 days.',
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
    a: 'Yes. Every single question includes an AI-assisted worked solution with formulas, units, and concept notes so you can review mistakes immediately. Always verify critical exam concepts with official NCERT textbooks.',
    defaultOpen: true,
  },
  {
    id: 'pack-ai',
    q: 'Is this pack made with AI?',
    a: 'Yes. QWB explicitly discloses that questions, topic frequency tags, and worked solutions are compiled and generated with the assistance of Artificial Intelligence. Errors are possible — please try the free sample before purchasing.',
  },
  {
    id: 'pack-refund',
    q: 'Do you accept returns or refunds?',
    a: 'No. Digital PDF packs are final sale with strictly no returns, no refunds, no cancellations, and no exchanges once unlocked. Read our full Refund Policy before paying.',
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
