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
    tone: 'info' | 'neutral';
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
    badge: 'CONTENT POLICY',
    title: 'How content is prepared',
    body: 'Questions, topic groupings, and worked solutions are prepared using Artificial Intelligence tools. Please cross-check key concepts with official NCERT textbooks.',
    tone: 'info' as const,
  },
  {
    id: 'refund' as PolicySectionId,
    badge: 'DIGITAL POLICY',
    title: 'Digital delivery & refunds',
    body: 'Because packs are instant-access digital PDFs, completed purchases are final and cannot be returned, exchanged, or refunded once delivered.',
    tone: 'neutral' as const,
  },
  {
    id: 'terms' as PolicySectionId,
    badge: 'TERMS OF USE',
    title: 'Practice scope & terms',
    body: 'Past-paper trend analysis is for self-study only and does not guarantee exam questions, scores, or ranks. Liability is capped to the pack price paid.',
    tone: 'info' as const,
  },
  {
    id: 'about' as PolicySectionId,
    badge: 'INDEPENDENT',
    title: 'Not affiliated with NTA',
    body: 'QWB is an independent practice resource with no affiliation, endorsement, or approval from NTA, NMC, IITs, CBSE, NCERT, or any official exam body.',
    tone: 'neutral' as const,
  },
];

export const POLICY_SECTIONS: PolicySection[] = [
  {
    id: 'ai',
    shortLabel: 'Content Policy',
    eyebrow: 'CONTENT & METHODOLOGY',
    title: 'How QWB Content Is Prepared',
    subtitle:
      'Details on how QWB prepares question banks, topic groupings, explanations, and worked solutions.',
    summaryPoints: [
      'Artificial Intelligence (AI) models and automated workflows assist in generating, structuring, organising, and explaining QWB practice questions and worked solutions.',
      'Automated educational material can occasionally contain factual, calculation, formatting, or syllabus-version differences.',
      'Students should independently verify important concepts, formulas, and exam rules against official NCERT textbooks and exam notices.',
    ],
    clauses: [
      {
        id: 'ai-1',
        heading: '1. Use of Artificial Intelligence & Automation',
        paragraphs: [
          'By browsing, trying a free sample, registering, or purchasing any digital pack from QWB — Question Wala Banks, you acknowledge that our study materials — including practice questions, answer options, answer keys, step-by-step worked solutions, chapter-frequency labels, summaries, diagrams, formulas, and PDF layouts — are generated, compiled, edited, formatted, and/or assisted by Artificial Intelligence (AI) systems and automated software tools.',
          'QWB is not a human-authored textbook publisher, coaching institute, faculty board, or official exam-preparation body. Content is not individually certified or guaranteed error-free by subject-matter examiners, medical professionals, engineers, or government authorities.',
        ],
        callout: {
          tone: 'info',
          title: 'Helpful note before buying',
          body: 'Because AI-assisted workflows can occasionally introduce minor calculation mistakes, answer-key discrepancies, typographical errors, or outdated syllabus references, we encourage trying the Free Sample before purchasing any pack and cross-checking critical exam facts with official textbooks.',
        },
      },
      {
        id: 'ai-2',
        heading: '2. Nature of Past-Paper Analysis & Frequency Tags',
        paragraphs: [
          'References to “10 years of past papers”, “recurring topics”, or frequency indicators (for example, “10/10 yrs”) reflect automated and AI-assisted pattern analysis of publicly discussed syllabus themes and historical exam trends. They are indicative study-planning aids only.',
          'QWB does not claim to distribute leaked papers, confidential exam items, proprietary copyrighted answer keys, or exact reproductions of future examination questions. No historical trend or automated output can predict what will appear in any upcoming NEET UG, JEE Main, or other competitive examination.',
        ],
      },
      {
        id: 'ai-3',
        heading: '3. Independent Verification',
        paragraphs: [
          'All QWB PDFs and interactive samples are provided as supplementary self-practice aids. Before relying on any formula, biochemical pathway, organic reaction, physical constant, unit, or academic rule in an examination or real-world context, you agree to independently verify it against:',
        ],
        bullets: [
          'Current official NCERT textbooks and official errata or rationalised syllabus notifications;',
          'Official Information Bulletins, syllabus documents, and notices issued by the National Testing Agency (NTA), National Medical Commission (NMC), Joint Admission Board, or relevant conducting body;',
          'Qualified school teachers, tutors, or standard peer-reviewed reference textbooks.',
        ],
      },
      {
        id: 'ai-4',
        heading: '4. Scope of Educational Material',
        paragraphs: [
          'Nothing published on QWB constitutes certified academic counselling, admissions advice, medical advice, scientific instruction, or professional guidance. Relying on QWB practice material for exam preparation is solely at the user’s and/or parent/guardian’s own discretion and risk.',
        ],
      },
      {
        id: 'ai-5',
        heading: '5. Errata & Updates',
        paragraphs: [
          `If you notice a mathematical, scientific, conceptual, or typographical error in any QWB sample or PDF, please email ${SUPPORT_EMAIL} or message ${SUPPORT_WHATSAPP_DISPLAY} with the pack name, question number, and a brief note. We may review and update digital editions at our discretion, without creating any obligation for refunds, damages, or guaranteed turnaround times.`,
        ],
      },
      {
        id: 'ai-6',
        heading: '6. Intellectual Property & Third-Party Material',
        paragraphs: [
          'Our workflows are designed to create original educational practice formulations and explanations aligned with standard scientific laws and publicly defined curricula. Scientific facts, formulas, and standard principles are not proprietary to any publisher. If any rights holder believes a specific item inadvertently infringes their copyright, please contact us under our Notice-and-Takedown procedure in the Grievance Redressal section so we can promptly review and remove or replace the item.',
        ],
      },
    ],
  },
  {
    id: 'refund',
    shortLabel: 'Refund Policy',
    eyebrow: 'PURCHASE POLICY',
    title: 'Digital Purchase & Refund Policy',
    subtitle:
      'Terms covering instant-access digital PDF downloads, cancellations, and payment support.',
    summaryPoints: [
      'QWB question banks are instant-access digital PDF files that cannot be returned once unlocked or downloaded.',
      'Completed digital purchases are final and are not eligible for returns, refunds, cancellations, or exchanges.',
      'Verifiable technical payment issues (such as a duplicate bank debit or settled payment that did not unlock access) are reviewed by our support desk within 7 calendar days.',
    ],
    clauses: [
      {
        id: 'ref-1',
        heading: '1. Digital Products — Final Sale',
        paragraphs: [
          'All products offered on QWB are intangible, electronically delivered digital PDF files and online library access. Unlike physical merchandise, digital files cannot be returned, recovered, or revoked once unlocked or downloaded.',
          'Accordingly, to the fullest extent permitted under applicable Indian law, all completed sales are final. Once payment is confirmed and your digital pack is unlocked in “My library” (or delivered to your verified email), returns, refunds, cancellations, and exchanges are not provided.',
        ],
        callout: {
          tone: 'neutral',
          title: 'Please confirm before completing checkout',
          body: 'Before paying, please review the pack description, try the Free Sample, read our Content Policy, and verify that you selected the correct exam (NEET UG or JEE Main) and subject pack.',
        },
      },
      {
        id: 'ref-2',
        heading: '2. Purchases Not Eligible for Return or Refund',
        paragraphs: [
          'For clarity, refunds, partial refunds, store credits, returns, or exchanges are not issued for:',
        ],
        bullets: [
          'Change of mind, lack of time to study, or deciding not to appear for the exam after purchase;',
          'Selecting the wrong exam pack, subject pack, or email address during checkout (email typo corrections for library access may be assisted manually at our discretion upon payment proof);',
          'Preferences regarding AI-assisted writing style, difficulty level, depth, layout, question phrasing, or occasional typos described in our Content Policy;',
          'Postponement, rescheduling, syllabus revision, pattern change, or cancellation of NEET UG, JEE Main, or any examination by NTA or any authority;',
          'Perceived similarity to textbooks or standard formulas, exam results, lower scores, or specific questions not appearing in the actual exam;',
          'Device, PDF reader, operating system, printer, ink, paper, or internet connectivity limitations on the buyer’s side;',
          'Duplicate purchases made across separate email addresses (please check My library before paying again);',
          'Partial use, non-use, or failure to download the PDF after access was provided in My library.',
        ],
      },
      {
        id: 'ref-3',
        heading: '3. Free Sample Preview',
        paragraphs: [
          'Every student and parent is welcome to explore our free interactive sample page and preview the sample question and solution page thumbnails on each pack page before completing a purchase.',
        ],
      },
      {
        id: 'ref-4',
        heading: '4. Verifiable Technical Non-Delivery & Duplicate Debits',
        paragraphs: [
          'Nothing in this policy restricts any non-waivable statutory right available to consumers under Indian law (including the Consumer Protection Act, 2019). Support review is available solely where a verified technical payment issue occurs:',
        ],
        bullets: [
          'Duplicate Debit: Money was successfully debited more than once by the payment gateway for the exact same single order session without duplicate packs requested; or',
          'Debited But Not Unlocked: Payment was captured by the payment gateway and confirmed as settled, yet the pack fails to unlock in My library and cannot be manually delivered via email after contacting support.',
        ],
      },
      {
        id: 'ref-5',
        heading: '5. Technical Issue Resolution Window & Procedure',
        paragraphs: [
          `To report a verifiable technical non-delivery or duplicate debit, contact ${SUPPORT_EMAIL} (or WhatsApp ${SUPPORT_WHATSAPP_DISPLAY}) within 7 calendar days of the transaction, quoting your checkout email, Order Reference ID, payment UTR/transaction ID, date, and a screenshot of the debit confirmation.`,
          'Upon verification with our payment gateway, we will either (a) manually unlock or deliver the purchased PDF pack to your email, or (b) where a verified duplicate debit or undeliverable technical failure occurred, initiate a reversal strictly to the original payment method within 7–14 business days (subject to bank, NPCI, or gateway settlement timelines). Cash or alternate-account transfers are not supported.',
        ],
      },
      {
        id: 'ref-6',
        heading: '6. Payment Disputes',
        paragraphs: [
          'Before raising a bank or UPI dispute, please contact QWB Support first so we can check delivery logs, login timestamps, and download records. Where valid digital access was granted as described and disclosed prior to checkout, we reserve the right to share order logs, OTP verification records, policy-acceptance timestamps, and delivery proofs with payment processors and banks, and to suspend accounts associated with abusive or fraudulent chargebacks.',
        ],
      },
    ],
  },
  {
    id: 'terms',
    shortLabel: 'Terms of Use',
    eyebrow: 'ELECTRONIC RECORD · INDIA',
    title: 'Terms of Use',
    subtitle:
      'Electronic record governed by the Information Technology Act, 2000 and applicable laws of India.',
    summaryPoints: [
      'Using QWB or purchasing a pack forms an electronic agreement under the IT Act, 2000 and Indian Contract Act, 1872.',
      'Products are provided “as is” without exam-outcome guarantees; aggregate liability is capped to the single pack price paid.',
      'Disputes require written good-faith notice first, followed by arbitration or competent courts in India as permitted by law.',
    ],
    clauses: [
      {
        id: 'terms-1',
        heading: '1. Acceptance & Electronic Record',
        paragraphs: [
          'These Terms of Use, together with the Content Policy, Refund Policy, Privacy Policy, and Grievance Redressal Policy (collectively, the “Terms”), constitute an electronic record under the Information Technology Act, 2000 and the rules thereunder, including the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, and the Consumer Protection (E-Commerce) Rules, 2020 (to the extent applicable).',
          `This electronic record is generated by a computer system and does not require physical or digital signatures. By accessing this website, clicking “Send code”, checking the policy agreement box, or completing checkout, you confirm that you have read, understood, and agreed to these Terms with ${LEGAL_OPERATOR_REF}.`,
        ],
      },
      {
        id: 'terms-2',
        heading: '2. Eligibility & Parental Consent',
        paragraphs: [
          'Under Section 11 of the Indian Contract Act, 1872, individuals competent to contract must be at least 18 years of age and of sound mind. Any student under 18 years of age may use paid checkout services only with the knowledge, supervision, and express consent of a parent or lawful guardian, who agrees to be bound by these Terms and assumes responsibility for payment authorisation and compliance.',
        ],
      },
      {
        id: 'terms-3',
        heading: '3. Independent Platform — No Exam-Body Affiliation',
        paragraphs: [
          'QWB is an independent private educational resource. We are not affiliated with, sponsored by, approved by, authorised by, or connected in any official capacity with the National Testing Agency (NTA), Ministry of Education (Government of India), National Medical Commission (NMC), IITs, NITs, Joint Admission Board (JAB), CBSE, NCERT, or any coaching institution or trademark owner.',
          'Names such as “NEET UG”, “JEE Main”, and “NCERT” are referenced solely in a descriptive manner to identify the syllabus and exam level for which practice resources are designed. All third-party trademarks belong to their respective owners.',
        ],
      },
      {
        id: 'terms-4',
        heading: '4. Personal License & Usage Rules',
        paragraphs: [
          'Purchasing a QWB pack grants you a limited, revocable, non-exclusive, non-transferable, single-household personal license to view, download, and print the PDF strictly for your own personal, non-commercial exam preparation. Ownership of underlying content remains with QWB.',
          'You agree not to:',
        ],
        bullets: [
          'Share, upload, forward, or distribute QWB PDFs on Telegram, WhatsApp groups, Google Drive links, Discord servers, websites, torrents, or social media;',
          'Resell, rent, sublicense, bundle, or repurpose QWB content for commercial coaching classes, tuition centres, video courses, apps, or competing question banks;',
          'Remove, crop, obscure, or alter QWB branding, copyright notices, disclaimers, or buyer-identifying stamps embedded in downloaded PDFs;',
          'Scrape, reverse engineer, automate bulk extraction, or bypass access or payment controls on the website.',
        ],
      },
      {
        id: 'terms-5',
        heading: '5. Disclaimer of Warranties',
        paragraphs: [
          'To the maximum extent permitted by applicable Indian law, QWB, its operator(s), developers, affiliates, and service providers provide this website, interactive samples, and all digital PDF packs strictly on an “as is”, “with all faults”, and “as available” basis, without any warranty, condition, or representation of any kind — express, implied, or statutory.',
          'We disclaim all implied warranties of merchantability, fitness for a particular purpose, academic suitability, accuracy, completeness, error-free calculation, syllabus currency, uninterrupted availability, compatibility with every PDF viewer, device, or printer, and non-infringement. We make no guarantee regarding exam questions, scores, percentiles, ranks, cut-offs, admissions, scholarships, or career outcomes.',
        ],
      },
      {
        id: 'terms-6',
        heading: '6. Limitation of Liability',
        paragraphs: [
          'To the fullest extent permitted by applicable law in India, in no event shall QWB, its owner(s), operator(s), employees, contractors, agents, or service providers be liable to you or any third party for any indirect, incidental, special, consequential, exemplary, or punitive damages — including lost exam marks, lower rank or percentile, missed admission, re-attempt or drop-year costs, coaching fees, mental distress, loss of opportunity, loss of data, device or printing costs, or loss of profits — even if advised of the possibility of such damages, regardless of whether a claim is brought in contract, tort, negligence, strict liability, or otherwise.',
          'To the maximum extent permitted by applicable law, the total aggregate liability of QWB for any and all claims arising out of or relating to your access, use, or purchase of a specific pack shall not exceed the actual amount (in INR) paid by you to QWB for that specific single pack during the preceding three (3) months. For free content, aggregate liability is capped at INR 100 (or zero where permitted by law).',
        ],
      },
      {
        id: 'terms-7',
        heading: '7. Statutory Savings Clause',
        paragraphs: [
          'Nothing in these Terms is intended to exclude, restrict, or modify any liability that cannot lawfully be excluded or limited under applicable Indian statutes — including liability for proven fraud, deliberate misrepresentation, or any mandatory non-waivable statutory consumer right under the Consumer Protection Act, 2019. Every disclaimer and limitation herein applies to the maximum extent permitted by law.',
        ],
      },
      {
        id: 'terms-8',
        heading: '8. Indemnification',
        paragraphs: [
          'You agree to defend, indemnify, and hold harmless QWB, its operator(s), team members, affiliates, and payment or technology partners from and against any claims, demands, notices, losses, damages, fines, liabilities, and reasonable legal expenses arising out of or related to: (a) your breach of these Terms; (b) your unauthorised sharing, piracy, resale, or commercial misuse of QWB PDFs; (c) your misrepresentation of age, parental consent, or payment authorisation; or (d) any claim arising from your violation of applicable laws or third-party rights.',
        ],
      },
      {
        id: 'terms-9',
        heading: '9. Pricing, Payments & Availability',
        paragraphs: [
          'All prices are listed in Indian Rupees (INR) and may change for future purchases without prior notice. Online payments (UPI, cards, net banking) are processed through independent third-party payment gateways; QWB does not collect, process, or store card numbers, CVVs, UPI PINs, or net-banking passwords. QWB is not liable for bank server outages, NPCI delays, network failures, or third-party gateway downtime beyond our reasonable control.',
        ],
      },
      {
        id: 'terms-10',
        heading: '10. Force Majeure & Service Changes',
        paragraphs: [
          'We shall not be liable for delay or failure to perform resulting from events beyond reasonable control, including internet or hosting outages, cloud or payment gateway failures, cyberattacks, power failures, natural disasters, epidemics, government actions, or changes in examination schedules. We reserve the right to modify, suspend, update, or discontinue any pack or feature, while making reasonable efforts to honour access to already-purchased editions where feasible.',
        ],
      },
      {
        id: 'terms-11',
        heading: '11. Pre-Dispute Notice, Governing Law & Jurisdiction',
        paragraphs: [
          'These Terms are governed by and construed in accordance with the laws of the Republic of India, without regard to conflict-of-law principles.',
          `Good-Faith Resolution First: Before initiating any formal legal proceeding, complaint, or arbitration, you agree to send a written notice detailing your Order Reference ID, email, facts, and requested resolution to ${SUPPORT_EMAIL}, and allow thirty (30) calendar days for good-faith resolution by our Grievance Officer.`,
          'Arbitration & Courts: Subject to mandatory statutory jurisdiction conferred upon consumer commissions under the Consumer Protection Act, 2019 (where applicable and non-waivable), any unresolved dispute, claim, or controversy arising out of or relating to these Terms or any QWB product shall be referred to and finally resolved by binding arbitration under the Arbitration and Conciliation Act, 1996 (as amended), conducted in English before a sole arbitrator mutually appointed in accordance with the Act. Subject to arbitration, the competent civil courts in India having territorial jurisdiction over QWB’s principal place of business (as recorded on your order/receipt or disclosed upon lawful notice) shall have exclusive jurisdiction.',
        ],
      },
      {
        id: 'terms-12',
        heading: '12. Severability, Entire Agreement & Waiver',
        paragraphs: [
          'If any provision of these Terms is held invalid, illegal, or unenforceable by a court or tribunal of competent jurisdiction in India, that provision shall be severed or narrowed to the minimum extent necessary to make it enforceable, and the remaining provisions shall remain in full force and effect. Failure by QWB to enforce any right or provision does not constitute a waiver of that right.',
          'These Terms constitute the entire agreement between you and QWB regarding the website and digital packs, superseding any prior oral, chat, social-media, or informal descriptions. In case of any conflict between a promotional banner and these Terms, these Terms and the disclosures herein shall prevail.',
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
          'Transaction Metadata: Order reference ID, pack name, amount paid, payment method type (e.g., UPI, card, or net banking), status, timestamp, and payment-gateway reference IDs. We do not collect or store full card numbers, CVVs, UPI PINs, OTPs, or banking passwords.',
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
          'Generating order receipts, preventing duplicate or fraudulent purchases, and handling payment verification;',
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
        heading: '5. Automated Tools & Personal Data',
        paragraphs: [
          'QWB uses AI tools to prepare educational question-bank content — not to profile your private data. We do not feed customer email addresses, names, receipts, or WhatsApp messages into public AI training datasets, and we never sell or rent personal data to third-party coaching institutes, marketers, or data brokers.',
        ],
      },
      {
        id: 'priv-6',
        heading: '6. Sharing with Service Providers & Legal Compliance',
        paragraphs: [
          'We share minimal required data only with trusted infrastructure providers strictly to run the service (such as web hosting/CDN, transactional email delivery, payment gateways such as Zapupi/UPI processors, and WhatsApp when you initiate a chat). We may also disclose records where reasonably required by applicable Indian law, court order, regulatory notice, or to protect against fraud or unauthorised chargebacks.',
        ],
      },
      {
        id: 'priv-7',
        heading: '7. Retention, Security & Your Data Rights',
        paragraphs: [
          'We retain transaction and order records only for as long as needed to maintain your library access, respond to disputes, and satisfy applicable tax or legal record-keeping requirements in India. We apply reasonable technical safeguards including HTTPS encryption, strict security headers, and minimised storage.',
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
    title: 'Grievance Redressal & Contact',
    subtitle:
      'Direct contact desk for payment issues, errata reports, privacy requests, and copyright inquiries.',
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
          'In accordance with the Information Technology Act, 2000, the IT (Intermediary Guidelines) Rules, 2021, the Consumer Protection (E-Commerce) Rules, 2020, and the DPDP Act, 2023, all grievances, privacy requests, payment inquiries, errata reports, and formal legal notices should be addressed to:',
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
          'Your full name, organisation or authority, email, and contact number;',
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
      'Focused, one-time digital practice PDFs for NEET UG and JEE Main.',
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
          'We keep things simple: no monthly subscriptions, no forced coaching bundles, and a free interactive sample so you can preview the format before you buy.',
        ],
      },
      {
        id: 'abt-2',
        heading: 'Independent Practice Material',
        bullets: [
          'Not affiliated with, endorsed by, or officially connected to NTA, NMC, IITs, CBSE, NCERT, or any government body;',
          'Designed as supplementary practice material alongside official NCERT textbooks and classroom study;',
          'Not a source of leaked papers or official confidential exam questions.',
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
