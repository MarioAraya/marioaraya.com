// Server Component: terminal-command style section heading, e.g.
// "CAT /VAR/LOG/PROJECTS" with a trailing rule. Reused across sections.

export default function SectionHeading({
  command,
  id,
}: {
  command: string;
  id?: string;
}) {
  return (
    <div id={id} className="flex items-center gap-4 scroll-mt-20">
      <h2 className="font-mono text-2xl font-bold uppercase tracking-tight text-foreground sm:text-3xl">
        {command}
      </h2>
      <span className="h-px flex-1 bg-border" aria-hidden />
    </div>
  );
}
