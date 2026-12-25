import type { Project } from "./projects";

type Category = "Interface" | "API" | "Service" | "Storage" | "Integration";

export type ArchitectureNode<Id extends string = string> = {
  id: Id; title: string; category: Category; technology: string; description: string;
};

type Connection<Id extends string = string> = { from: Id; to: Id; action: string };
export type Architecture = {
  stages: ArchitectureNode[][]; connections: Connection[]; caption: string;
};
export type Decision = {
  title: string; challenge: string; approach: string; reasoning: string; tradeoff: string;
} & ({ source: string; files?: never } | { source?: never; files: string[] });
type CaseStudy = { architecture?: Architecture; decisions?: Decision[] };

function architecture<const Id extends string>(
  caption: string, stages: ArchitectureNode<Id>[][], connections: Connection<NoInfer<Id>>[]
): Architecture {
  return { caption, stages, connections };
}

const trip = "https://github.com/UtkarshChauhann/TripForge-AI-Trip-Planner/blob/fd440f634194cd075cd27afa6d0282110758c307/backend/";
const nestra = "https://github.com/UtkarshChauhann/Nestra-Society-Management-System/blob/e006e13face6bbc073898770aa673f20e217547e/backend/src/";

export const caseStudies: Partial<Record<Project["id"], CaseStudy>> = {
  tripforge: {
    architecture: architecture("Generating an itinerary and saving a trip follow different paths through the Express API.", [
      [{ id: "planner", title: "Trip planner", category: "Interface", technology: "React · Vite", description: "The planning UI submits trip preferences and retrieves saved itineraries through its API client." }],
      [{ id: "api", title: "Trip controller", category: "API", technology: "Express · JWT", description: "Protected trip routes pass requests to the controller, which coordinates AI generation and user-owned trip records." }],
      [
        { id: "generator", title: "Itinerary generation", category: "Service", technology: "JavaScript", description: "Builds the prompt, checks the returned itinerary structure, and supports generating a single replacement day." },
        { id: "trips", title: "Saved trips", category: "Storage", technology: "MongoDB", description: "Trip queries use the authenticated user when reading or modifying saved itineraries." }
      ],
      [{ id: "ai", title: "AI completion", category: "Integration", technology: "OpenRouter", description: "The configured model receives a trip prompt. A response-format rejection can trigger a second, prompt-only JSON request." }]
    ], [
      { from: "planner", to: "api", action: "submits trip requests to" }, { from: "api", to: "generator", action: "requests a plan from" },
      { from: "api", to: "trips", action: "reads and writes" }, { from: "generator", to: "ai", action: "sends a prompt to" }
    ]),
    decisions: [
      { title: "Recover from a rejected response format", challenge: "A configured model can reject the structured JSON option even when it can generate an itinerary.",
        approach: "For that rejection, send one more request to the same model with the JSON instructions in the prompt. Parse and validate the result before returning it.",
        reasoning: "This keeps a usable model in the generation flow while preserving the itinerary structure expected by the editor.",
        tradeoff: "The second attempt consumes another quota entry. Invalid output can still end the request.", source: trip + "services/itineraryService.js" },
      { title: "Count AI attempts at the network boundary", challenge: "One planning action can make more than one external request.",
        approach: "Immediately before a provider call, count the user’s usage records in rolling hourly and daily windows. Reject an exhausted quota or record the attempt in MongoDB.",
        reasoning: "Counting at this point ties the allowance to external calls and leaves earlier validation failures outside the quota.",
        tradeoff: "A provider attempt counts even if its response cannot be used.", source: trip + "services/aiUsageService.js" }
    ]
  },
  nestra: {
    architecture: architecture("Resident onboarding establishes membership. Complaint requests use that membership to select society records.", [
      [
        { id: "join", title: "Resident sign-up", category: "Interface", technology: "React", description: "A new resident submits a society join code with their registration details." },
        { id: "desk", title: "Complaint workspace", category: "Interface", technology: "React", description: "Residents can submit and review their complaints. Administrators have a society-wide queue." }
      ],
      [
        { id: "registration", title: "Registration", category: "API", technology: "Express", description: "The signup controller normalizes the join code and looks up an active society before creating a resident account." },
        { id: "scope", title: "Complaint routes", category: "API", technology: "Express · JWT", description: "Route middleware checks the signed-in user and required role. Controllers use the user’s society ID to scope records." }
      ],
      [
        { id: "members", title: "Societies & residents", category: "Storage", technology: "MongoDB", description: "The resident’s user document stores the ID of the society found during registration." },
        { id: "records", title: "Complaint records", category: "Storage", technology: "MongoDB", description: "Each complaint carries a society and a resident reference. The resident list filters by both." }
      ]
    ], [
      { from: "join", to: "registration", action: "submits a join code to" }, { from: "registration", to: "members", action: "looks up membership and writes to" },
      { from: "desk", to: "scope", action: "requests complaint operations from" }, { from: "scope", to: "records", action: "queries by society in" }
    ]),
    decisions: [
      { title: "Resolve membership during sign-up", challenge: "A resident account needs to belong to the correct society from its first session.",
        approach: "Trim and uppercase the submitted join code, look up an active society, then store its ID on the new resident account.",
        reasoning: "Later workflows can use the stored membership without asking the resident to choose a society for each request.",
        tradeoff: "Onboarding depends on the resident having a valid code for an active society.", source: nestra + "controllers/authController.js" },
      { title: "Scope complaint queries to the signed-in user", challenge: "A resident’s complaint list and an administrator’s queue cover different sets of records.",
        approach: "Use the authenticated user’s society in both queries. The resident list also filters by resident ID. Role checks guard the administrator routes.",
        reasoning: "The same complaint collection serves both views while the server determines which records each view requests.",
        tradeoff: "New complaint queries must carry the same membership constraints, including dashboard aggregations.", source: nestra + "controllers/complaintController.js" }
    ]
  },
  nexus: {
    architecture: architecture("Next.js resolves the signed-in account before workspace services read or write that account’s PostgreSQL records.", [
      [{ id: "workspace", title: "Study workspace", category: "Interface", technology: "Next.js · React", description: "The signed-in workspace brings together missions, focus sessions, and weekly analytics." }],
      [{ id: "session", title: "Account session", category: "API", technology: "Better Auth · Google OAuth", description: "The server validates the database-backed session and passes the verified identity to the V2 services." }],
      [
        { id: "focus", title: "Missions & focus", category: "Service", technology: "TypeScript", description: "Workspace services use the signed-in user ID to scope queries and serialize writes for that user." },
        { id: "report", title: "Activity reports", category: "Service", technology: "TypeScript", description: "The analytics service filters missions and recorded activity by user and date range, then builds summaries for the workspace." }
      ],
      [{ id: "store", title: "Account-owned data", category: "Storage", technology: "Prisma · PostgreSQL · Neon", description: "V2 uses a dedicated Prisma client and PostgreSQL schema. Its hosted configuration expects a pooled Neon connection." }]
    ], [
      { from: "workspace", to: "session", action: "requires" }, { from: "session", to: "focus", action: "supplies the verified identity to" },
      { from: "session", to: "report", action: "supplies the verified identity to" }, { from: "focus", to: "store", action: "reads and writes" },
      { from: "report", to: "store", action: "reads user-scoped activity from" }
    ]),
    decisions: [
      { title: "Derive record ownership from the session", challenge: "A shared database needs to keep each account’s workspace records separate.",
        approach: "Resolve the user through Better Auth on the server. Pass that identity into the workspace services and include its user ID in record queries.",
        reasoning: "The session supplies the identity used by the query, so callers only need to provide the data for the operation.",
        tradeoff: "New service queries must keep the same ownership scope. Session reads also depend on the database.",
        files: ["src/features/auth/current-user.ts", "src/lib/app-services.ts", "src/features/analytics/v2-analytics-service.ts"] },
      { title: "Serialize writes for each account", challenge: "Concurrent requests can check the same capacity or eligibility before either write commits.",
        approach: "Acquire a PostgreSQL row lock on the current account at the start of the write transaction, before checking eligibility or updating its records.",
        reasoning: "Requests for the same account can observe the previous committed result before applying the next write. The coordination happens in PostgreSQL and works across app processes.",
        tradeoff: "Concurrent writes for the same account may wait for the lock, so the written operation should keep its transaction short.",
        files: ["src/lib/v2-transactions.ts", "src/features/missions/v2-mission-service.ts"] }
    ]
  }
};
