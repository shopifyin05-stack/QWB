import {
  SUPPORT_EMAIL,
  SUPPORT_HOURS,
  SUPPORT_WHATSAPP_DISPLAY,
} from './catalog';

export type PolicySectionId =
  | 'ai'
  | 'refund'
  | 'terms'
  | 'privacy'
  | 'grievance'
  | 'about';

export const LEGAL_EFFECTIVE_DATE = '30 December 2026';
export const LEGAL_BRAND_NAME = 'QWB — Question Wala Banks';
export const LEGAL_OPERATOR_REF = 'QWB (Question Wala Banks) ("QWB", "we", "us", "our")';

export interface PolicyClause {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  callout?: {
    tone: 'warning' | 'info' | 'danger' | 'neutral';
    title: string;
    body: string;
  };
}

export interface PolicySection {
  id: PolicySectionId;
  shortLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  summaryPoints: string[];
  clauses: PolicyClause[];
}

export const POLICY_QUICK_HIGHLIGHTS = [
  {
    id: 'ai' as PolicySectionId,
    badge: 'AI-ASSISTED',
    title: 'Created using AI tools',
    body: 'Questions, topic trends, explanations & worked solutions are generated and structured using Artificial Intelligence. Errors are possible — always cross-check with NCERT and official sources.',
    tone: 'info' as const,
  },
  {
    id: 'refund' as PolicySectionId,
    badge: 'FINAL SALE',
    title: 'No returns or refunds',
    body: 'All digital PDF packs are final sale. Once ordered and made available in your library, there are no returns, refunds, cancellations, or exchanges for any reason.',
    tone: 'danger' as const,
  },
  {
    id: 'terms' as PolicySectionId,
    badge: 'AS-IS PRACTICE',
    title: 'No exam or score guarantee',
    body: 'Past-paper frequency analysis is educational only. No question bank can predict future exam papers, ranks, cut-offs, or selections. Liability is capped to the pack price paid.',
    tone: 'warning' as const,
  },
  {
    id: 'about' as PolicySectionId,
    badge: 'INDEPENDENT',
    title: 'Zero NTA affiliation',
    body: 'QWB is an independent practice platform with no affiliation, endorsement, or approval from NTA, NMC, IITs, CBSE, NCERT, or any government or exam authority.',
    tone: 'neutral' as const,
  },
];

export const POLICY_SECTIONS: PolicySection[] = [
  {
    id: 'ai',
    shortLabel: 'AI Disclosure',
    eyebrow: 'MANDATORY DISCLOSURE',
    title: 'AI-Generated Content Disclosure & Disclaimer',
    subtitle:
      'Transparency about how QWB builds question banks, topic groupings, explanations, and worked solutions.',
    summaryPoints: [
      'Artificial Intelligence (AI) models and automated pipelines assist in generating, paraphrasing, organising, classifying, and solving QWB content.',
      'AI-generated educational material can contain factual errors, outdated syllabus references, calculation mistakes, formatting glitches, or hallucinated steps.',
      'You are solely responsible for independently verifying concepts, answers, formulas, and exam rules against official NCERT textbooks and official exam notices.',
    ],
    clauses: [
      {
        id: 'ai-1',
        heading: '1. Explicit Disclosure of Artificial Intelligence Use',
        paragraphs: [
          'By browsing, trying a free sample, registering, or purchasing any digital pack from QWB — Question Wala Banks, you acknowledge and agree that our study materials — including but not limited to practice questions, distractors/options, answer keys, step-by-step worked solutions, chapter-frequency labels, summaries, diagrams, formulas, and PDF layouts — are generated, compiled, edited, formatted, and/or assisted by Artificial Intelligence (AI) systems and automated software tools.',
          'QWB is NOT a human-authored textbook publisher, coaching institute, faculty board, or official exam-preparation body. Content is NOT individually certified or guaranteed error-free by subject-matter examiners, medical professionals, engineers, or government authorities.',
        ],
        callout: {
          tone: 'warning',
          title: 'Please read before purchasing',
          body: 'Because AI models are probabilistic by nature, they may occasionally produce plausible-sounding but incorrect numerical calculations, wrong option keys, typographical errors, or outdated syllabus statements. Please try the Free Sample before purchasing any pack.',
        },
      },
      {
        id: 'ai-2',
        heading: '2. Nature of “10 Years of Past Papers” & Frequency Tags',
        paragraphs: [
          'References to “10 years of past papers”, “recurring topics”, or frequency indicators (for example, “10/10 yrs”) reflect automated/AI-assisted pattern analysis of publicly discussed syllabus themes and historical exam trends. They are indicative study-planning aids only.',
          'QWB does not claim to distribute leaked papers, confidential exam items, proprietary copyrighted answer keys, or exact reproductions of future examination questions. No statistical trend or AI output can predict what will appear in any upcoming NEET UG, JEE Main, or other competitive examination.',
        ],
      },
      {
        id: 'ai-3',
        heading: '3. Independent Verification Obligation',
        paragraphs: [
          'All QWB PDFs and interactive samples are provided strictly as supplementary self-practice aids. Before relying on any formula, biochemical pathway, organic reaction, physical constant, unit, or legal/academic rule in an examination or real-world application, you agree to independently cross-verify it against:',
        ],
        bullets: [
          'Current official NCERT textbooks and official errata/rationalised syllabus notifications;',
          'Official Information Bulletins, syllabus documents, and notices issued by the National Testing Agency (NTA), National Medical Commission (NMC), Joint Admission Board, or relevant conducting body;',
          'Qualified school teachers, tutors, or standard peer-reviewed reference textbooks.',
        ],
      },
      {
        id: 'ai-4',
        heading: '4. No Professional, Medical, Engineering, or Career Advice',
        paragraphs: [
          'Nothing published on QWB constitutes certified academic counselling, admissions advice, medical advice, scientific instruction, or professional guidance. Relying exclusively on AI-generated practice material for exam preparation is solely at the user’s and/or parent/guardian’s own discretion and risk.',
        ],
      },
      {
        id: 'ai-5',
        heading: '5. Errata & Continuous Improvement',
        paragraphs: [
          `If you spot an apparent mathematical, scientific, conceptual, or typographical error in any QWB sample or PDF, please email ${SUPPORT_EMAIL} or message ${SUPPORT_WHATSAPP_DISPLAY} with the pack name, question number, and a brief note. We may review and update digital editions at our discretion, without creating any obligation for refunds, damages, or guaranteed turnaround times.`,
        ],
      },
      {
        id: 'ai-6',
        heading: '6. AI Intellectual Property & Third-Party Material',
        paragraphs: [
          'AI systems are prompted to create original educational practice formulations and explanations aligned with standard scientific laws and publicly defined curricula. Scientific facts, formulas, and standard principles are not proprietary to any publisher. If any rights holder believes a specific item inadvertently infringes their copyright, please notify us under our Notice-and-Takedown procedure in the Grievance Redressal section so we can promptly review and remove or replace the item.',
        ],
      },
    ],
  },
  {
    id: 'refund',
    shortLabel: 'No Refund Policy',
    eyebrow: 'ALL SALES FINAL',
    title: 'No Return, No Refund & No Cancellation Policy',
    subtitle:
      'Clear, upfront policy governing purchases of instant-access digital PDF question banks.',
    summaryPoints: [
      'Digital PDF question banks cannot be “returned” once made available or downloaded. All completed purchases are strictly FINAL.',
      'No refunds, returns, cancellations, chargeback reversals, or pack exchanges are offered for change of mind, exam changes, dissatisfaction with AI content, or accidental choice.',
      'Mandatory statutory remedies under applicable Indian law are respected solely for verifiable technical non-delivery or duplicate payment debit without access.',
    ],
    clauses: [
      {
        id: 'ref-1',
        heading: '1. Strictly Final Digital Sales (No Returns, No Refunds)',
        paragraphs: [
          'All products sold on QWB are intangible, electronically delivered digital PDF files and online library access. Unlike physical merchandise, digital files cannot be returned, recovered, or revoked once unlocked or downloaded.',
          'Accordingly, to the fullest extent permitted under applicable Indian law, ALL SALES ARE FINAL. Once payment is confirmed and your digital pack is unlocked in “My library” (or delivered to your verified email), NO RETURNS, NO REFUNDS, NO CANCELLATIONS, and NO EXCHANGES will be issued under any circumstances.',
        ],
        callout: {
          tone: 'danger',
          title: 'Strict No-Refund, No-Return Policy',
          body: 'Do not complete payment unless you have reviewed the pack description, tried the Free Sample, read our AI-Generated Content Disclosure, and confirmed the correct exam (NEET UG vs. JEE Main) and subject pack. Clicking “Pay” requires explicit acknowledgement of this policy.',
        },
      },
      {
        id: 'ref-2',
        heading: '2. Situations Explicitly NOT Eligible for Refunds or Returns',
        paragraphs: [
          'For complete clarity, refunds, partial refunds, store credits, returns, or exchanges will NOT be granted for any of the following:',
        ],
        bullets: [
          'Change of mind, lack of time to study, or deciding not to appear for the exam after purchase;',
          'Selecting the wrong exam pack, subject pack, or email address during checkout (email typo corrections for library access may be assisted manually at our discretion upon payment proof);',
          'Dissatisfaction with AI-generated style, difficulty level, depth, layout, question phrasing, or occasional typos/errors disclosed in our AI Disclosure;',
          'Postponement, rescheduling, syllabus revision, pattern change, or cancellation of NEET UG, JEE Main, or any examination by NTA or any authority;',
          'Perceived similarity to textbooks/standard formulas, exam results, lower scores, or questions not appearing in the actual exam;',
          'Device, PDF reader, operating system, printer, ink, paper, or internet connectivity limitations on the buyer’s side;',
          'Forgetting that you had already purchased the same pack on a different email address (please check My library before paying again);',
          'Partial use, non-use, or failure to download the PDF after access was provided in My library.',
        ],
      },
      {
        id: 'ref-3',
        heading: '3. Try Before You Buy',
        paragraphs: [
          'We strongly encourage every student and parent to test our free interactive sample page and preview the sample question/solution page thumbnails on each pack page before paying. This ensures you are comfortable with our AI-assisted format, English language, difficulty, and digital PDF layout.',
        ],
      },
      {
        id: 'ref-4',
        heading: '4. Verifiable Technical Non-Delivery & Duplicate Bank Debits',
        paragraphs: [
          'Nothing in this policy restricts any non-waivable statutory right available to consumers under Indian law (including the Consumer Protection Act, 2019). If — and only if — a verified technical payment issue occurs:',
        ],
        bullets: [
          'Duplicate Debit: Money was successfully debited more than once by the payment gateway for the exact same single order (identical pack and order session), without duplicate packs requested; or',
          'Debited But Not Unlocked: Payment was captured by the payment gateway and confirmed as settled, yet the pack fails to unlock in My library and cannot be manually delivered via email after contacting us.',
        ],
      },
      {
        id: 'ref-5',
        heading: '5. Technical Issue Resolution Window & Procedure',
        paragraphs: [
          `To report a verifiable technical non-delivery or duplicate debit, you must contact ${SUPPORT_EMAIL} (or WhatsApp ${SUPPORT_WHATSAPP_DISPLAY}) within 7 calendar days of the transaction, quoting your verified checkout email, Order Reference ID, payment UTR/transaction ID, date, and screenshot of the debit confirmation.`,
          'Upon verification with our payment gateway, we will either (a) manually unlock/deliver the purchased PDF pack to your email, or (b) where a verified duplicate debit or undeliverable technical failure occurred, initiate reversal/refund strictly to the original payment method within 7–14 business days (subject to bank/NPCI/gateway settlement timelines). No cash or alternate-account refunds are processed.',
        ],
      },
      {
        id: 'ref-6',
        heading: '6. Payment Disputes & Fraudulent Chargebacks',
        paragraphs: [
          'Before initiating any bank or UPI dispute/chargeback, you agree to first contact QWB Support so we can verify delivery logs, login timestamps, and download records. Where valid digital access was granted as described and disclosed prior to checkout, we reserve the right to submit order logs, email OTP verification records, checkout policy-acceptance timestamps, and delivery proofs to payment processors and banks, and to permanently suspend accounts engaging in abusive or fraudulent chargebacks.',
        ],
      },
    ],
  },
  {
    id: 'terms',
    shortLabel: 'Terms of Use',
    eyebrow: 'ELECTRONIC CONTRACT · INDIA',
    title: 'Terms of Use & Legal Disclaimers',
    subtitle:
      'Electronic record governed by the Information Technology Act, 2000 and applicable laws of India.',
    summaryPoints: [
      'Using QWB or purchasing a pack creates a binding electronic agreement under the IT Act, 2000 and Indian Contract Act, 1872.',
      'Products are provided “AS IS” with no warranties and no exam-outcome guarantees; total liability is capped at the single pack price paid.',
      'Disputes require good-faith written notice first, followed by arbitration/courts in India as permitted by law.',
    ],
    clauses: [
      {
        id: 'terms-1',
        heading: '1. Acceptance & Electronic Record',
        paragraphs: [
          `These Terms of Use, together with the AI-Generated Content Disclosure, No Return/No Refund Policy, Privacy Policy, and Grievance Redressal Policy (collectively, the “Terms”), constitute an electronic record under the Information Technology Act, 2000 and the rules thereunder, including the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, and the Consumer Protection (E-Commerce) Rules, 2020 (to the extent applicable).`,
          `This electronic record is generated by a computer system and does not require physical or digital signatures. By accessing this website, clicking “Send code”, checking the policy acknowledgement box, or clicking “Pay”, you confirm that you have read, understood, and voluntarily agreed to be legally bound by these Terms with ${LEGAL_OPERATOR_REF}.`,
        ],
      },
      {
        id: 'terms-2',
        heading: '2. Eligibility & Minor / Parental Consent (India)',
        paragraphs: [
          'Under Section 11 of the Indian Contract Act, 1872, individuals competent to contract must be at least 18 years of age and of sound mind. Because NEET UG and JEE Main aspirants are often aged 15–18, any student under 18 years of age may use paid checkout services ONLY with the knowledge, supervision, and express consent of a parent or lawful guardian, who agrees to be bound by these Terms and assumes full responsibility for payment authorisation and compliance.',
        ],
      },
      {
        id: 'terms-3',
        heading: '3. Independent Platform — Zero Government or Exam-Body Affiliation',
        paragraphs: [
          'QWB is an independent private educational resource. We are NOT affiliated with, sponsored by, approved by, authorised by, or connected in any official capacity with the National Testing Agency (NTA), Ministry of Education (Government of India), National Medical Commission (NMC), IITs, NITs, Joint Admission Board (JAB), CBSE, NCERT, or any coaching institution or trademark owner.',
          'Names such as “NEET UG”, “JEE Main”, and “NCERT” are referenced solely in a descriptive, nominative manner to identify the syllabus and exam level for which practice resources are designed. All third-party trademarks belong to their respective owners.',
        ],
      },
      {
        id: 'terms-4',
        heading: '4. Personal, Non-Transferable License & Anti-Piracy Rules',
        paragraphs: [
          'When you purchase a QWB pack, you do NOT buy copyright ownership of the file. Instead, we grant you a limited, revocable, non-exclusive, non-transferable, single-household personal license to view, download, and print the PDF strictly for your own personal, non-commercial exam preparation.',
          'You strictly agree NOT to:',
        ],
        bullets: [
          'Share, upload, forward, or distribute QWB PDFs on Telegram, WhatsApp groups, Google Drive links, Discord servers, websites, torrents, or social media;',
          'Resell, rent, sublicense, bundle, or repurpose QWB content for commercial coaching classes, tuition centres, YouTube/video courses, apps, or competing question banks;',
          'Remove, crop, obscure, or alter QWB branding, copyright notices, AI disclaimers, or buyer-identifying watermarks/email stamps embedded in downloaded PDFs;',
          'Scrape, reverse engineer, automate bulk extraction, or bypass access/payment controls on the website.',
        ],
      },
      {
        id: 'terms-5',
        heading: '5. Disclaimer of Warranties (“AS IS” and “AS AVAILABLE”)',
        paragraphs: [
          'TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE INDIAN LAW, QWB, ITS PROPRIETOR/OPERATOR, DEVELOPERS, AFFILIATES, AND SERVICE PROVIDERS PROVIDE THIS WEBSITE, INTERACTIVE SAMPLES, AND ALL DIGITAL PDF PACKS STRICTLY ON AN “AS IS”, “WITH ALL FAULTS”, AND “AS AVAILABLE” BASIS, WITHOUT ANY WARRANTY, CONDITION, OR REPRESENTATION OF ANY KIND — EXPRESS, IMPLIED, OR STATUTORY.',
          'We expressly disclaim all implied warranties of merchantability, fitness for a particular purpose, academic suitability, accuracy, completeness, error-free calculation, syllabus currency, uninterrupted availability, compatibility with every PDF viewer/device/printer, and non-infringement. We make ZERO guarantee regarding exam questions, scores, percentiles, ranks, cut-offs, admissions, scholarships, or career outcomes.',
        ],
      },
      {
        id: 'terms-6',
        heading: '6. Limitation of Liability & Monetary Cap',
        paragraphs: [
          'TO THE FULLEST EXTENT PERMITTED BY APPLICABLE LAW IN INDIA, IN NO EVENT SHALL QWB, ITS OWNER(S), OPERATOR(S), EMPLOYEES, CONTRACTORS, AGENTS, OR SERVICE PROVIDERS BE LIABLE TO YOU OR ANY THIRD PARTY FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES — INCLUDING BUT NOT LIMITED TO LOST EXAM MARKS, LOWER RANK OR PERCENTILE, MISSED ADMISSION, RE-ATTEMPT OR DROP-YEAR COSTS, COACHING FEES, MENTAL DISTRESS, LOSS OF OPPORTUNITY, LOSS OF DATA, DEVICE/PRINTING COSTS, OR LOSS OF PROFITS — EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES, AND REGARDLESS OF WHETHER A CLAIM IS BROUGHT IN CONTRACT, TORT, NEGLIGENCE, STRICT LIABILITY, OR OTHERWISE.',
          'TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THE TOTAL AGGREGATE LIABILITY OF QWB FOR ANY AND ALL CLAIMS ARISING OUT OF OR RELATING TO YOUR ACCESS, USE, OR PURCHASE OF A SPECIFIC PACK SHALL NOT EXCEED THE ACTUAL AMOUNT (IN INR) PAID BY YOU TO QWB FOR THAT SPECIFIC SINGLE PACK DURING THE PRECEDING THREE (3) MONTHS. If you have only used free content, our aggregate liability is capped at INR 100 (or zero where permitted by law).',
        ],
      },
      {
        id: 'terms-7',
        heading: '7. Mandatory Savings Clause (Non-Waivable Indian Laws)',
        paragraphs: [
          'Nothing in these Terms is intended to exclude, restrict, or modify any liability that cannot lawfully be excluded or limited under applicable Indian statutes — including liability for proven fraud, deliberate misrepresentation, or any mandatory non-waivable statutory consumer right under the Consumer Protection Act, 2019. Every disclaimer and limitation herein applies to the maximum extent permitted by law.',
        ],
      },
      {
        id: 'terms-8',
        heading: '8. Indemnification',
        paragraphs: [
          'You agree to defend, indemnify, and hold harmless QWB, its operator(s), team members, affiliates, and payment/technology partners from and against any claims, demands, notices, losses, damages, fines, liabilities, and reasonable legal expenses arising out of or related to: (a) your breach of these Terms; (b) your unauthorised sharing, piracy, resale, or commercial misuse of QWB PDFs; (c) your misrepresentation of age/parental consent or payment authorisation; or (d) any claim arising from your violation of applicable laws or third-party rights.',
        ],
      },
      {
        id: 'terms-9',
        heading: '9. Pricing, Payments, Third-Party Gateways & Availability',
        paragraphs: [
          'All prices are listed in Indian Rupees (INR) and are subject to change for future purchases without prior notice. Online payments (UPI, cards, net banking) are processed securely through independent third-party payment gateways; QWB does not collect, process, or store card numbers, CVVs, UPI PINs, or net-banking passwords. QWB is not liable for bank server outages, NPCI delays, network failures, or third-party gateway downtime beyond our reasonable control.',
        ],
      },
      {
        id: 'terms-10',
        heading: '10. Force Majeure & Service Changes',
        paragraphs: [
          'We shall not be liable for delay or failure to perform resulting from events beyond reasonable control, including internet/hosting outages, cloud/payment gateway failures, cyberattacks, power failures, natural disasters, epidemics, government actions, or changes in examination schedules. We reserve the right to modify, suspend, update, or discontinue any pack or feature, while making reasonable efforts to honour access to already-purchased editions where feasible.',
        ],
      },
      {
        id: 'terms-11',
        heading: '11. Mandatory Pre-Dispute Notice, Governing Law & Jurisdiction (India)',
        paragraphs: [
          'These Terms shall be governed by and construed in accordance with the laws of the Republic of India, without regard to conflict-of-law principles.',
          `Mandatory Good-Faith Resolution First: Before initiating any formal legal proceeding, complaint, or arbitration, you agree to send a written grievance notice detailing your Order Reference ID, email, facts, and requested resolution to ${SUPPORT_EMAIL}, and allow thirty (30) calendar days for good-faith resolution by our Grievance Officer.`,
          'Arbitration & Courts: Subject to mandatory statutory jurisdiction conferred upon consumer commissions under the Consumer Protection Act, 2019 (where applicable and non-waivable), any unresolved dispute, claim, or controversy arising out of or relating to these Terms or any QWB product shall be referred to and finally resolved by binding arbitration under the Arbitration and Conciliation Act, 1996 (as amended), conducted in English before a sole arbitrator mutually appointed in accordance with the Act. Subject to arbitration, the competent civil courts in India having territorial jurisdiction over QWB’s principal place of business (as recorded on your order/receipt or disclosed upon lawful notice) shall have exclusive jurisdiction.',
        ],
      },
      {
        id: 'terms-12',
        heading: '12. Severability, Entire Agreement & Waiver',
        paragraphs: [
          'If any provision of these Terms is held invalid, illegal, or unenforceable by a court or tribunal of competent jurisdiction in India, that provision shall be deemed severed or narrowed to the minimum extent necessary to make it enforceable, and the remaining provisions shall remain in full force and effect. Failure by QWB to enforce any right or provision does not constitute a waiver of that right.',
          'These Terms constitute the entire agreement between you and QWB regarding the website and digital packs, superseding any prior oral, chat, social-media, or informal descriptions. In case of any conflict between a promotional banner and these Terms, these Terms and the explicit disclosures herein shall prevail.',
        ],
      },
    ],
  },
  {
    id: 'privacy',
    shortLabel: 'Privacy Policy',
    eyebrow: 'DPDP ACT, 2023 ALIGNED',
    title: 'Privacy Policy',
    subtitle:
      'Minimal data collection, zero selling of student data, and clear controls aligned with India’s DPDP Act, 2023.',
    summaryPoints: [
      'We only collect the minimum data needed to deliver your PDFs, send verification codes, and keep receipts accessible (email, optional name, order metadata).',
      'QWB never stores UPI PINs, card numbers, CVVs, or bank passwords — payments run through third-party payment gateways.',
      'We do not sell student email addresses or personal data to advertisers, coaching centres, or brokers.',
    ],
    clauses: [
      {
        id: 'priv-1',
        heading: '1. Scope & Applicable Law',
        paragraphs: [
          'This Privacy Policy describes how QWB handles personal data in alignment with the Digital Personal Data Protection Act, 2023 (“DPDP Act”), the Information Technology Act, 2000, and the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011.',
        ],
      },
      {
        id: 'priv-2',
        heading: '2. Data We Collect (and What We Don’t)',
        bullets: [
          'Account & Delivery Info: Your email address and optional display name used for 6-digit verification sign-in, PDF delivery, library restoration, and order receipts.',
          'Transaction Metadata: Order reference ID, pack name, amount paid, payment method type (e.g., UPI/card/net banking), status, timestamp, and payment-gateway reference IDs. We do NOT collect or store full card numbers, CVVs, UPI PINs, OTPs, or banking passwords.',
          'Support Communications: Messages or payment screenshots you voluntarily send via email or WhatsApp when requesting support or reporting a technical issue.',
          'Device & Local Browser Storage: This web app stores session state, library preview records, and basic preferences inside your browser’s localStorage so the app stays fast on mobile phones.',
          'Technical & Security Logs: Hosting and CDN infrastructure (e.g., Vercel) may process standard request logs such as IP address, browser user-agent, and timestamps strictly for delivery, security, and abuse prevention.',
        ],
      },
      {
        id: 'priv-3',
        heading: '3. Purpose of Processing & Consent',
        paragraphs: [
          'We process your personal data solely for legitimate, specified purposes consented to by you when using the site:',
        ],
        bullets: [
          'Authenticating your access to My library and delivering purchased digital PDFs;',
          'Generating order receipts, preventing duplicate/fraudulent purchases, and handling payment verification;',
          'Responding to support requests, errata reports, copyright notices, and statutory grievances;',
          'Complying with applicable tax, accounting, cyber-security, and legal obligations in India.',
        ],
      },
      {
        id: 'priv-4',
        heading: '4. Children & Parental Consent (Under 18 Years)',
        paragraphs: [
          'Consistent with Section 9 of the DPDP Act, 2023, we do not knowingly carry out behavioural tracking, targeted advertising, or detrimental profiling of children under 18. Any student under 18 should access QWB and submit personal email details for purchase only with the consent and supervision of a parent or lawful guardian.',
        ],
      },
      {
        id: 'priv-5',
        heading: '5. AI Tools & Personal Data',
        paragraphs: [
          'QWB uses AI tools to prepare educational question-bank content — NOT to profile your private data. We do NOT feed customer email addresses, names, receipts, or WhatsApp messages into public AI training datasets, and we never sell or rent personal data to third-party coaching institutes, marketers, or data brokers.',
        ],
      },
      {
        id: 'priv-6',
        heading: '6. Sharing with Service Providers & Legal Compliance',
        paragraphs: [
          'We share minimal required data only with trusted infrastructure providers strictly to run the service (such as web hosting/CDN, transactional email delivery, payment gateways like Zapupi/UPI processors, and WhatsApp when you initiate a chat). We may also disclose records where reasonably required by applicable Indian law, court order, regulatory notice, or to protect against fraud/unauthorised chargebacks.',
        ],
      },
      {
        id: 'priv-7',
        heading: '7. Retention, Security & Your Data Rights',
        paragraphs: [
          'We retain transaction and order records only for as long as needed to maintain your library access, respond to disputes, and satisfy applicable tax/legal record-keeping requirements in India. We apply reasonable technical safeguards including HTTPS encryption, strict security headers, and minimised storage.',
          `Under the DPDP Act, 2023, you may request access to a summary of your personal data, correction of inaccurate details, erasure (where retention is not legally mandated), withdrawal of consent for optional processing, or file a privacy grievance by emailing ${SUPPORT_EMAIL}. Note that deleting your account email may permanently remove your ability to re-access purchased packs in My library. You may clear browser-stored session data anytime via your browser settings or Sign out.`,
        ],
      },
      {
        id: 'priv-8',
        heading: '8. Policy Updates',
        paragraphs: [
          'We may update this Privacy Policy from time to time as laws, payment gateways, or product features evolve. Updated versions take effect when posted here with a revised “Last updated” date.',
        ],
      },
    ],
  },
  {
    id: 'grievance',
    shortLabel: 'Grievance & Contact',
    eyebrow: 'NOTICE & TAKEDOWN',
    title: 'Grievance Redressal & Copyright Takedown',
    subtitle:
      'Direct contact desk for payment issues, legal notices, DPDP privacy requests, and copyright inquiries.',
    summaryPoints: [
      'Grievance acknowledgement within 48 hours of receiving a complete written notice.',
      'Resolution effort within 30 calendar days from receipt, in line with Indian E-Commerce & IT rules.',
      'Dedicated Notice-and-Takedown pathway for any intellectual property or factual concern.',
    ],
    clauses: [
      {
        id: 'grv-1',
        heading: '1. Grievance Officer Contact Details',
        paragraphs: [
          `In accordance with the Information Technology Act, 2000, the IT (Intermediary Guidelines) Rules, 2021, the Consumer Protection (E-Commerce) Rules, 2020, and the DPDP Act, 2023, all grievances, privacy requests, payment inquiries, errata reports, and formal legal notices should be addressed to:`,
        ],
        bullets: [
          `Designation: Grievance Officer — ${LEGAL_BRAND_NAME}`,
          `Official Email: ${SUPPORT_EMAIL}`,
          `WhatsApp Support: ${SUPPORT_WHATSAPP_DISPLAY} (messages only; formal legal notices must be sent via email)`,
          `Support Hours: ${SUPPORT_HOURS}`,
          'Acknowledgement Timeline: Within 48 hours of receipt (excluding force majeure outages).',
          'Target Resolution Timeline: Within 30 calendar days from receipt of complete details.',
        ],
      },
      {
        id: 'grv-2',
        heading: '2. Copyright / IP Notice-and-Takedown Procedure',
        paragraphs: [
          `QWB respects intellectual property rights. If you are a copyright owner, authorised agent, or institution and believe in good faith that any item on QWB infringes your copyright or trademark, please email ${SUPPORT_EMAIL} with subject line “IP Takedown Notice” including:`,
        ],
        bullets: [
          'Your full name, organisation/authority, email, and contact number;',
          'Identification of the copyrighted work or trademark claimed to be infringed;',
          'Exact URL, pack name, page number, or question number where the alleged material appears;',
          'A good-faith statement explaining why the use is not authorised, and a declaration that the notice is accurate.',
        ],
      },
      {
        id: 'grv-3',
        heading: '3. Action on Valid Notices',
        paragraphs: [
          'Upon receiving a bona fide, complete notice, we will review it promptly and, where warranted, temporarily suppress, edit, replace, or permanently remove the specific flagged item without admission of liability.',
        ],
      },
    ],
  },
  {
    id: 'about',
    shortLabel: 'About QWB',
    eyebrow: 'ABOUT QWB',
    title: 'About Question Wala Banks',
    subtitle:
      'Focused, one-time digital practice PDFs for NEET UG and JEE Main — built with transparency.',
    summaryPoints: [
      'One-time digital PDF packs with zero recurring subscriptions or hidden auto-renewals.',
      'AI-assisted organisation and worked steps focused on recurring past-paper concepts.',
      'Designed for crisp mobile reading and clean black-and-white A4 printing.',
    ],
    clauses: [
      {
        id: 'abt-1',
        heading: 'What QWB Is',
        paragraphs: [
          'QWB (Question Wala Banks) builds clean, mobile-friendly digital PDF practice packs for students preparing for NEET UG and JEE Main. Our AI-assisted workflow analyses recurring syllabus concepts from historical exam patterns to compile practice sets with step-by-step worked solutions.',
          'We keep things simple: no monthly subscriptions, no forced coaching bundles, a free interactive sample before you buy, and complete transparency about AI assistance and our final-sale digital policy.',
        ],
      },
      {
        id: 'abt-2',
        heading: 'What QWB Is NOT',
        bullets: [
          'NOT affiliated with, endorsed by, or officially connected to NTA, NMC, IITs, CBSE, NCERT, or any government body;',
          'NOT a human-verified textbook board or guaranteed rank/score predictor;',
          'NOT a source of leaked papers or official confidential exam questions.',
        ],
      },
      {
        id: 'abt-3',
        heading: 'Questions Before Buying?',
        paragraphs: [
          `Reach us anytime during ${SUPPORT_HOURS} on WhatsApp at ${SUPPORT_WHATSAPP_DISPLAY} or email ${SUPPORT_EMAIL}.`,
        ],
      },
    ],
  },
];

export function getPolicySection(id: PolicySectionId): PolicySection {
  return POLICY_SECTIONS.find((s) => s.id === id) || POLICY_SECTIONS[0];
}
