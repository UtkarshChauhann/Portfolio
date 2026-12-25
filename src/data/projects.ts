export type ProjectScreenshot = {
  src: string;
  label: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  id: "tripforge" | "nestra" | "farmniti" | "nexus";
  name: string;
  pitch: string;
  description: string;
  highlights: string[];
  overview: string;
  stackGroups: { label: string; items: string[] }[];
  engineering: { title: string; body: string }[];
  status?: string;
  source?: `https://${string}`;
  sourceLabel?: string;
  demo?: `https://${string}`;
  screenshots?: ProjectScreenshot[];
  screenshotsNote?: string;
};

export const projects: Project[] = [
  {
    id: "tripforge", name: "TripForge", pitch: "AI trip planning platform",
    description: "Generate a personalized itinerary, refine individual days, and keep saved trips in one place.",
    highlights: ["JWT authentication and saved trip management", "AI itinerary generation with a JSON response-format fallback", "Request quotas and rate limiting", "Individual day regeneration and PDF export"],
    overview: "Travel plans change one day at a time. TripForge lets a traveler generate an itinerary, revisit a saved trip, and regenerate an individual day. A PDF export makes the resulting plan easy to take along.",
    stackGroups: [
      { label: "Frontend", items: ["React", "Vite", "Tailwind CSS"] },
      { label: "Backend", items: ["Express.js", "JWT"] },
      { label: "Database", items: ["MongoDB"] },
      { label: "Integration", items: ["AI API integration"] }
    ],
    engineering: [
      { title: "Handling generation requests", body: "When the configured model rejects the structured response format, the service retries with JSON instructions in the prompt. Per-user quotas bound provider attempts." },
      { title: "Editing a saved plan", body: "Authenticated users can return to saved trips and regenerate a single day, keeping the rest of the itinerary available for review and PDF export." }
    ],
    source: "https://github.com/UtkarshChauhann/TripForge-AI-Trip-Planner",
    demo: "https://trip-forge-ai-trip-planner.vercel.app/",
    screenshots: [
      { src: "/projects/tripforge/dashboard.png", label: "Trip planner", alt: "TripForge planning page featuring Jaipur and a button to plan a trip", width: 1888, height: 851 },
      { src: "/projects/tripforge/itinerary.png", label: "Saved trips", alt: "TripForge library of saved trips with destinations and budgets", width: 1920, height: 1080 }
    ]
  },
  {
    id: "nestra", name: "Nestra", pitch: "Multi-society management platform",
    description: "A shared workspace for society administrators and residents to manage membership, notices, and complaints.",
    highlights: ["Society-specific join keys for member onboarding", "Role-oriented administrator and resident flows", "Complaint and notice management", "Authentication and account recovery"],
    overview: "Residents need a place to report problems and read notices for their own society. Administrators need to see those complaints together. Nestra connects both workflows through society-specific membership and separate resident and administrator flows.",
    stackGroups: [
      { label: "Frontend", items: ["React", "Tailwind CSS"] },
      { label: "Backend", items: ["Node.js", "Express.js"] },
      { label: "Database", items: ["MongoDB"] },
      { label: "Authentication", items: ["JWT"] }
    ],
    engineering: [
      { title: "Joining the right society", body: "A society-specific join key connects member onboarding to a particular community. Administrator and resident account flows reflect their respective responsibilities." },
      { title: "From summary to individual complaint", body: "The dashboard summarizes complaint status. The complaint queue lets administrators narrow records by status, category, priority, and date." }
    ],
    source: "https://github.com/UtkarshChauhann/Nestra-Society-Management-System",
    demo: "https://nestra-society.vercel.app/",
    screenshots: [
      { src: "/projects/nestra/dashboard.png", label: "Dashboard", alt: "Nestra society dashboard showing complaint status and service health", width: 1920, height: 1080 },
      { src: "/projects/nestra/complaints.png", label: "Complaints", alt: "Nestra complaint queue with filters for status, category, priority, and date", width: 1920, height: 1080 }
    ]
  },
  {
    id: "nexus", name: "NEXUS", pitch: "Personal productivity / placement OS", status: "V2 · local development",
    description: "NEXUS V2 brings planning, focus sessions, and weekly review into a signed-in study workspace.",
    highlights: ["Account-owned daily and weekly planning", "Focus sessions and recorded work intervals", "Weekly analytics and a rolling 365-day heatmap", "Google sign-in through Better Auth"],
    overview: "NEXUS V2 brings daily planning, focused work, and weekly review into one signed-in workspace. The application uses a separate PostgreSQL schema for user-owned activity and keeps its local V1 study records separate.",
    stackGroups: [
      { label: "Application", items: ["Next.js", "React"] },
      { label: "Data access", items: ["Prisma", "PrismaPg"] },
      { label: "Database", items: ["PostgreSQL", "Neon"] },
      { label: "Authentication", items: ["Better Auth", "Google OAuth"] }
    ],
    engineering: [
      { title: "Account-owned workspace", body: "Next.js services resolve the signed-in user from a Better Auth session, then scope missions, focus sessions, and analytics queries to that user." },
      { title: "Separate PostgreSQL runtime", body: "V2 uses its own generated Prisma client and PostgreSQL configuration. Hosted mode validates a TLS-enabled, pooled Neon connection." }
    ],
    source: "https://github.com/UtkarshChauhann/nexus",
    sourceLabel: "GitHub · V1 source",
    screenshotsNote: "These screenshots show the original V1 interface. The architecture and engineering notes document the locally verified V2 implementation.",
    screenshots: [
      { src: "/projects/nexus/dashboard.png", label: "Daily tasks", alt: "NEXUS Today view showing daily missions and task progress", width: 1920, height: 1080 },
      { src: "/projects/nexus/analytics.png", label: "Analytics", alt: "NEXUS analytics showing recorded focus time, sessions, and focus rate", width: 1920, height: 1080 }
    ]
  },
  {
    id: "farmniti", name: "FarmNiti", pitch: "Agriculture workflow platform", status: "In Development",
    description: "My final-year major project explores how to organize agriculture workflows around roles, validated records, and APIs.",
    highlights: ["Full-stack architecture and API design", "Relational database design with role-based access", "Input validation and containerized development"],
    overview: "FarmNiti is my final-year major project. It explores how agriculture-related work can be represented as structured records, with rules for who can access them and which inputs an API should accept.",
    stackGroups: [
      { label: "Frontend", items: ["Next.js"] },
      { label: "Backend", items: ["Express.js", "FastAPI"] },
      { label: "Data layer", items: ["PostgreSQL", "Prisma"] },
      { label: "Development", items: ["Docker"] }
    ],
    engineering: [
      { title: "Roles and records", body: "Current work centers on relational database design, role-based access controls, and input validation at the API boundary." },
      { title: "Local development", body: "Docker is part of the development setup for the full-stack application as its interfaces and workflows evolve." }
    ]
  }
];
