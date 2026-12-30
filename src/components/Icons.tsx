import React from 'react';

interface MarkerUnderlineProps {
  children: React.ReactNode;
  className?: string;
  offsetClass?: string;
}

/**
 * Hand-drawn yellow marker underline (#FFC928) matching Build Guide 01.
 */
export const MarkerUnderline: React.FC<MarkerUnderlineProps> = ({
  children,
  className = '',
  offsetClass = '-bottom-[0.16em]',
}) => {
  return (
    <span className={`relative inline-block ${className}`}>
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 220 18"
        fill="none"
        preserveAspectRatio="none"
        className={`pointer-events-none absolute left-[-2%] ${offsetClass} h-[0.26em] min-h-[6px] max-h-[12px] w-[104%]`}
      >
        <path
          d="M4 11.5C44 6.2 128 3.6 216 9.2"
          stroke="#FFC928"
          strokeWidth="7.5"
          strokeLinecap="round"
          className="qwb-marker-path"
        />
      </svg>
    </span>
  );
};

export const CheckGreenBadge: React.FC<{ size?: 'sm' | 'md' | 'lg' }> = ({ size = 'md' }) => {
  const cls =
    size === 'sm'
      ? 'h-5 w-5'
      : size === 'lg'
        ? 'h-7 w-7'
        : 'h-6 w-6';
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-success text-white ${cls}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 16 16" fill="none" className="h-[62%] w-[62%]">
        <path
          d="M3.2 8.4L6.3 11.5L12.8 4.8"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
};

export const CheckGreenStroke: React.FC<{ className?: string }> = ({ className = 'h-5 w-5' }) => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    aria-hidden="true"
    className={`shrink-0 text-[#12B87A] ${className}`}
  >
    <path
      d="M4 10.6L8 14.6L16.2 5.6"
      stroke="currentColor"
      strokeWidth="2.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const SubjectIconTile: React.FC<{
  subject: 'physics' | 'chemistry' | 'biology' | 'maths';
  size?: 'sm' | 'md';
}> = ({ subject, size = 'md' }) => {
  const box = size === 'sm' ? 'h-8 w-8 rounded-lg' : 'h-12 w-12 rounded-xl';
  const iconCls = size === 'sm' ? 'h-5 w-5' : 'h-7 w-7';

  if (subject === 'physics') {
    return (
      <span className={`inline-flex shrink-0 items-center justify-center bg-[#E4EEFF] text-[#0B40F1] ${box}`} aria-hidden="true">
        <svg viewBox="0 0 32 32" fill="none" className={iconCls}>
          <ellipse cx="16" cy="16" rx="12" ry="4.6" stroke="currentColor" strokeWidth="2.1" transform="rotate(-30 16 16)" />
          <ellipse cx="16" cy="16" rx="12" ry="4.6" stroke="currentColor" strokeWidth="2.1" transform="rotate(30 16 16)" />
          <ellipse cx="16" cy="16" rx="12" ry="4.6" stroke="currentColor" strokeWidth="2.1" transform="rotate(90 16 16)" />
          <circle cx="16" cy="16" r="2.7" fill="#FFC928" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </span>
    );
  }
  if (subject === 'chemistry') {
    return (
      <span className={`inline-flex shrink-0 items-center justify-center bg-[#FFF3C9] text-[#0B40F1] ${box}`} aria-hidden="true">
        <svg viewBox="0 0 32 32" fill="none" className={iconCls}>
          <path d="M12.5 6H19.5M13.5 6V12.5L7.4 23.6C6.7 24.8 7.6 26.3 9 26.3H23C24.4 26.3 25.3 24.8 24.6 23.6L18.5 12.5V6" fill="#FFFFFF" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10.4 20.5H21.6L23.9 24.6C24.2 25.1 23.8 25.8 23.2 25.8H8.8C8.2 25.8 7.8 25.1 8.1 24.6L10.4 20.5Z" fill="#FFC928" />
          <circle cx="14" cy="18.2" r="1.3" fill="#0B40F1" />
          <circle cx="17.8" cy="16" r="1" fill="#0B40F1" />
        </svg>
      </span>
    );
  }
  if (subject === 'biology') {
    return (
      <span className={`inline-flex shrink-0 items-center justify-center bg-[#DDF9F2] text-[#0B40F1] ${box}`} aria-hidden="true">
        <svg viewBox="0 0 32 32" fill="none" className={iconCls}>
          <path d="M16 25C16 17 20.5 10.5 26 8.5C25.5 16.5 22 22 16 25Z" fill="#9CEAD5" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M16 25C16 19 12.5 14 7 12.5C7.5 18.5 11 22.5 16 25Z" fill="#DDF9F2" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M16 26V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </span>
    );
  }
  return (
    <span className={`inline-flex shrink-0 items-center justify-center bg-[#EFE8FF] text-[#6D28D9] ${box}`} aria-hidden="true">
      <svg viewBox="0 0 32 32" fill="none" className={iconCls}>
        <path d="M6.5 25H25.5V7L6.5 25Z" fill="#DDD6FE" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round" />
        <path d="M16 21.3H21.7V16L16 21.3Z" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      </svg>
    </span>
  );
};

export const UpiMark: React.FC<{ className?: string }> = ({ className = 'h-7 w-7' }) => (
  <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
    <rect x="6" y="3" width="24" height="30" rx="4" fill="#FFFFFF" stroke="#071435" strokeWidth="2.2" />
    <path d="M15.5 12L23 18L13.5 24L15.5 12Z" fill="#16A34A" />
    <path d="M14 14L20.5 19L12.5 24.5L14 14Z" fill="#F59E0B" />
  </svg>
);

export const LifebuoyIcon: React.FC<{ className?: string }> = ({ className = 'h-12 w-12' }) => (
  <svg viewBox="0 0 56 56" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
    <circle cx="28" cy="28" r="22" fill="#FFFFFF" stroke="#0B40F1" strokeWidth="2.6" />
    <circle cx="28" cy="28" r="10.5" fill="#E8F0FF" stroke="#0B40F1" strokeWidth="2.4" />
    <path d="M22 6.8L25 18M34 6.8L31 18M49.2 22L38 25M49.2 34L38 31M34 49.2L31 38M22 49.2L25 38M6.8 34L18 31M6.8 22L18 25" stroke="#0B40F1" strokeWidth="2.2" />
    <path d="M23.5 7.4C26.5 6.4 29.5 6.4 32.5 7.4L30.2 17.5C28.8 17 27.2 17 25.8 17.5L23.5 7.4Z" fill="#FFC928" />
    <path d="M48.6 23.5C49.6 26.5 49.6 29.5 48.6 32.5L38.5 30.2C39 28.8 39 27.2 38.5 25.8L48.6 23.5Z" fill="#FFC928" />
    <path d="M32.5 48.6C29.5 49.6 26.5 49.6 23.5 48.6L25.8 38.5C27.2 39 28.8 39 30.2 38.5L32.5 48.6Z" fill="#FFC928" />
    <path d="M7.4 32.5C6.4 29.5 6.4 26.5 7.4 23.5L17.5 25.8C17 27.2 17 28.8 17.5 30.2L7.4 32.5Z" fill="#FFC928" />
  </svg>
);

export const LightbulbIcon: React.FC<{ className?: string }> = ({ className = 'h-12 w-12' }) => (
  <svg viewBox="0 0 56 56" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
    <path d="M28 5V10M13 11L16.5 14.5M43 11L39.5 14.5M7 26H12M44 26H49" stroke="#FFC928" strokeWidth="3.2" strokeLinecap="round" />
    <path d="M28 15C21.37 15 16 20.1 16 26.4C16 30.5 18.2 34.1 21.5 36.2V39.5C21.5 40.6 22.4 41.5 23.5 41.5H32.5C33.6 41.5 34.5 40.6 34.5 39.5V36.2C37.8 34.1 40 30.5 40 26.4C40 20.1 34.63 15 28 15Z" fill="#DDF9F2" stroke="#007665" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M23 45.5H33M25 49.5H31" stroke="#007665" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M25 32.5V28L28 25L31 28V32.5" stroke="#007665" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
