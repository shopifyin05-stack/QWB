import React from 'react';
import { Check, Minus } from 'lucide-react';
import { Language, WHATSAPP_DISPLAY, buildWhatsAppUrl } from '../data/qwbData';

interface TrustAndParentsProps {
  lang: Language;
}

const TrustAndParents: React.FC<TrustAndParentsProps> = ({ lang }) => {
  const steps =
    lang === 'hinglish'
      ? [
          {
            num: '01',
            title: '2016–2025 official papers digitized',
            desc: 'NEET UG aur JEE Main shifts ke saare public questions ko chapter aur sub-topic wise organize kiya.',
          },
          {
            num: '02',
            title: 'AI repeat-pattern scoring',
            desc: 'Hamara trained model har saal ghum ke aane wale concepts, numericals aur option traps ko rank karta hai.',
          },
          {
            num: '03',
            title: 'Human NCERT verification',
            desc: 'Har solution ko step-by-step aur exact NCERT page reference ke saath check kiya gaya — zero wrong keys.',
          },
          {
            num: '04',
            title: 'Clean printable PDF format',
            desc: 'Low-ink white background, no annoying dark watermarks. Phone pe fast khule aur B&W print clear aaye.',
          },
        ]
      : [
          {
            num: '01',
            title: 'Official 2016–2025 papers structured',
            desc: 'Public NEET UG and JEE Main shift papers indexed cleanly by class, unit, and chapter.',
          },
          {
            num: '02',
            title: 'AI repeat-pattern scoring',
            desc: 'Our model clusters recurring concepts, numerical templates, and common distractor traps by frequency.',
          },
          {
            num: '03',
            title: 'Human NCERT verification',
            desc: 'Every worked answer is checked step by step with exact NCERT references to avoid wrong answer keys.',
          },
          {
            num: '04',
            title: 'Clean, print-ready A4 PDFs',
            desc: 'Sharp dark-on-white typography with no heavy watermarks — fast on budget phones, economical to print.',
          },
        ];

  const comparison = [
    {
      label: lang === 'hinglish' ? '10-yr pattern sorted' : 'Sorted by 10-yr pattern',
      free: false,
      books: false,
      qwb: true,
    },
    {
      label: lang === 'hinglish' ? 'NCERT page refs & solutions' : 'NCERT-mapped solutions',
      free: false,
      books: true,
      qwb: true,
    },
    {
      label: lang === 'hinglish' ? 'Print-ready clean PDF' : 'Print-ready, watermark-free',
      free: false,
      books: true,
      qwb: true,
    },
    {
      label: lang === 'hinglish' ? 'One-time affordable cost' : 'Single low one-time price',
      free: true,
      books: false,
      qwb: true,
    },
    {
      label: lang === 'hinglish' ? 'Direct WhatsApp support' : 'Direct WhatsApp support',
      free: false,
      books: false,
      qwb: true,
    },
  ];

  const parentWaUrl = buildWhatsAppUrl(
    lang === 'hinglish'
      ? 'Namaste, main parent hoon. QWB NEET/JEE PDF bank ke baare mein jaankari chahiye.'
      : 'Hello, I am a parent inquiring about the QWB NEET/JEE PDF Question Bank.'
  );

  return (
    <section id="how-it-works" className="bg-surface-muted border-b border-line py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          {/* Left: Numbered Methodology Ledger */}
          <div className="lg:col-span-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink mb-2.5">
              {lang === 'hinglish'
                ? 'Ye PDF question bank kaise banta hai'
                : 'How the question bank is built'}
            </h2>
            <p className="text-sm text-ink-secondary mb-8 max-w-lg">
              {lang === 'hinglish'
                ? 'Koi "70% sure guess" ya paper leak wala daawa nahi — dekho exact 4-step process.'
                : 'No leaked-paper claims or exaggerated guarantees. Just a transparent 4-step process.'}
            </p>

            <ol className="divide-y divide-line border-t border-b border-line">
              {steps.map((step) => (
                <li key={step.num} className="py-5 flex gap-5">
                  <span className="font-mono text-xs font-semibold text-ink-muted pt-0.5 tabular-nums shrink-0">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="text-sm sm:text-[15px] font-semibold text-ink mb-1">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Right: Straight Talk for Parents + Clean Comparison Table */}
          <div id="parents-guide" className="lg:col-span-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink mb-2.5">
              {lang === 'hinglish'
                ? 'Parents ke liye seedhi baat'
                : 'A quick note for parents'}
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed mb-6">
              {lang === 'hinglish'
                ? 'Ek hi baar ₹149–₹499 payment hai — koi monthly subscription, auto-debit, ya hidden GST nahi. Print nikalwa kar bacha bina phone distraction ke padh sakta hai. Koi bhi sawaal ho to seedha WhatsApp karein:'
                : 'Every pack is a single one-time payment of ₹149–₹499 — no subscriptions, auto-debit, or hidden charges. PDFs print cleanly in black-and-white so your child can revise offline. Reach a real person anytime on WhatsApp:'}{' '}
              <a
                href={parentWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-brand underline underline-offset-4"
              >
                {WHATSAPP_DISPLAY}
              </a>
              .
            </p>

            {/* Clean Comparison Table */}
            <div className="bg-white border border-line rounded-lg overflow-hidden">
              <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
                <caption className="visually-hidden">
                  Comparison between free Telegram PDFs, bulky books, and QWB PDF Bank
                </caption>
                <thead>
                  <tr className="border-b border-line bg-surface-muted/70 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    <th scope="col" className="py-3 px-4">Criteria</th>
                    <th scope="col" className="py-3 px-2.5 text-center">Free PDFs</th>
                    <th scope="col" className="py-3 px-2.5 text-center">₹3k+ Books</th>
                    <th scope="col" className="py-3 px-3 text-center text-brand">QWB</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {comparison.map((row) => (
                    <tr key={row.label}>
                      <th scope="row" className="py-3 px-4 font-medium text-ink">
                        {row.label}
                      </th>
                      <td className="py-3 px-2.5 text-center">
                        {row.free ? (
                          <Check className="w-4 h-4 text-ink-muted mx-auto" aria-label="Yes" />
                        ) : (
                          <Minus className="w-4 h-4 text-line-strong mx-auto" aria-label="No" />
                        )}
                      </td>
                      <td className="py-3 px-2.5 text-center">
                        {row.books ? (
                          <Check className="w-4 h-4 text-ink-muted mx-auto" aria-label="Yes" />
                        ) : (
                          <Minus className="w-4 h-4 text-line-strong mx-auto" aria-label="No" />
                        )}
                      </td>
                      <td className="py-3 px-3 text-center bg-brand-soft/60">
                        <Check className="w-4 h-4 text-accent-green mx-auto" aria-label="Yes" />
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-surface-muted/40">
                    <th scope="row" className="py-3 px-4 font-semibold text-ink">Typical cost</th>
                    <td className="py-3 px-2.5 text-center font-mono text-[11px] text-ink-muted">₹0</td>
                    <td className="py-3 px-2.5 text-center font-mono text-[11px] text-ink-muted">₹2.5k–5k</td>
                    <td className="py-3 px-3 text-center font-mono text-xs font-bold text-brand bg-brand-soft/60 tabular-nums">
                      ₹149–₹499
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-[11px] text-ink-muted mt-3">
              {lang === 'hinglish'
                ? 'Disclaimer: QWB NCERT aur coaching classes ka supplement hai — replacement nahi.'
                : 'Note: Designed as a focused revision companion alongside NCERT and regular classes.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustAndParents;
