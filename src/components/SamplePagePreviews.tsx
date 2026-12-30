import React from 'react';

/**
 * Razor-sharp vector previews of inside PDF pages matching Screens 04 & 05 exactly.
 */
export const NeetPhysicsPagePreview: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <div
    className={`mx-auto flex h-full w-full flex-col justify-start bg-white text-ink ${
      compact
        ? 'overflow-hidden p-1.5 text-[6px] leading-[1.18] sm:p-2 sm:text-[7.5px]'
        : 'p-5 text-[0.9rem] leading-snug sm:p-6'
    }`}
  >
    <div
      className={`border-b border-[#DCE4F2] font-display font-bold text-action ${
        compact ? 'mb-1 pb-0.5 text-[7px] sm:text-[8.5px]' : 'mb-3 pb-1.5 text-[1.05rem]'
      }`}
    >
      Physics
    </div>

    <div className={compact ? 'space-y-0.5' : 'space-y-3.5'}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <p className="font-semibold">
            <span className="mr-1 font-bold">72.</span>A block of mass <em>m</em> is placed on a
            smooth inclined plane of angle <em>θ</em>. The acceleration of the block is
          </p>
          <div className={`${compact ? 'mt-0.5 space-y-0 pl-2' : 'mt-1.5 flex flex-wrap gap-x-5 gap-y-0.5 pl-5 font-math text-[0.96rem]'}`}>
            <div>(A) <em>g</em> sin <em>θ</em></div>
            <div>(B) <em>g</em> cos <em>θ</em></div>
            <div>(C) <em>g</em> tan <em>θ</em></div>
            {!compact && <div>(D) <em>g</em></div>}
          </div>
        </div>
        <svg
          viewBox="0 0 130 92"
          fill="none"
          aria-hidden="true"
          className={compact ? 'h-7 w-10 shrink-0 sm:h-9 sm:w-12' : 'h-20 w-28 shrink-0'}
        >
          <path d="M12 78H116V18L12 78Z" stroke="#071435" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M52 54L74 41L86 60L64 73L52 54Z" fill="#EEF3FF" stroke="#071435" strokeWidth="2.2" transform="rotate(-11 69 57)" />
          <text x="64" y="61" fill="#071435" fontSize="13" fontStyle="italic" fontFamily="Georgia, serif">m</text>
          <path d="M38 78A26 26 0 0 0 34 65" stroke="#071435" strokeWidth="1.8" />
          <text x="41" y="73" fill="#071435" fontSize="12" fontStyle="italic" fontFamily="Georgia, serif">θ</text>
        </svg>
      </div>

      {!compact && (
        <div className="border-t border-[#EBF0F9] pt-3">
          <p className="font-semibold">
            <span className="mr-1 font-bold">73.</span>The equivalent resistance between points A
            and B is
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-4 pl-5">
            <div className="grid grid-cols-2 gap-x-6 gap-y-0.5 font-math text-[0.96rem]">
              <div>(A) <em>R</em></div>
              <div>(B) 2<em>R</em></div>
              <div>(C) 3<em>R</em></div>
              <div>(D) <em>R</em>/2</div>
            </div>
            <svg viewBox="0 0 180 86" fill="none" aria-hidden="true" className="h-[68px] w-40">
              <text x="6" y="34" fill="#071435" fontSize="14" fontStyle="italic" fontFamily="Georgia, serif">A</text>
              <text x="164" y="34" fill="#071435" fontSize="14" fontStyle="italic" fontFamily="Georgia, serif">B</text>
              <path d="M22 30H44L49 23L55 37L61 23L67 37L72 30H102L107 23L113 37L119 23L125 37L130 30H156" stroke="#071435" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M36 30V60H74L79 53L85 67L91 53L97 67L102 60H142V30" stroke="#071435" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="36" cy="30" r="2.6" fill="#071435" />
              <circle cx="142" cy="30" r="2.6" fill="#071435" />
              <text x="54" y="16" fill="#071435" fontSize="12" fontStyle="italic" fontFamily="Georgia, serif">R</text>
              <text x="112" y="16" fill="#071435" fontSize="12" fontStyle="italic" fontFamily="Georgia, serif">R</text>
              <text x="80" y="81" fill="#071435" fontSize="12" fontStyle="italic" fontFamily="Georgia, serif">2R</text>
            </svg>
          </div>
        </div>
      )}
    </div>
  </div>
);

export const NeetSolutionsPagePreview: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <div
    className={`mx-auto flex h-full w-full flex-col justify-start bg-white text-ink ${
      compact
        ? 'overflow-hidden p-1.5 text-[6px] leading-[1.2] sm:p-2 sm:text-[7.5px]'
        : 'p-5 text-[0.94rem] leading-relaxed sm:p-6'
    }`}
  >
    <div
      className={`border-b border-[#DCE4F2] font-display font-bold text-action ${
        compact ? 'mb-1 pb-0.5 text-[7px] sm:text-[8.5px]' : 'mb-3.5 pb-1.5 text-[1.08rem]'
      }`}
    >
      Solutions
    </div>

    <div className={compact ? 'space-y-0.5' : 'space-y-4'}>
      <div>
        <div className="font-bold">72. (A)</div>
        <p className={`${compact ? 'mt-0.5 pl-1.5' : 'mt-1 max-w-[46ch] pl-5'} text-ink-secondary`}>
          Along the incline, the component of gravitational acceleration is{' '}
          <span className="font-math italic text-ink">g</span> sin{' '}
          <span className="font-math italic text-ink">θ</span>. Hence,{' '}
          <span className="font-math italic text-ink">a = g</span> sin{' '}
          <span className="font-math italic text-ink">θ</span>.
        </p>
      </div>
      {!compact && (
        <div className="border-t border-[#EBF0F9] pt-3.5">
          <div className="font-bold">73. (A)</div>
          <p className="mt-1 max-w-[48ch] pl-5 text-ink-secondary">
            The two resistors <em className="font-math text-ink">R</em> are in series, so their
            equivalent is 2<em className="font-math text-ink">R</em>. This is in parallel with 2
            <em className="font-math text-ink">R</em>, so:
          </p>
          <div className="math-display mt-2 pl-5 text-[1.16rem]">
            <em>R</em>
            <sub>eq</sub> ={' '}
            <span className="math-frac">
              <span>2<em>R</em> × 2<em>R</em></span>
              <span>2<em>R</em> + 2<em>R</em></span>
            </span>{' '}
            = <strong><em>R</em></strong>
          </div>
        </div>
      )}
    </div>
  </div>
);

export const JeeMathsPagePreview: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <div
    className={`mx-auto flex h-full w-full flex-col justify-center bg-white text-ink ${
      compact ? 'p-2.5 text-[8px] leading-tight' : 'p-6 sm:p-8 text-[1.08rem] leading-relaxed'
    }`}
  >
    <div
      className={`border-b border-[#DCE4F2] font-display font-bold text-action ${
        compact ? 'mb-1.5 pb-1 text-[9px]' : 'mb-6 pb-2.5 text-[1.2rem]'
      }`}
    >
      Maths
    </div>

    <div className={compact ? 'space-y-1' : 'space-y-6'}>
      <div>
        <p className="font-semibold">
          <span className="mr-1.5 font-bold">72.</span>If 2<em>x</em> + 3 = 11, find <em>x</em>.
        </p>
        <div className={`${compact ? 'mt-1 space-y-0.5 pl-4' : 'mt-4 space-y-2 pl-8 font-math text-[1.15rem]'}`}>
          <div>(A) 2</div>
          <div>(B) 3</div>
          <div>(C) 4</div>
          <div>(D) 5</div>
        </div>
      </div>

      {!compact && (
        <div className="border-t border-[#EBF0F9] pt-5">
          <p className="font-semibold">
            <span className="mr-1.5 font-bold">73.</span>If <em>A</em> is a square matrix of order
            3 with |<em>A</em>| = 4, find |2 · adj(<em>A</em>)|.
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2 pl-8 font-math text-[1.08rem]">
            <div>(A) 32</div>
            <div>(B) 64</div>
            <div>(C) 128</div>
            <div>(D) 256</div>
          </div>
        </div>
      )}
    </div>
  </div>
);

export const JeeSolutionsPagePreview: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <div
    className={`mx-auto flex h-full w-full flex-col justify-center bg-white text-ink ${
      compact ? 'p-2.5 text-[8px] leading-tight' : 'p-6 sm:p-8 text-[1.08rem] leading-relaxed'
    }`}
  >
    <div
      className={`border-b border-[#DCE4F2] font-display font-bold text-action ${
        compact ? 'mb-1.5 pb-1 text-[9px]' : 'mb-6 pb-2.5 text-[1.2rem]'
      }`}
    >
      Solutions
    </div>

    <div className={compact ? 'space-y-1' : 'space-y-6'}>
      <div>
        <div className="font-bold">72.</div>
        <div className={`${compact ? 'mt-0.5 space-y-0.5 text-center' : 'mt-3 space-y-2 pl-8 font-math text-[1.35rem]'}`}>
          <div>2<em>x</em> + 3 = 11</div>
          <div>2<em>x</em> = 8</div>
          <div className="pt-1">
            <span
              className={`inline-block rounded-md border-2 border-action font-bold text-ink ${
                compact ? 'px-1.5 py-0.5 text-[8px]' : 'px-4 py-1 text-[1.35rem]'
              }`}
            >
              <em>x</em> = 4
            </span>
          </div>
        </div>
      </div>

      {!compact && (
        <div className="border-t border-[#EBF0F9] pt-5">
          <div className="font-bold">73. (C)</div>
          <div className="mt-2 space-y-1 pl-8 font-math text-[1.15rem] text-ink-secondary">
            <div>|2 · adj(<em>A</em>)| = 2³ · |<em>A</em>|³⁻¹ = 8 × 16</div>
            <div className="font-bold text-ink">= 128</div>
          </div>
        </div>
      )}
    </div>
  </div>
);
