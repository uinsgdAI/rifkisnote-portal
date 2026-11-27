import { ArrowRight } from 'lucide-react';
import { getPrimaryCurriculum } from '../data/curricula';

export function Hero() {
  const primary = getPrimaryCurriculum();

  return (
    <section
      id="top"
      className="border-b border-[#DCDAF0] bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-wide text-[#5E588C] sm:text-sm">
            rifkisnote.my.id · International Mathematics Revision Hub
          </p>

          <h1 className="mt-3 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#1D1A4A] [text-wrap:balance] sm:text-4xl lg:text-5xl">
            Clear, fast mathematics revision for international exams.
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#5E588C] sm:text-lg">
            Rifki&apos;s Notes brings together concise syllabus notes, worked past papers, topical
            practice sets, formula sheets, and interactive math tools — completely free and built
            for distraction-free study.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={primary.url}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border-2 border-[#1D1A4A] bg-[#1D1A4A] px-6 py-3 text-sm font-semibold text-white shadow-[3px_4px_0_#B8B3FF] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#27235E] hover:shadow-[4px_5px_0_#B8B3FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1A4A] active:translate-y-0 sm:text-base"
            >
              <span>Open Cambridge IGCSE</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href="#curricula"
              className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-xl border-2 border-[#DCDAF0] bg-white px-5 py-3 text-sm font-semibold text-[#1D1A4A] transition-colors duration-150 hover:border-[#1D1A4A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1A4A] sm:text-base"
            >
              View all curricula
            </a>
          </div>

          <dl className="mx-auto mt-9 grid max-w-xl grid-cols-3 gap-4 border-t border-[#DCDAF0] pt-6">
            <div>
              <dt className="text-xs font-medium text-[#5E588C]">IGCSE Portal</dt>
              <dd className="mt-1 font-mono text-sm font-semibold tabular-nums text-[#1D1A4A]">
                0580 · 0606
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[#5E588C]">AS &amp; A Level</dt>
              <dd className="mt-1 font-mono text-sm font-semibold tabular-nums text-[#1D1A4A]">
                9709 · 9231
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[#5E588C]">IB Diploma</dt>
              <dd className="mt-1 font-mono text-sm font-semibold text-[#1D1A4A]">
                AA · AI
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
