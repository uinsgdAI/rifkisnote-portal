import { BookOpen, CheckCircle2, FileText, Layers } from 'lucide-react';
import type { ComponentType } from 'react';

interface HighlightItem {
  title: string;
  description: string;
  icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}

const HIGHLIGHTS: HighlightItem[] = [
  {
    title: 'Structured Syllabus Notes',
    description:
      'Topic-by-topic summaries mapped directly to current exam board specifications and key formulas.',
    icon: BookOpen,
  },
  {
    title: 'Past Papers Archive',
    description:
      'Clean access to past exam papers and mark schemes organized by year, session, and paper variant.',
    icon: FileText,
  },
  {
    title: 'Topical Practice',
    description:
      'Focused question sets grouped by syllabus objective so you can drill specific concepts efficiently.',
    icon: Layers,
  },
  {
    title: 'Free & Ad-Free Access',
    description:
      'Built for students worldwide with zero paywalls, pop-up ads, or required account sign-ups.',
    icon: CheckCircle2,
  },
];

export function HighlightsStrip() {
  return (
    <section
      aria-labelledby="highlights-heading"
      className="border-t border-[#DCDAF0] bg-[#FAF9FF]/60 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            id="highlights-heading"
            className="text-xl font-bold tracking-tight text-[#1D1A4A] sm:text-2xl"
          >
            Built for Focused Exam Preparation
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#5E588C]">
            Every Rifki&apos;s Notes portal follows the same clean layout and lightweight reading
            experience.
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl border border-[#DCDAF0] bg-white p-5 transition-colors duration-150 hover:border-[#1D1A4A]"
              >
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DCDAF0] bg-[#FAF9FF] text-[#1D1A4A]">
                  <Icon className="h-4 w-4" aria-hidden={true} />
                </div>
                <h3 className="mt-3.5 text-base font-bold text-[#1D1A4A]">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5E588C]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
