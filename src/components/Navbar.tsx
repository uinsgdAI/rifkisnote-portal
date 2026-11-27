import { CURRICULA, getCurriculumHref, isCurriculumLive } from '../data/curricula';

export function Navbar() {
  return (
    <header className="border-b border-[#DCDAF0] bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex min-w-0 items-center gap-2 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1A4A] sm:gap-3"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 border-[#1D1A4A] bg-white font-mono text-xs font-semibold text-[#1D1A4A] shadow-[2px_2px_0_#B8B3FF] transition-transform duration-150 group-hover:-translate-y-0.5 sm:h-9 sm:w-9 sm:text-sm"
          >
            f(x)
          </span>
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="whitespace-nowrap text-sm font-extrabold tracking-tight text-[#1D1A4A] sm:text-lg">
              Rifki&apos;s Notes
            </span>
            <span className="hidden whitespace-nowrap text-xs font-medium text-[#5E588C] sm:block">
              Free Mathematics Notes &amp; Past Papers
            </span>
          </span>
        </a>

        <nav aria-label="Curriculum portals" className="flex shrink-0 items-center gap-1.5 sm:gap-6">
          {CURRICULA.map((item) => {
            const live = isCurriculumLive(item);
            return (
              <a
                key={item.id}
                href={getCurriculumHref(item)}
                className="inline-flex min-h-[40px] items-center whitespace-nowrap shrink-0 rounded-md px-1 text-[11px] font-semibold text-[#1D1A4A] underline-offset-4 transition-colors hover:text-[#5E588C] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1A4A] sm:px-2 sm:text-sm"
                title={live ? `Open ${item.title} (${item.domainLabel})` : `${item.title} — Coming Soon`}
              >
                {item.shortTitle}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
