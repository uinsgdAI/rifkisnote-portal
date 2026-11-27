import { useState } from 'react';
import { ArrowRight, ChevronDown, Clock, ExternalLink } from 'lucide-react';
import {
  formatCurriculumCodes,
  isCurriculumLive,
  type CurriculumItem,
} from '../data/curricula';

interface CurriculumCardProps {
  curriculum: CurriculumItem;
}

export function CurriculumCard({ curriculum }: CurriculumCardProps) {
  const [topicsOpen, setTopicsOpen] = useState(false);
  const live = isCurriculumLive(curriculum);
  const codesText = formatCurriculumCodes(curriculum.codes);

  return (
    <article
      id={`curriculum-${curriculum.id}`}
      className={`flex h-full flex-col justify-between rounded-xl border-2 border-[#1D1A4A] bg-white p-6 shadow-[3px_4px_0_#B8B3FF] transition-all duration-150 ${
        live ? 'hover:-translate-y-1 hover:shadow-[5px_6px_0_#B8B3FF]' : ''
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-xs font-semibold tabular-nums text-[#5E588C]">
            {codesText}
          </span>

          {live ? (
            <span className="inline-flex items-center whitespace-nowrap rounded-md border border-[#1D1A4A] bg-[#B8B3FF]/30 px-2.5 py-0.5 text-xs font-semibold text-[#1D1A4A]">
              Live Portal
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-md border border-[#DCDAF0] bg-[#F7F6FC] px-2.5 py-0.5 text-xs font-semibold text-[#5E588C]">
              <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>Coming Soon</span>
            </span>
          )}
        </div>

        <h3 className="mt-3 text-xl font-bold tracking-tight text-[#1D1A4A]">
          {curriculum.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#5E588C]">
          {curriculum.description}
        </p>

        <div className="mt-4">
          <button
            type="button"
            onClick={() => setTopicsOpen((prev) => !prev)}
            aria-expanded={topicsOpen}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md text-xs font-semibold text-[#1D1A4A] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1A4A]"
          >
            <span>{live ? 'Included syllabus areas' : 'Preview planned topics'}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-150 ${
                topicsOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {topicsOpen && (
            <ul className="mt-2.5 space-y-1.5 rounded-lg border border-[#DCDAF0] bg-[#FAF9FF] p-3 text-xs text-[#1D1A4A]">
              {curriculum.plannedTopics.map((topic) => (
                <li key={topic} className="flex items-start gap-2">
                  <span aria-hidden="true" className="mt-0.5 font-mono text-[#5E588C]">
                    ·
                  </span>
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="mt-6 border-t border-[#DCDAF0] pt-4">
        <p className="mb-3 flex items-center justify-between font-mono text-xs text-[#5E588C]">
          <span>{curriculum.domainLabel}</span>
          {live && <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
        </p>

        {live ? (
          <a
            href={curriculum.url}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border-2 border-[#1D1A4A] bg-[#1D1A4A] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#27235E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1A4A]"
          >
            <span>{curriculum.actionLabel}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        ) : (
          <button
            type="button"
            disabled
            aria-disabled="true"
            title={`Planned launch at ${curriculum.url}`}
            className="inline-flex min-h-[44px] w-full cursor-not-allowed items-center justify-center gap-2 whitespace-nowrap rounded-lg border-2 border-[#DCDAF0] bg-[#F7F6FC] px-4 py-2.5 text-sm font-semibold text-[#5E588C]"
          >
            <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Coming Soon</span>
          </button>
        )}
      </div>
    </article>
  );
}
