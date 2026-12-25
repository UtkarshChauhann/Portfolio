import { ChevronDown, GitPullRequest } from "lucide-react";
import type { Decision } from "@/data/case-studies";

export function EngineeringDecisions({ decisions }: { decisions: Decision[] }) {
  return <section className="case-section" aria-labelledby="decisions-heading">
    <h2 id="decisions-heading">Engineering Decisions &amp; Challenges<span>.</span></h2>
    <div className="decision-grid">{decisions.map(decision => <article className="decision-card" key={decision.title}>
      <GitPullRequest size={20} aria-hidden="true" />
      <h3>{decision.title}</h3>
      <dl><dt>Challenge</dt><dd>{decision.challenge}</dd><dt>Approach</dt><dd>{decision.approach}</dd></dl>
      <details><summary>Why this approach?<span className="sr-only"> {decision.title}</span><ChevronDown size={16} /></summary>
        <p>{decision.reasoning}</p><dl><dt>Trade-off</dt><dd>{decision.tradeoff}</dd></dl>
        {decision.source && <a href={decision.source}>View implementation evidence<span className="sr-only"> for {decision.title}</span></a>}
        {decision.files && <p>Verified in the local V2 source files {decision.files.map((file, index) => <span key={file}>{index > 0 && ", "}<code className="break-words">{file}</code></span>)}.</p>}
      </details>
    </article>)}</div>
  </section>;
}
