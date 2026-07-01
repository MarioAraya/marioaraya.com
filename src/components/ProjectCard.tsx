// Server Component: single project card. Left green border + mono title,
// matching the NULLTRACE project list style. Iframe demo modal lands later;
// for now "ver demo" opens the live subdomain.
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="border-l-2 border-accent py-2 pl-6">
      <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
        {project.category}
      </p>

      <h3 className="mt-3 font-mono text-2xl font-bold tracking-tight text-foreground">
        {project.title}
      </h3>

      <p className="mt-3 max-w-xl leading-relaxed text-muted">
        {project.description}
      </p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <li
            key={tech}
            className="rounded border border-border bg-surface px-3 py-1 font-mono text-xs text-muted"
          >
            {tech}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap items-center gap-5 font-mono text-sm">
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent transition-opacity hover:opacity-80"
        >
          ./ver-demo →
        </a>
        {project.repo && (
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted transition-colors hover:text-foreground"
          >
            git clone
          </a>
        )}
      </div>
    </article>
  );
}
