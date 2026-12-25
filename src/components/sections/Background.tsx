import { Braces, PanelsTopLeft, Server, Database, Wrench, BookOpen, GraduationCap, BriefcaseBusiness } from "lucide-react";
import { profile } from "@/data/profile";
import { skills } from "@/data/skills";

const skillIcons = [Braces, PanelsTopLeft, Server, Database, Wrench, BookOpen];
const shortDate = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
const fullDate = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export function Background() {
  const { education, internship } = profile;
  return <>
    <section id="about" aria-labelledby="about-title" className="section divided">
      <div className="shell split-section">
        <div><p className="eyebrow"><span className="rule" />02 / Background</p><h2 id="about-title">About me<span>.</span></h2></div>
        <div className="prose">{profile.about.map(p => <p key={p}>{p}</p>)}</div>
      </div>
    </section>
    <section id="skills" aria-labelledby="skills-title" className="section shell">
      <p className="eyebrow"><span className="rule" />03 / Toolbox</p><h2 id="skills-title">Technical skills<span>.</span></h2>
      <div className="skill-grid">{skills.map((group, index) => {
        const Icon = skillIcons[index];
        return <article key={group.name} className="skill"><Icon size={21} aria-hidden="true" /><h3>{group.name}</h3><ul className="tags">{group.items.map(item => <li key={item}>{item}</li>)}</ul></article>;
      })}</div>
    </section>
    <section id="experience" aria-labelledby="experience-title" className="section divided">
      <div className="shell"><p className="eyebrow"><span className="rule" />04 / Career</p><h2 id="experience-title">Experience & education<span>.</span></h2>
        <div className="career-grid">
          <article><BriefcaseBusiness aria-hidden="true" /><p className="micro">Internship</p><h3>{internship.role}</h3><p className="organization">{internship.company}</p>
            <p className="date"><time dateTime={internship.start}>{shortDate.format(new Date(internship.start))}</time> – <time dateTime={internship.end}>{fullDate.format(new Date(internship.end))}</time></p>
            <ul className="highlights">{internship.work.map(item => <li key={item}>{item}</li>)}</ul>
          </article>
          <article><GraduationCap aria-hidden="true" /><p className="micro">Education</p><h3>{education.school}</h3>
            <p className="organization">{education.degree} ({education.track})</p><p className="date">{education.years}</p>
          </article>
        </div>
      </div>
    </section>
  </>;
}
