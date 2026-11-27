import { CURRICULA } from '../data/curricula';
import { CurriculumCard } from './CurriculumCard';

export function CurriculumSection() {
  return (
    <section id="curricula" className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-[#1D1A4A] sm:text-3xl">
            Curriculum Portals
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#5E588C] sm:text-base">
            Each examination board lives on its own dedicated subdomain so notes, past papers,
            and tools load rapidly without clutter.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {CURRICULA.map((curriculum) => (
            <CurriculumCard key={curriculum.id} curriculum={curriculum} />
          ))}
        </div>
      </div>
    </section>
  );
}
