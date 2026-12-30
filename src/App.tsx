import { ProgressIndicator, AmbientGlow } from '@/components/ui';
import NavPill from '@/components/NavPill';
import Hero from '@/components/Hero';
import KpiSection from '@/components/KpiSection';
import MonthlyChartSection from '@/components/MonthlyChartSection';
import TugOfWarSection from '@/components/TugOfWarSection';
import PartnerMapSection from '@/components/PartnerMapSection';
import ImportStructureSection from '@/components/ImportStructureSection';
import MacroSection from '@/components/MacroSection';
import QuizSection from '@/components/QuizSection';
import Footer from '@/components/Footer';

function App() {
  return (
    <div className="relative min-h-screen bg-obsidian-950 text-slate-50 antialiased">
      <AmbientGlow />
      <ProgressIndicator />
      <NavPill />

      <main className="relative">
        <Hero />
        <KpiSection />
        <MonthlyChartSection />
        <TugOfWarSection />
        <PartnerMapSection />
        <ImportStructureSection />
        <MacroSection />
        <QuizSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
