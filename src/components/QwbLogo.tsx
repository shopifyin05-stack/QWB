import React from 'react';

interface QwbLogoProps {
  /** "dark" for light backgrounds (default), "light" for dark navy footer/toolbars */
  variant?: 'dark' | 'light';
  /** Compact icon+wordmark size */
  size?: 'sm' | 'md';
  showSubtitle?: boolean;
}

const QwbLogo: React.FC<QwbLogoProps> = ({
  variant = 'dark',
  size = 'md',
  showSubtitle = true,
}) => {
  const isLight = variant === 'light';
  const bodyFill = isLight ? '#FFFFFF' : '#0D2537';
  const foldFill = isLight ? '#CBD5E1' : '#254E6E';
  const glyphStroke = isLight ? '#0D2537' : '#FFFFFF';
  const wordColor = isLight ? 'text-white' : 'text-brand';
  const subColor = isLight ? 'text-white/65' : 'text-ink-muted';

  const markSize = size === 'sm' ? 'w-7 h-7' : 'w-8 h-8 sm:w-9 sm:h-9';
  const titleSize = size === 'sm' ? 'text-[15px]' : 'text-[17px] sm:text-[18px]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      {/* Geometric PDF-page monogram mark */}
      <svg
        viewBox="0 0 36 36"
        className={`${markSize} shrink-0`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Document silhouette with clean top-right fold */}
        <path
          d="M23.5 2H8.5C5.18629 2 2.5 4.68629 2.5 8V28C2.5 31.3137 5.18629 34 8.5 34H27.5C30.8137 34 33.5 31.3137 33.5 28V12L23.5 2Z"
          fill={bodyFill}
        />
        {/* Crisp folded corner */}
        <path
          d="M23.5 2V9C23.5 10.6569 24.8431 12 26.5 12H33.5L23.5 2Z"
          fill={foldFill}
        />
        {/* Precision geometric Q glyph */}
        <circle
          cx="17"
          cy="19.5"
          r="6.25"
          stroke={glyphStroke}
          strokeWidth="3.1"
        />
        <path
          d="M20.6 23.1L24.8 27.3"
          stroke={glyphStroke}
          strokeWidth="3.1"
          strokeLinecap="square"
        />
      </svg>

      {/* Editorial Wordmark */}
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-[-0.04em] ${titleSize} ${wordColor}`}
        >
          QWB
        </span>
        {showSubtitle && (
          <span
            className={`font-sans text-[8px] sm:text-[8.5px] font-semibold uppercase tracking-[0.17em] mt-[2px] ${subColor}`}
          >
            Question Bank
          </span>
        )}
      </span>
    </span>
  );
};

export default QwbLogo;
