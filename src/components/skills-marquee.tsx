const MARQUEE_ITEMS = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Chakra UI",
  "Shadcn UI",
  "Redux Toolkit",
  "React Router",
  "React Hook Form",
  "Frappe React SDK",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "MongoDB",
  "Python",
  "AWS EC2",
  "Docker",
  "Bitbucket",
  "GitHub",
  "Vercel",
  "Agentic AI",
  "Claude Code",
  "Cursor AI",
];

export function SkillsMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="marquee-wrap mx-auto max-w-6xl px-4 py-1 sm:px-6">
      <div className="marquee-mask overflow-hidden py-1.5">
        <div className="marquee-track flex w-max items-center gap-3">
          {repeated.map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-900/[0.08] bg-white px-4 py-2 font-mono text-xs font-medium text-slate-700 shadow-2xs"
            >
              <span className="size-1.5 rounded-full bg-[#1d4ed8]/60" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
