import { useCallback, useState } from 'react';
import { CommitteesSection } from './components/CommitteesSection';
import { CountryMatrixSection } from './components/CountryMatrixSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { RegistrationSection } from './components/RegistrationSection';
import { CommitteeId } from './data/apemunData';

export default function App() {
  const [matrixFilter, setMatrixFilter] = useState<'ALL' | CommitteeId>('ALL');
  const [preferredFirst, setPreferredFirst] = useState<{
    committeeId: CommitteeId;
    portfolio?: string;
  } | null>(null);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleExploreMatrix = useCallback(
    (committeeId: CommitteeId) => {
      setMatrixFilter(committeeId);
      scrollToSection('matrix');
    },
    [scrollToSection]
  );

  const handleSelectCommitteeForReg = useCallback(
    (committeeId: CommitteeId) => {
      setPreferredFirst({ committeeId });
      scrollToSection('registration');
    },
    [scrollToSection]
  );

  const handleSelectPortfolio = useCallback(
    (committeeId: CommitteeId, portfolio: string) => {
      setPreferredFirst({ committeeId, portfolio });
      scrollToSection('registration');
    },
    [scrollToSection]
  );

  return (
    <div className="min-h-screen bg-[#F6F4EF] text-[#2F2A25]">
      <Header onNavigate={scrollToSection} />

      <main>
        <Hero
          onRegisterClick={() => scrollToSection('registration')}
          onExploreCommittees={() => scrollToSection('committees')}
        />

        <CommitteesSection
          onExploreMatrix={handleExploreMatrix}
          onSelectForRegistration={handleSelectCommitteeForReg}
        />

        <CountryMatrixSection
          activeFilter={matrixFilter}
          onFilterChange={setMatrixFilter}
          selectedPortfolio={
            preferredFirst?.portfolio
              ? {
                  committeeId: preferredFirst.committeeId,
                  portfolio: preferredFirst.portfolio,
                }
              : null
          }
          onSelectPortfolio={handleSelectPortfolio}
        />

        <FaqSection />

        <RegistrationSection preferredFirst={preferredFirst} />
      </main>

      <Footer onNavigate={scrollToSection} />
    </div>
  );
}
