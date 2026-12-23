import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TopicExplorer from './components/TopicExplorer';
import SamplePdfPreview from './components/SamplePdfPreview';
import TrustAndParents from './components/TrustAndParents';
import PricingSection from './components/PricingSection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import MobileStickyBar from './components/MobileStickyBar';
import SamplePdfModal from './components/SamplePdfModal';
import PaymentModal from './components/PaymentModal';
import { BankPackage, ExamType, Language, SubjectId } from './data/qwbData';

function App() {
  const [lang, setLang] = useState<Language>('hinglish');
  const [exam, setExam] = useState<ExamType>('neet');
  const [sampleOpen, setSampleOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<{
    pkg: BankPackage;
    subject?: SubjectId;
  } | null>(null);

  const handleSelectPackage = (pkg: BankPackage, chosenSubject?: SubjectId) => {
    setSelectedOrder({ pkg, subject: chosenSubject });
  };

  const scrollToPricing = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-ink flex flex-col">
      <Header lang={lang} onToggleLang={setLang} />

      <main id="main-content" className="flex-1">
        <Hero
          lang={lang}
          exam={exam}
          onExamChange={setExam}
          onOpenSampleModal={() => setSampleOpen(true)}
        />

        <TopicExplorer lang={lang} exam={exam} onExamChange={setExam} />

        <SamplePdfPreview
          lang={lang}
          onOpenSampleModal={() => setSampleOpen(true)}
        />

        <TrustAndParents lang={lang} />

        <PricingSection
          lang={lang}
          exam={exam}
          onExamChange={setExam}
          onSelectPackage={handleSelectPackage}
          onOpenSampleModal={() => setSampleOpen(true)}
        />

        <FaqSection lang={lang} />
      </main>

      <Footer lang={lang} onOpenSampleModal={() => setSampleOpen(true)} />

      <MobileStickyBar
        lang={lang}
        onOpenSampleModal={() => setSampleOpen(true)}
      />

      <SamplePdfModal
        open={sampleOpen}
        lang={lang}
        onClose={() => setSampleOpen(false)}
        onGoToPricing={scrollToPricing}
      />

      <PaymentModal
        pkg={selectedOrder?.pkg ?? null}
        exam={exam}
        chosenSubject={selectedOrder?.subject}
        lang={lang}
        onClose={() => setSelectedOrder(null)}
      />
    </div>
  );
}

export default App;
