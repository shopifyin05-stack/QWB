import React from 'react';

interface QwbLogoProps {
  inverted?: boolean;
  compact?: boolean;
  className?: string;
}

export const QwbLogo: React.FC<QwbLogoProps> = ({
  inverted = false,
  compact = false,
  className = '',
}) => {
  const iconFill = inverted ? '#FFFFFF' : '#0B40F1';
  const pageFill = inverted ? '#071435' : '#FFFFFF';
  const textColor = inverted ? 'text-white' : 'text-ink';
  const subColor = inverted ? 'text-white/90' : 'text-ink';

  return (
    <span className={`inline-flex items-center gap-2 select-none ${className}`}>
      <svg
        width={compact ? 34 : 40}
        height={compact ? 34 : 40}
        viewBox="0 0 42 40"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer speech-bubble + open book silhouette */}
        <path
          d="M2.5 5.5C9.2 2.2 15.8 3.6 21 8.4C26.2 3.6 32.8 2.2 39.5 5.5V29.5C33.6 27.1 27.9 27.6 23.2 30.8L29.6 37.2L18.4 31.8C13.1 28 7.7 27.4 2.5 29.5V5.5Z"
          fill={iconFill}
          stroke={iconFill}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Inner open book pages */}
        <path
          d="M7.5 9.6C11.9 7.8 16.5 8.8 21 12.2C25.5 8.8 30.1 7.8 34.5 9.6V24.6C30 23.1 25.3 23.8 21 26.8C16.7 23.8 12 23.1 7.5 24.6V9.6Z"
          fill={pageFill}
        />
        <path
          d="M21 12.2V26.8"
          stroke={iconFill}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-[-0.04em] ${
            compact ? 'text-[1.45rem]' : 'text-[1.72rem]'
          } leading-[0.92] ${textColor}`}
        >
          QWB
        </span>
        <span
          className={`mt-[2px] font-sans font-bold tracking-[-0.01em] ${
            compact ? 'text-[0.625rem]' : 'text-[0.69rem]'
          } leading-none ${subColor}`}
        >
          Question Wala Banks
        </span>
      </span>
    </span>
  );
};
