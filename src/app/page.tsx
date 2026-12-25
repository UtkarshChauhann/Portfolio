import { SectionMotion } from "@/components/ui/SectionMotion";
import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Background } from "@/components/sections/Background";
import { Contact } from "@/components/sections/Contact";
import { profile } from "@/data/profile";
import { resumePath } from "@/lib/site";

export default function Home() {
  const resume = resumePath();
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header resume={resume} />
    <main id="main" tabIndex={-1}>
      <SectionMotion /><Hero resume={resume} /><Projects /><Background /><Contact />
    </main>
    <footer><div className="shell footer-inner"><p>© {new Date().getUTCFullYear()} {profile.name}</p><a href="#home">Back to top</a></div></footer>
  </>;
}
