import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, CodeXml, Layers3, Workflow, ListChecks, PanelsTopLeft } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { ProjectArt } from "@/components/ui/ProjectArt";
import { ProjectScreenshots } from "@/components/ui/ProjectScreenshots";
import { projects } from "@/data/projects";
import { caseStudies } from "@/data/case-studies";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { EngineeringDecisions } from "@/components/projects/EngineeringDecisions";
import "../../case-study.css";
import { profile } from "@/data/profile";
import { productionOrigin, resumePath } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ id }) => ({ slug: id }));
}

type Props = { params: Promise<{ slug: string }> };
async function getProject(params: Props["params"]) {
  const { slug } = await params;
  return projects.find(project => project.id === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProject(params);
  const title = `${project.name} — ${project.pitch} | Utkarsh Chauhan`;
  const description = project.description;
  const url = productionOrigin();
  const pathname = `/projects/${project.id}`;
  const images = [{ url: `${pathname}/share.png`, width: 1200, height: 630, alt: `${project.name} — ${project.pitch}, by Utkarsh Chauhan` }];
  return {
    title, description,
    ...(url && { alternates: { canonical: pathname } }),
    openGraph: { title, description, type: "article", images, ...(url && { url: pathname }) },
    twitter: { card: "summary_large_image", title, description, images }
  };
}

const featureIcons = [Workflow, Layers3, ListChecks, PanelsTopLeft];

export default async function ProjectPage({ params }: Props) {
  const project = await getProject(params);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const study = caseStudies[project.id];
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header resume={resumePath()} projectPage />
    <main id="main" tabIndex={-1} className={`case-page theme-${project.id}`}>
      <header className="case-mast">
        <div className="shell">
          <Link className="return-link" href="/#projects"><ArrowLeft size={16} /> Back to projects</Link>
          <div className="case-intro">
            <div>
              <p className="eyebrow"><span className="rule" />Project case study</p>
              <h1>{project.name}<span>.</span></h1>
              <p className="case-tagline">{project.pitch}</p>
              <div className="case-meta"><span className="work-status">{project.status ?? (project.demo ? "Live demo available" : "Public repository")}</span>
                <ul className="tags">{project.stackGroups.map(group => <li key={group.label}>{group.items[0]}</li>)}</ul>
              </div>
              {(project.source || project.demo) && <div className="actions">
                {project.demo && <a className="button primary" href={project.demo}>Live Demo <ArrowUpRight size={16} /></a>}
                {project.source && <a className="button secondary" href={project.source}><CodeXml size={16} /> {project.sourceLabel ?? "GitHub"}</a>}
              </div>}
            </div>
            <div className="case-plate" aria-hidden="true"><ProjectArt id={project.id} /></div>
          </div>
        </div>
      </header>
      <div className="shell case-body">
        <section className="case-row"><h2>Overview</h2><p className="case-overview">{project.overview}</p></section>
        {study?.architecture && <ArchitectureDiagram diagram={study.architecture} />}
        {project.screenshots && project.screenshots.length > 0 && <section className="case-section">
          <h2>Inside {project.name}<span>.</span></h2>
          {project.screenshotsNote && <p className="case-lead">{project.screenshotsNote}</p>}
          <ProjectScreenshots name={project.name} screenshots={project.screenshots} />
        </section>}
        <section className="case-row"><h2>Key features</h2><ul className="feature-grid">{project.highlights.map((feature, i) => {
          const Icon = featureIcons[i % featureIcons.length];
          return <li key={feature}><Icon size={21} aria-hidden="true" />{feature}</li>;
        })}</ul></section>
        <section className="case-row"><h2>Technology stack</h2><dl className="stack-list">{project.stackGroups.map(group =>
          <div key={group.label}><dt>{group.label}</dt><dd><ul className="tags">{group.items.map(item => <li key={item}>{item}</li>)}</ul></dd></div>)}</dl></section>
        <section className="case-row"><h2>Technical highlights</h2><div className="engineering-notes">{project.engineering.map(note =>
          <article key={note.title}><h3>{note.title}</h3><p>{note.body}</p></article>)}</div></section>
        {study?.decisions && study.decisions.length > 0 && <EngineeringDecisions decisions={study.decisions} />}
        <nav className="case-pager" aria-label="Project navigation">
          <Link className="return-link" href="/#projects"><ArrowLeft size={17} /> All projects</Link>
          <Link className="next-case" href={`/projects/${next.id}`}><span><small>Next project</small>{next.name}</span><ArrowRight size={23} /></Link>
        </nav>
      </div>
    </main>
    <footer><div className="shell footer-inner"><p>© {new Date().getUTCFullYear()} {profile.name}</p><Link href="/#contact">Contact Utkarsh</Link></div></footer>
  </>;
}
