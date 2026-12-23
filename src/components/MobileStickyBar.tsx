import React, { useEffect, useState } from 'react';
import { Language } from '../data/qwbData';

interface MobileStickyBarProps {
  lang: Language;
  onOpenSampleModal: () => void;
}

const MobileStickyBar: React.FC<MobileStickyBarProps> = ({ lang, onOpenSampleModal }) => {
  const [pastHero, setPastHero] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Automatically hide sticky bar when footer is visible so it never overlaps footer links
  useEffect(() => {
    const footer = document.getElementById('site-footer');
    if (!footer || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => setFooterVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  if (!pastHero || footerVisible) return null;

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-30 sm:hidden bg-white border-t border-line px-4 pt-2.5 safe-pb"
      aria-label="Quick actions"
    >
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenSampleModal}
          className="flex-1 py-2.5 px-3 rounded-md border border-line-strong text-ink text-xs font-semibold"
        >
          {lang === 'hinglish' ? 'Sample PDF' : 'Sample PDF'}
        </button>
        <a
          href="#pricing"
          className="flex-[1.3] text-center py-2.5 px-3 rounded-md bg-brand text-white text-xs font-semibold"
        >
          {lang === 'hinglish' ? 'Buy PDF — ₹149+' : 'Buy PDF — ₹149+'}
        </a>
      </div>
    </div>
  );
};

export default MobileStickyBar;
