"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, BriefcaseBusiness, CodeXml, FileText, House, Layers3, Mail, Terminal } from "lucide-react";
import { navigation } from "@/data/profile";

const dockItems = [
  { id: "home", label: "Home", icon: House },
  { id: "projects", label: "Projects", icon: Layers3 },
  { id: "skills", label: "Skills", icon: CodeXml },
  { id: "experience", label: "Experience", icon: BriefcaseBusiness },
  { id: "contact", label: "Contact", icon: Mail }
];

export function Header({ resume, projectPage = false }: { resume?: string; projectPage?: boolean }) {
  const home = projectPage ? "/" : "";
  const [active, setActive] = useState(projectPage ? "projects" : "home");
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (projectPage) return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const offset = (header.current?.offsetHeight ?? 72) + 48;
      const current = sections.findLast(section => section.getBoundingClientRect().top <= offset);
      const bottom = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight;
      setActive(bottom ? "contact" : current?.id ?? "home");
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [projectPage]);

  const activeTab = dockItems.findIndex(item => item.id === active);
  return <header className="site-header" ref={header}>
    <div className="shell header-inner">
      <a href={`${home}#home`} className="brand" aria-label="utkarsh.dev — Utkarsh Chauhan, home">
        <span className="brand-mark"><Terminal size={21} strokeWidth={2.3} /></span>
        utkarsh<span className="brand-suffix">.dev</span>
      </a>
      {projectPage
        ? <Link className="mobile-header-link" href="/#projects"><ArrowLeft size={17} /> Back to projects</Link>
        : <a className="mobile-header-link" href="#about" aria-current={active === "about" ? "location" : undefined}>About</a>}
      <nav id="main-nav" className="nav" aria-label="Main navigation">
        {navigation.map(({ id, label }) => <a key={id} className={id === "contact" ? "contact-nav" : ""} href={`${home}#${id}`} aria-current={active === id ? "location" : undefined}>{label}</a>)}
        {resume && <a href={resume} download aria-label="Download resume"><FileText size={16} /> Resume</a>}
      </nav>
      {!projectPage && <nav className="mobile-dock" aria-label="Main navigation">
        <span className="dock-indicator" aria-hidden="true" style={{ transform: `translateX(${Math.max(activeTab, 0) * 100}%)`, opacity: activeTab === -1 ? 0 : 1 }} />
        {dockItems.map(({ id, label, icon: Icon }) => <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>
          <Icon size={19} aria-hidden="true" /><span>{label}</span>
        </a>)}
      </nav>}
    </div>
  </header>;
}
