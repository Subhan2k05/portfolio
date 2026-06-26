const links = [
  { href: "#about", label: "Philosophy" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

// Fixed vertical dot navigation on the left (desktop only), matching the reference.
export default function DotNav() {
  return (
    <div className="fixed left-6 top-1/2 z-50 hidden -translate-y-1/2 flex-col items-center gap-10 md:flex">
      <div className="relative flex flex-col gap-10">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="group relative flex h-2 w-2 items-center justify-center"
          >
            <span className="h-2 w-2 rounded-full bg-muted/40 transition-all duration-300 group-hover:scale-150 group-hover:bg-accent" />
            <span className="absolute left-6 whitespace-nowrap text-[10px] font-bold uppercase tracking-widest text-muted opacity-0 -translate-x-2 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
              {l.label}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
