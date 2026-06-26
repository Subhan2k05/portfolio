import { experience } from "@/app/data/content";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:py-24">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 className="mb-2 text-4xl font-bold text-text">EXPERIENCE</h2>
          <p className="text-muted">Professional trajectory.</p>
        </div>

        <div className="space-y-12 md:col-span-8">
          {experience.map((job) => (
            <div
              key={`${job.company}-${job.role}`}
              className="relative border-l border-neutral-800 pl-6 transition-colors duration-300 hover:border-accent sm:pl-8"
            >
              <span className="absolute -left-[7px] top-6 h-3.5 w-3.5 rounded-full border-3 border-accent bg-base" />
              {/* faint dark backing + blur keep the text crisp; on the inner
                  wrapper so it never clips the ring above */}
              <div className="rounded-xl bg-base/40 px-5 py-4 backdrop-blur-sm">
                <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                  <h3 className="text-2xl font-bold text-text">{job.role}</h3>
                  {job.period ? (
                    <span className="shrink-0 self-start rounded-md border border-accent/20 bg-accent/5 px-3 py-1 font-mono text-xs uppercase tracking-widest text-accent md:self-auto">
                      {job.period}
                    </span>
                  ) : null}
                </div>
                <h4 className="mb-6 text-lg font-medium text-neutral-400">
                  {job.company}
                </h4>
                <p className="text-sm leading-relaxed text-text">
                  {job.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
