import { Mail, Link2, CodeXml } from "lucide-react";
import { contact, profile } from "@/data/profile";
import { CopyEmail } from "@/components/ui/CopyEmail";

export function Contact() {
  return <section id="contact" className="section shell contact-section" aria-labelledby="contact-title">
    <p className="eyebrow"><span className="rule" />05 / Contact</p>
    <h2 id="contact-title">Have a role or project in mind<span>?</span></h2>
    <p className="invitation">{profile.invitation}</p>
    <div className="actions">
      {contact.email && <a className="button primary" href={`mailto:${contact.email}`}><Mail size={17} />Email Utkarsh</a>}
      {contact.github && <a className="button secondary" href={contact.github}><CodeXml size={17} />GitHub</a>}
      {contact.linkedin && <a className="button secondary" href={contact.linkedin}><Link2 size={17} />LinkedIn</a>}
    </div>
    {contact.email && <CopyEmail email={contact.email} />}
    {process.env.NODE_ENV === "development" && !contact.email && <p className="dev-note">Development placeholder · Add a verified email in src/data/profile.ts.</p>}
  </section>;
}
