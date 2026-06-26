import Image from "next/image";
import { projects } from "@/app/data/content";

function initials(name: string) {
  const words = name.trim().split(/\s+/);
  const raw = words.length > 1 ? words.slice(0, 2).map((w) => w[0]).join("") : name.slice(0, 2);
  return raw.toUpperCase();
}

const ArrowUpRight = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 7h10v10" />
    <path d="M7 17 17 7" />
  </svg>
);

export default function Projects() {
  const total = String(projects.length).padStart(2, "0");

  return (
    <section id="projects" className="bg-surface py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex items-end justify-between sm:mb-16 lg:mb-20">
          <h2 className="text-4xl font-bold tracking-tight text-text md:text-6xl">
            SELECTED <br /> WORKS
          </h2>
          <span className="hidden font-mono text-xl font-bold text-accent md:block">
            01 — {total}
          </span>
        </div>

        <div className="space-y-20 sm:space-y-28 lg:space-y-32">
          {projects.map((project, i) => {
            const reversed = i % 2 === 1;
            return (
              <div
                key={project.name}
                className="group grid items-center gap-8 md:grid-cols-12 md:gap-16"
              >
                {/* visual */}
                <div
                  className={`relative overflow-hidden md:col-span-7 ${
                    reversed ? "md:order-2" : ""
                  }`}
                >
                  {project.image ? (
                    <div className="overflow-hidden border border-neutral-800 bg-neutral-900">
                      <Image
                        src={project.image}
                        alt={project.name}
                        width={project.imageW ?? 1600}
                        height={project.imageH ?? 900}
                        unoptimized
                        sizes="(min-width: 768px) 58vw, 100vw"
                        className="h-auto w-full"
                      />
                    </div>
                  ) : (
                    <div className="relative flex h-[300px] items-center justify-center overflow-hidden bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 transition-all duration-700 group-hover:via-neutral-700 md:h-[400px]">
                      <div className="relative z-10 px-8 text-center">
                        <div className="mb-4 text-6xl font-extrabold tracking-tighter text-text/20 transition-colors group-hover:text-text/30 md:text-8xl">
                          {initials(project.name)}
                        </div>
                        <div className="mx-auto mb-4 h-px w-24 bg-accent/30 transition-colors group-hover:bg-accent/50" />
                        <p className="font-mono text-sm uppercase tracking-widest text-muted">
                          {project.subtitle}
                        </p>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-30" />
                    </div>
                  )}
                </div>

                {/* details */}
                <div
                  className={`md:col-span-5 ${
                    reversed ? "md:order-1 md:text-right" : ""
                  }`}
                >
                  <div
                    className={`mb-6 flex items-center gap-4 ${
                      reversed ? "md:justify-end" : ""
                    }`}
                  >
                    {reversed ? (
                      <>
                        <span className="font-mono text-sm text-accent">{project.year}</span>
                        <div className="h-[1px] w-12 bg-accent" />
                      </>
                    ) : (
                      <>
                        <div className="h-[1px] w-12 bg-accent" />
                        <span className="font-mono text-sm text-accent">{project.year}</span>
                      </>
                    )}
                  </div>

                  <div className="mb-4">
                    <h3 className="text-3xl font-bold text-text transition-colors group-hover:text-accent md:text-4xl">
                      {project.name}
                    </h3>
                    <p className="mb-3 mt-1 text-base font-normal text-text/60">
                      {project.subtitle}
                    </p>
                  </div>

                  <div className="mb-6">
                    <span className="inline-block border border-accent/30 px-3 py-1 font-mono text-xs uppercase tracking-wider text-accent/80">
                      {project.role}
                    </span>
                  </div>

                  <p className="mb-8 leading-relaxed text-muted">
                    {project.description}
                  </p>

                  <div
                    className={`mb-8 flex flex-wrap gap-2 ${
                      reversed ? "md:justify-end" : ""
                    }`}
                  >
                    {project.tech.map((t, ti) => (
                      <span
                        key={`${t}-${ti}`}
                        className="border border-neutral-800 px-3 py-1 text-xs uppercase tracking-wider text-neutral-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {project.liveUrl || project.codeUrl ? (
                    <div className={`flex gap-6 ${reversed ? "md:justify-end" : ""}`}>
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 py-1 text-sm font-bold uppercase tracking-widest transition-colors hover:text-accent"
                        >
                          View Live <ArrowUpRight />
                        </a>
                      ) : null}
                      {project.codeUrl ? (
                        <a
                          href={project.codeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 py-1 text-sm font-bold uppercase tracking-widest transition-colors hover:text-accent"
                        >
                          View Code <ArrowUpRight />
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
