import type { Project } from "@/data/projects";

function RouteMap() {
  return <>
    {Array.from({ length: 8 }, (_, i) => <path key={i} opacity={0.3 + i * 0.045} transform={`translate(${i * 6} ${i * 4})`} d="M-42 96C35 96 18 34 59 37S86 0 155 -21" />)}
    <path strokeDasharray="3 4" d="M41 80Q41 52 74 60T117 27" />
    <circle cx="41" cy="80" r="4" /><circle cx="117" cy="27" r="4" />
  </>;
}

function Buildings() {
  return <>{[[68,38,28],[106,49,40],[43,67,22],[81,78,32]].map(([x,y,h]) =>
    <g key={x} transform={`translate(${x} ${y})`}>
      <path d={`M-17 0 0 -9 17 0 0 9Z M-17 0v${h}l17 9 17 -9V0 M0 9v${h}`} fill="var(--art-fill)" />
      {[8,15,22].filter(line => line < h).map(line => <path key={line} opacity=".52" d={`M-14 ${line}l11 6m6 0 11 -6`} />)}
    </g>)}</>;
}

function Fields() {
  return <>
    {[0,10,20].map(offset => <g key={offset} transform={`translate(0 ${20-offset})`}>
      <path d="m27 65 54-28 53 28-53 28z" fill="var(--art-fill)" />
      {[0,10,20,30,40].map(x => <path key={x} opacity=".45" d={`M${38+x} ${64-x/2}l48 25`} />)}
    </g>)}
    <path d="M81 63V36m0 10Q62 45 62 29q19 0 19 17Zm1-5q0-19 20-22-1 19-20 22Z" fill="var(--art-fill)" />
  </>;
}

function Orbits() {
  return <g transform="translate(80 61)">
    {[0,60,120].map(angle => <ellipse key={angle} rx="54" ry="18" transform={`rotate(${angle})`} />)}
    <circle r="7" fill="var(--art-ink)" /><circle cx="50" cy="-7" r="4" fill="var(--art-fill)" />
  </g>;
}

const drawings = { tripforge: RouteMap, nestra: Buildings, farmniti: Fields, nexus: Orbits };

export function ProjectArt({ id }: { id: Project["id"] }) {
  const Drawing = drawings[id];
  return <svg className="project-art" viewBox="0 0 160 120" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <Drawing />
  </svg>;
}
