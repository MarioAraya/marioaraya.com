// Server Component: skills rendered as a terminal `ls -la` window.
// Folders = proficiency buckets, chips = individual tools.
import SectionHeading from "./SectionHeading";
import { skills } from "@/data/skills";

export default function SkillsSection() {
  return (
    <section className="py-16">
      <SectionHeading id="skills" command="ls -la ~/skills" />

      <div className="mt-8 overflow-hidden rounded-lg border border-border bg-surface font-mono text-sm">
        {/* Terminal title bar */}
        <div className="flex items-center gap-2 border-b border-border bg-surface-raised px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-accent" aria-hidden />
          <span className="h-3 w-3 rounded-full bg-muted/50" aria-hidden />
          <span className="h-3 w-3 rounded-full bg-muted/50" aria-hidden />
          <span className="ml-3 text-xs text-muted">~/skills — zsh</span>
        </div>

        {/* Body */}
        <div className="space-y-6 p-5">
          <p className="text-muted">
            <span className="text-accent">op@node</span>
            <span> : ~/skills </span>
            <span className="text-accent">$</span> ls -la
          </p>

          {skills.map((group) => (
            <div key={group.dir} className="space-y-3">
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="text-accent">{group.perm}</span>
                <span className="text-muted">{group.size}</span>
                <span className="text-foreground">{group.dir}/</span>
                <span className="text-accent">{group.label}</span>
              </p>
              <ul className="flex flex-wrap gap-2 pl-1">
                {group.tools.map((tool) => (
                  <li
                    key={tool}
                    className="rounded border border-border bg-surface-raised px-3 py-1 text-xs text-foreground"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
