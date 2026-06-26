import { profile } from "@/app/data/content";
import TypewriterName from "@/app/components/TypewriterName";

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh flex-col justify-center overflow-hidden px-6 pt-24 sm:pt-20">
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid items-end gap-12 md:grid-cols-12">
          <div className="md:col-span-8">
            <h2 className="mb-4 font-mono text-sm uppercase tracking-[0.2em] text-accent/60 md:text-base">
              {profile.title}
            </h2>
            <TypewriterName />
          </div>

          <div className="flex flex-col justify-end pb-4 md:col-span-4 md:pb-8">
            <p className="max-w-md border-l border-accent/15 pl-6 text-lg leading-relaxed text-muted md:text-xl">
              {profile.tagline}
            </p>
          </div>
        </div>

        {/* stats row */}
        <div className="mt-16 border-t border-neutral-900 pt-8 sm:mt-24 md:mt-32">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:gap-8">
              {profile.stats.map((stat, i) => (
                <div key={stat.label} className="flex items-center gap-6 md:gap-8">
                  {i > 0 ? (
                    <span className="hidden h-12 w-px bg-neutral-800 md:block" />
                  ) : null}
                  <div className="group">
                    <div className="mb-1 font-mono text-xs uppercase tracking-[0.2em] text-muted">
                      {stat.label}
                    </div>
                    <div className="text-xl font-bold text-text md:text-2xl">
                      <span className="text-accent/70">{stat.value}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#projects"
              className="group mt-4 flex items-center gap-2 py-1 text-text transition-colors hover:text-accent/80 md:mt-0"
            >
              <span className="text-xs font-bold uppercase tracking-widest">
                Explore Work
              </span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform group-hover:translate-y-1"
                aria-hidden="true"
              >
                <path d="M12 5v14" />
                <path d="m19 12-7 7-7-7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
