import { ImageResponse } from "next/og";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";

export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() { return projects.map(project => ({ slug: project.id })); }

const accents = { tripforge: "#c5a2f5", nestra: "#a4cec4", farmniti: "#c4c995", nexus: "#aebce9" };

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find(item => item.id === slug);
  if (!project) return new Response(null, { status: 404 });
  const accent = accents[project.id];
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", backgroundColor: "#0c0b13", borderLeft: `12px solid ${accent}`, padding: "48px 66px", color: "#f7f5fa" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", color: "#c1a3de", fontSize: 24 }}>
        <span>utkarsh.dev</span><span>Engineering case study</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 98, letterSpacing: -5, color: accent }}>{project.name}</div>
        <div style={{ display: "flex", fontSize: 38, marginTop: 4 }}>{project.pitch}</div>
        <div style={{ display: "flex", color: "#c2bccc", fontSize: 27, marginTop: 22 }}>{project.description}</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid #44374f", paddingTop: 22 }}>
        <div style={{ display: "flex" }}>{project.stackGroups.slice(0, 3).map(group =>
          <span key={group.label} style={{ display: "flex", border: "1px solid #534662", color: accent, borderRadius: 8, fontSize: 21, padding: "6px 13px", marginRight: 10 }}>{group.items[0]}</span>)}</div>
        <span style={{ fontSize: 23 }}>{profile.first} {profile.last}</span>
      </div>
    </div>, { width: 1200, height: 630 }
  );
}
