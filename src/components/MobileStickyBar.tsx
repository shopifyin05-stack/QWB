import React, { useEffect, useState } from 'react';
import { Eye, ArrowRight } from 'lucide-react';
import { Language } from '../data/qwbData';

interface MobileStickyBarProps {
  lang: Language;
  onOpenSampleModal: () => void;
}

const MobileStickyBar: React.FC<MobileStickyBarProps> = ({ lang, onOpenSampleModal }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-30 sm:hidden bg-white/95 backdrop-blur-md border-t border-paper-line shadow-[0_-6px_24px_rgba(13,37,55,0.08)] px-3 pt-2.5 safe-pb"
      aria-label="Quick actions"
    >
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onOpenSampleModal}
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border border-navy/20 bg-paper text-navy text-xs font-bold"
        >
          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{lang === 'hinglish' ? 'Free Sample' : 'Free Sample'}</span>
        </button>
        <a
          href="#pricing"
          className="flex-[1.3] inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-navy text-white text-xs font-bold"
        >
          <span>{lang === 'hinglish' ? 'Get PDF — ₹149+' : 'Get PDF — ₹149+'}</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
};

export default MobileStickyBar;
