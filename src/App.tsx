import { ClassicsSection } from './components/ClassicsSection';
import { CravingBuilder } from './components/CravingBuilder';
import { HeroSection } from './components/HeroSection';
import { LocationFooter } from './components/LocationFooter';
import { MarqueeRibbon } from './components/MarqueeRibbon';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { ScrollChrome } from './components/ScrollChrome';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#0D0D0D] text-neutral-100">
      {/* Textura sutil tipo pizarra gourmet */}
      <div
        aria-hidden="true"
        className="slate-grain-overlay pointer-events-none fixed inset-0 z-10"
      />

      <ScrollChrome />
      <Navbar />

      <main className="relative z-10">
        <HeroSection />
        <MarqueeRibbon />
        <ClassicsSection />
        <CravingBuilder />
        <MenuSection />
      </main>

      <LocationFooter />
    </div>
  );
}
