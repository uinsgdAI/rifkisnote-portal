import { CURRICULA, getCurriculumHref, isCurriculumLive } from '../data/curricula';

export function Footer() {
  return (
    <footer className="border-t border-[#DCDAF0] bg-white py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p className="text-sm font-medium text-[#5E588C]">
          &copy; Rifki&apos;s Notes &middot; Free Mathematics Revision Hub
        </p>

        <nav aria-label="Subdomain quick links" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {CURRICULA.map((item) => {
            const live = isCurriculumLive(item);
            return (
              <a
                key={item.id}
                href={getCurriculumHref(item)}
                className="inline-flex items-center gap-1.5 whitespace-nowrap font-mono text-xs font-medium text-[#1D1A4A] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1A4A]"
              >
                <span>{item.domainLabel}</span>
                {!live && <span className="font-sans text-[#5E588C]">(Soon)</span>}
              </a>
            );
          })}
        </nav>
      </div>
    </footer>
  );
}
