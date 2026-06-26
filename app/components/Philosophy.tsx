import { philosophy, skills } from "@/app/data/content";

// The reference site's #about section: Philosophy + Skills side by side.
export default function Philosophy() {
  return (
    <section id="about" className="border-b border-neutral-900 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h3 className="mb-8 text-3xl font-bold text-text">PHILOSOPHY</h3>
            <p className="mb-8 text-lg leading-loose text-muted">{philosophy}</p>
          </div>

          <div>
            <h3 className="mb-8 text-3xl font-bold text-text">SKILLS</h3>
            <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
              {skills.map((group) => (
                <div key={group.label}>
                  <h4 className="mb-6 border-b border-accent/20 pb-3 font-mono text-sm font-bold uppercase tracking-widest text-accent/80">
                    {group.label}
                  </h4>
                  <ul className="space-y-3">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="text-base font-semibold text-text transition-colors hover:text-accent/80"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
