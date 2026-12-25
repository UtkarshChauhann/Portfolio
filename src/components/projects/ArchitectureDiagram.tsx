"use client";

import { Fragment, useState } from "react";
import { Braces, Check, Database, Globe, Monitor, Workflow } from "lucide-react";
import type { Architecture, ArchitectureNode } from "@/data/case-studies";

const icons = { Interface: Monitor, API: Braces, Service: Workflow, Storage: Database, Integration: Globe };

function Connectors({ before, after, connections, active }: {
  before: ArchitectureNode[]; after: ArchitectureNode[];
  connections: Architecture["connections"]; active: string;
}) {
  return <div className="flow-gutter" aria-hidden="true">
    {["across", "down"].map(direction => <svg key={direction} className={direction} viewBox="0 0 100 100" preserveAspectRatio="none">
      {connections.map(edge => {
        const from = before.findIndex(node => node.id === edge.from);
        const to = after.findIndex(node => node.id === edge.to);
        if (from < 0 || to < 0) return null;
        const a = (from + .5) * 100 / before.length;
        const b = (to + .5) * 100 / after.length;
        const line = direction === "across"
          ? `M0 ${a} C50 ${a},50 ${b},98 ${b} M82 ${b-2} L98 ${b} 82 ${b+2}`
          : `M${a} 0 C${a} 50,${b} 50,${b} 98 M${b-2} 82 L${b} 98 ${b+2} 82`;
        return <path key={edge.from + edge.to} d={line} className={edge.from === active || edge.to === active ? "linked" : undefined} vectorEffect="non-scaling-stroke" />;
      })}
    </svg>)}
  </div>;
}

export function ArchitectureDiagram({ diagram }: { diagram: Architecture }) {
  const nodes = diagram.stages.flat();
  const [selected, select] = useState(nodes[0].id);
  const [hover, setHover] = useState<string | null>(null);
  const [focus, setFocus] = useState<string | null>(null);
  const active = hover ?? focus ?? selected;
  const current = nodes.find(node => node.id === selected)!;
  const title = (id: string) => nodes.find(node => node.id === id)!.title;
  const connectionText = (edge: Architecture["connections"][number]) => `${title(edge.from)} ${edge.action} ${title(edge.to)}.`;

  return <section className="case-section architecture" aria-labelledby="architecture-heading">
    <h2 id="architecture-heading">Architecture<span>.</span></h2>
    <p className="case-lead">{diagram.caption}</p>
    <div className="diagram-ui">
      <div className="flow-board" role="group" aria-label="Select a component to inspect its connections">
        {diagram.stages.map((stage, stageIndex) => <Fragment key={stage[0].id}>
          {stageIndex > 0 && <Connectors before={diagram.stages[stageIndex-1]} after={stage} connections={diagram.connections} active={active} />}
          <div className="flow-stage">{stage.map(node => {
            const Icon = icons[node.category];
            return <button key={node.id} type="button" className="flow-node" aria-pressed={selected === node.id} aria-controls="node-details"
              onClick={() => select(node.id)}
              onPointerEnter={event => { if (event.pointerType === "mouse") setHover(node.id); }}
              onPointerLeave={() => setHover(null)}
              onFocus={() => setFocus(node.id)} onBlur={() => setFocus(null)}>
              <span className="node-type"><Icon size={16} aria-hidden="true" />{node.category}{selected === node.id && <Check size={14} aria-hidden="true" />}</span>
              <strong>{node.title}</strong><small>{node.technology}</small>
            </button>;
          })}</div>
        </Fragment>)}
      </div>
      <div id="node-details" className="node-details" aria-live="polite" aria-atomic="true">
        <h3>{current.title}</h3><p>{current.description}</p>
        <ul aria-label="Connections">{diagram.connections.filter(edge => edge.from === selected || edge.to === selected)
          .map(edge => <li key={edge.from + edge.to}>{connectionText(edge)}</li>)}</ul>
      </div>
    </div>
    <noscript><style>{".diagram-ui{display:none}"}</style>
      <dl>{nodes.map(node => <div key={node.id}><dt>{node.title}</dt><dd>{node.description}</dd></div>)}</dl>
      <ul>{diagram.connections.map(edge => <li key={edge.from + edge.to}>{connectionText(edge)}</li>)}</ul>
    </noscript>
  </section>;
}
