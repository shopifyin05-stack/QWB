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
            desc: 'NEET UG aur JEE Main shifts ke public papers ko chapter aur sub-topic wise organize kiya gaya hai.',
          },
          {
            num: '02',
            title: 'AI repeat-pattern scoring',
            desc: 'Hamara trained model har saal repeat hone wale concepts, numericals aur common option traps ko rank karta hai.',
          },
          {
            num: '03',
            title: 'Cross-checked against NTA keys & NCERT',
            desc: 'Har solution ko official NTA answer keys aur NCERT chapters ke saath review kiya gaya hai. Koi typo mile to hum WhatsApp pe updated PDF bhejte hain.',
          },
          {
            num: '04',
            title: 'Clean printable PDF format',
            desc: 'Low-ink white background aur bina heavy dark watermarks ke — Android phones pe readable aur B&W printing ke liye suitable.',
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
            title: 'Cross-checked with NTA keys & NCERT',
            desc: 'Solutions are reviewed against official NTA answer keys and NCERT references. Spot an error? Report it on WhatsApp for a corrected copy.',
          },
          {
            num: '04',
            title: 'Clean, print-ready A4 PDFs',
            desc: 'Sharp dark-on-white typography without heavy watermarks — readable on phones and economical to print.',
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
      label: lang === 'hinglish' ? 'NCERT refs & worked steps' : 'NCERT-mapped solutions',
      free: false,
      books: true,
      qwb: true,
    },
    {
      label: lang === 'hinglish' ? 'Print-ready clean PDF' : 'Watermark-free printable',
      free: false,
      books: true,
      qwb: true,
    },
    {
      label: lang === 'hinglish' ? 'Low one-time cost' : 'Low one-time price',
      free: true,
      books: false,
      qwb: true,
    },
    {
      label: lang === 'hinglish' ? 'WhatsApp support' : 'WhatsApp support',
      free: false,
      books: false,
      qwb: true,
    },
  ];

  const parentWaUrl = buildWhatsAppUrl(
    lang === 'hinglish'
      ? 'Namaste, main parent hoon. QWB NEET UG/JEE Main PDF bank ke baare mein jaankari chahiye.'
      : 'Hello, I am a parent inquiring about the QWB NEET UG/JEE Main PDF Question Bank.'
  );

  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 bg-surface-muted border-b border-line py-16 sm:py-20"
    >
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
                ? 'Dataset: official NEET UG (2016–2025) aur JEE Main shifts (2016–2025). Koi exact-question guarantee nahi.'
                : 'Dataset: official NEET UG (2016–2025) and JEE Main shifts (2016–2025). No guaranteed-question claims.'}
            </p>

            <ol className="divide-y divide-line border-t border-b border-line">
              {steps.map((step) => (
                <li key={step.num} className="py-5 flex gap-4 sm:gap-5">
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
          <div id="parents-guide" className="scroll-mt-20 lg:col-span-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink mb-2.5">
              {lang === 'hinglish'
                ? 'Parents ke liye seedhi baat'
                : 'A quick note for parents'}
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed mb-6">
              {lang === 'hinglish'
                ? 'Har pack ek one-time payment hai (₹149–₹499) — koi subscription ya auto-debit nahi. PDF B&W print nikalwa sakte hain taaki bacha offline padh sake. Sawaal ho to WhatsApp karein:'
                : 'Every pack is a single one-time payment (₹149–₹499) with no subscriptions or auto-debit. PDFs print cleanly in black-and-white for offline revision. Reach support on WhatsApp:'}{' '}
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

            {/* Mobile-Friendly Comparison Table (fits cleanly even at 360px!) */}
            <div className="bg-white border border-line rounded-lg overflow-hidden">
              <table className="w-full text-left border-collapse table-fixed">
                <caption className="visually-hidden">
                  Comparison between free Telegram PDFs, bulky books, and QWB PDF Bank
                </caption>
                <thead>
                  <tr className="border-b border-line bg-surface-muted/70 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                    <th scope="col" className="py-3 px-3 sm:px-4 w-[44%]">Criteria</th>
                    <th scope="col" className="py-3 px-1.5 sm:px-2 text-center w-[18%]">Free</th>
                    <th scope="col" className="py-3 px-1.5 sm:px-2 text-center w-[20%]">Books</th>
                    <th scope="col" className="py-3 px-2 sm:px-3 text-center text-brand w-[18%]">QWB</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line text-[11px] sm:text-[13px]">
                  {comparison.map((row) => (
                    <tr key={row.label}>
                      <th scope="row" className="py-3 px-3 sm:px-4 font-medium text-ink leading-snug">
                        {row.label}
                      </th>
                      <td className="py-3 px-1.5 sm:px-2 text-center">
                        {row.free ? (
                          <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-ink-muted mx-auto" aria-label="Yes" />
                        ) : (
                          <Minus className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-line-strong mx-auto" aria-label="No" />
                        )}
                      </td>
                      <td className="py-3 px-1.5 sm:px-2 text-center">
                        {row.books ? (
                          <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-ink-muted mx-auto" aria-label="Yes" />
                        ) : (
                          <Minus className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-line-strong mx-auto" aria-label="No" />
                        )}
                      </td>
                      <td className="py-3 px-2 sm:px-3 text-center bg-brand-soft/60">
                        <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent-green mx-auto" aria-label="Yes" />
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-surface-muted/40">
                    <th scope="row" className="py-3 px-3 sm:px-4 font-semibold text-ink">
                      Price
                    </th>
                    <td className="py-3 px-1.5 text-center font-mono text-[10px] sm:text-[11px] text-ink-muted">
                      ₹0
                    </td>
                    <td className="py-3 px-1.5 text-center font-mono text-[10px] sm:text-[11px] text-ink-muted">
                      ₹2.5k+
                    </td>
                    <td className="py-3 px-1.5 text-center font-mono text-[10px] sm:text-[11px] font-bold text-brand bg-brand-soft/60 tabular-nums">
                      ₹149–499
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-[11px] text-ink-muted mt-3">
              {lang === 'hinglish'
                ? 'Note: QWB NCERT aur regular classes ka revision companion hai — replacement nahi.'
                : 'Note: QWB is a revision companion designed to work alongside NCERT and regular classes.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustAndParents;
