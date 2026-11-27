import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CurriculumSection } from './components/CurriculumSection';
import { HighlightsStrip } from './components/HighlightsStrip';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1D1A4A]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <CurriculumSection />
        <HighlightsStrip />
      </main>
      <Footer />
    </div>
  );
}
