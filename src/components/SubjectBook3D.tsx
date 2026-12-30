import React from 'react';
import { SubjectId } from '../data/catalog';

interface SubjectBook3DProps {
  subject: SubjectId;
  examLabel: 'NEET UG' | 'JEE Main';
  className?: string;
}

const BOOK_THEMES: Record<
  SubjectId,
  {
    bg: string;
    front: string;
    frontDark: string;
    spine: string;
    title: string;
  }
> = {
  physics: {
    bg: '#E8F0FF',
    front: '#0B40F1',
    frontDark: '#072DB8',
    spine: '#06269A',
    title: 'PHYSICS',
  },
  chemistry: {
    bg: '#FFF5D6',
    front: '#C46C08',
    frontDark: '#9A4F04',
    spine: '#844103',
    title: 'CHEMISTRY',
  },
  biology: {
    bg: '#EBE4FD',
    front: '#4D288C',
    frontDark: '#361A69',
    spine: '#2D1457',
    title: 'BIOLOGY',
  },
  maths: {
    bg: '#ECE9FE',
    front: '#4338CA',
    frontDark: '#312E81',
    spine: '#27236A',
    title: 'MATHS',
  },
};

/**
 * Pure CSS + SVG 3D tilted hardcover textbook matching the exact camera angle,
 * lighting, spine bevel, white pages, and shadow of the PDF's book covers.
 */
export const SubjectBook3D: React.FC<SubjectBook3DProps> = ({
  subject,
  examLabel,
  className = '',
}) => {
  const t = BOOK_THEMES[subject];

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden ${className}`}
      style={{ backgroundColor: t.bg }}
      aria-label={`${examLabel} ${t.title} cover`}
    >
      {/* Ground contact shadow matching PDF book renders */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[12%] left-[22%] h-[42%] w-[44%] -rotate-[14deg] rounded-full opacity-25 blur-xl"
        style={{ background: '#071435' }}
      />
      <div
        className="qwb-float-slow relative"
        style={{
          width: '41%',
          minWidth: '132px',
          maxWidth: '176px',
          aspectRatio: '0.73',
        }}
      >
        <div
          className="relative h-full w-full"
          style={{
            transform: 'rotate(-10.5deg) skewY(-2deg)',
            transformOrigin: 'center center',
          }}
        >
        {/* Left spine bevel */}
        <div
          aria-hidden="true"
          className="absolute inset-y-[1px] -left-[12px] w-[14px] rounded-l-[5px]"
          style={{
            background: `linear-gradient(90deg, ${t.spine} 0%, ${t.frontDark} 70%, ${t.spine} 100%)`,
            boxShadow: '-3px 6px 14px rgba(7,20,53,0.22)',
          }}
        />
        {/* Bottom creamy paper pages edge */}
        <div
          aria-hidden="true"
          className="absolute -bottom-[11px] left-[-6px] right-[3px] h-[14px] rounded-b-[4px] border-b border-r"
          style={{
            background:
              'repeating-linear-gradient(to bottom, #F4F1EA 0px, #F4F1EA 1.5px, #E3DFD5 1.5px, #E3DFD5 2.5px)',
            borderColor: t.spine,
            transform: 'skewX(-28deg)',
            boxShadow: '0 8px 14px -4px rgba(7,20,53,0.25)',
          }}
        />
        {/* Main hardcover front */}
        <div
          className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-r-[4px] rounded-l-[2px] p-4 text-white"
          style={{
            background: `linear-gradient(155deg, ${t.front} 0%, ${t.frontDark} 100%)`,
            boxShadow: 'inset 3px 0 0 rgba(255,255,255,0.14), inset -1px 0 0 rgba(0,0,0,0.12)',
          }}
        >
          {/* Top spine crease line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-[6px] w-[2px] bg-black/15"
          />
          {/* Small white QWB lockup */}
          <div className="relative z-10 flex items-center gap-1 pl-1">
            <svg width="16" height="15" viewBox="0 0 42 40" fill="none" aria-hidden="true">
              <path
                d="M2.5 5.5C9.2 2.2 15.8 3.6 21 8.4C26.2 3.6 32.8 2.2 39.5 5.5V29.5C33.6 27.1 27.9 27.6 23.2 30.8L29.6 37.2L18.4 31.8C13.1 28 7.7 27.4 2.5 29.5V5.5Z"
                fill="#FFFFFF"
              />
              <path d="M21 11.5V25.5" stroke={t.front} strokeWidth="2.8" strokeLinecap="round" />
            </svg>
            <div className="leading-none">
              <div className="font-display text-[11px] font-extrabold tracking-tight text-white">
                QWB
              </div>
              <div className="text-[4.6px] font-semibold tracking-tight text-white/90">
                Question Wala Banks
              </div>
            </div>
          </div>

          {/* Center subject title */}
          <div className="relative z-10 mt-2 pl-1">
            <div
              className={`font-display font-extrabold uppercase tracking-[-0.03em] text-white ${
                t.title.length > 7 ? 'text-[17px]' : 'text-[22px]'
              } leading-none`}
            >
              {t.title}
            </div>
            <div className="mt-1 text-[8px] font-semibold uppercase tracking-[0.08em] text-white/80">
              {examLabel}
            </div>
          </div>

          {/* Crisp lower motif SVG */}
          <div aria-hidden="true" className="relative z-0 -mx-4 -mb-4 flex h-[48%] items-end justify-end overflow-hidden pr-2 pb-1">
            {subject === 'physics' && (
              <svg viewBox="0 0 120 90" fill="none" className="h-[108%] w-[108%] opacity-90">
                <ellipse cx="72" cy="54" rx="52" ry="18" stroke="white" strokeWidth="2.2" transform="rotate(-24 72 54)" />
                <ellipse cx="72" cy="54" rx="52" ry="18" stroke="white" strokeWidth="2.2" transform="rotate(24 72 54)" />
                <ellipse cx="72" cy="54" rx="52" ry="18" stroke="white" strokeWidth="2.2" transform="rotate(86 72 54)" />
                <circle cx="72" cy="54" r="4.5" fill="white" />
                <circle cx="32" cy="40" r="3" fill="white" />
                <circle cx="106" cy="46" r="3" fill="white" />
              </svg>
            )}
            {subject === 'chemistry' && (
              <svg viewBox="0 0 120 96" fill="none" className="h-[98%] w-[98%] opacity-90">
                <path d="M52 12H74M56 12V36L30 82H96L70 36V12" stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M40 64C54 58 72 70 86 62" stroke="white" strokeWidth="2.1" strokeLinecap="round" />
                <circle cx="58" cy="50" r="3.5" stroke="white" strokeWidth="2" />
                <circle cx="70" cy="72" r="2.8" stroke="white" strokeWidth="2" />
                <circle cx="50" cy="74" r="2.2" stroke="white" strokeWidth="2" />
              </svg>
            )}
            {subject === 'maths' && (
              <svg viewBox="0 0 120 96" fill="none" className="h-[100%] w-[100%] opacity-90">
                <path d="M18 86H106V20L18 86Z" stroke="white" strokeWidth="2.5" strokeLinejoin="round" />
                <path d="M52 72H90V44L52 72Z" stroke="white" strokeWidth="2" strokeLinejoin="round" />
                <path d="M34 86V79M46 86V79M58 86V79M70 86V79M82 86V79M94 86V79" stroke="white" strokeWidth="2" />
                <path d="M24 44A34 34 0 0 1 68 24" stroke="white" strokeWidth="2" strokeDasharray="3 3" />
              </svg>
            )}
          </div>
        </div>
        </div>
      </div>
    </div>
  );
};
