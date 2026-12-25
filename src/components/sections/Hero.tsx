import { Layers3, Mail, Coffee, Atom, Hexagon, Leaf, FileText } from "lucide-react";
import { profile } from "@/data/profile";
import { StackArt } from "@/components/ui/StackArt";

const techIcons = [Coffee, Atom, Hexagon, Leaf] as const;

export function Hero({ resume }: { resume?: string }) {
  return <section id="home" aria-labelledby="hero-title" className="hero">
    <div className="shell hero-main">
      <div className="hero-copy">
        <p className="eyebrow"><span className="rule" />Developer portfolio</p>
        <h1 id="hero-title">{profile.first}<br />{" "}<span>{profile.last}.</span></h1>
        <p className="position">{profile.role} <span className="slash">/</span> <span>{profile.focus}</span></p>
        <p className="hero-intro">{profile.intro}</p>
        <div className="actions">
          <a className="button primary" href="#projects"><Layers3 size={17} />Explore Projects</a>
          <a className="button secondary" href="#contact"><Mail size={17} />Contact Me</a>
          {resume && <a className="button secondary" href={resume} download><FileText size={17} />Download Resume</a>}
        </div>
      </div>
      <div className="hero-graphic"><StackArt /></div>
    </div>
    <div className="core-band"><div className="shell core-inner">
      <p className="micro">Core stack</p>
      <ul>{profile.core.map((name, index) => {
        const Icon = techIcons[index];
        return <li key={name}>{Icon ? <Icon aria-hidden="true" size={17} /> : <b className="ts-mark" aria-hidden="true">TS</b>}{name}</li>;
      })}</ul>
    </div></div>
  </section>;
}
