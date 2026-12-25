type Contact = {
  email?: string;
  github?: `https://${string}`;
  linkedin?: `https://${string}`;
};

export const contact: Contact = {
  email: "utkarshchauhan27800@gmail.com",
  github: "https://github.com/UtkarshChauhann",
  linkedin: "https://www.linkedin.com/in/utkarsh-chauhan12/"
};
export const profile = {
  name: "Utkarsh Pratap Singh Chauhan",
  first: "Utkarsh",
  last: "Chauhan",
  role: "Full-Stack Developer",
  focus: "Backend-Focused",
  intro: "I build practical web applications, design reliable backend APIs, and turn ideas into end-to-end software.",
  about: [
    "I'm a final-year Computer Science and Engineering student at PSIT Kanpur, graduating in 2027. Java is my primary language, and I enjoy the backend work that makes an application dependable.",
    "My projects connect React interfaces to Express APIs and databases. A frontend internship gave me hands-on experience with e-commerce components and validation. I'm now building my deployment skills with Linux, Docker, and AWS."
  ],
  core: ["Java", "React", "Node.js", "MongoDB", "TypeScript"],
  education: { school: "PSIT Kanpur", degree: "B.Tech in Computer Science and Engineering", track: "Data Science", years: "2023–2027" },
  internship: {
    role: "Frontend Developer Intern", company: "Red Chief",
    start: "2026-10-01", end: "2026-11-28",
    work: ["Contributed reusable interface components for an e-commerce website.", "Implemented client-side form validation.", "Reviewed frontend changes for accessibility and performance."]
  },
  invitation: "I’d love to hear about entry-level roles in full-stack, backend, software, or application development."
};
export const navigation = [
  { id: "about", label: "About" }, { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" }, { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" }
] as const;
