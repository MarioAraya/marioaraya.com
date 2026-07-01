// Server Component: projects section — heading + card list from data.
import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";
import { projects } from "@/data/projects";

export default function ProjectsSection() {
  return (
    <section className="py-16">
      <SectionHeading id="proyectos" command="cat /var/log/projects" />

      <div className="mt-10 space-y-12">
        {projects.map((project) => (
          <ProjectCard key={project.key} project={project} />
        ))}
      </div>
    </section>
  );
}
