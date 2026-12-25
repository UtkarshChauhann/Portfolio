import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectArt } from "@/components/ui/ProjectArt";

export function Projects() {
  return (
    <section id="projects" className="section shell" aria-labelledby="project-heading">
      <p className="eyebrow"><span className="rule" />01 / Selected work</p>
      <h2 id="project-heading">Featured projects<span>.</span></h2>
      <div className="project-grid">
        {projects.map(project => (
          <article key={project.id} className={`work-card theme-${project.id}`}>
              <div className="card-top">
                <div>
                  <h3><Link className="case-link" href={`/projects/${project.id}`}>{project.name}<span className="sr-only"> case study</span></Link></h3>
                  <p className="card-category">{project.pitch}</p>
                </div>
                <ProjectArt id={project.id} />
              </div>
              <p className="card-description">{project.description}</p>
              {project.status && <span className="work-status">{project.status}</span>}
              <div className="card-bottom">
                <ul className="tags">{project.stackGroups.slice(0, 4).map(group => <li key={group.label}>{group.items[0]}</li>)}</ul>
                <span className="card-arrow"><ArrowUpRight size={20} aria-hidden="true" /></span>
              </div>
          </article>
        ))}
      </div>
    </section>
  );
}
