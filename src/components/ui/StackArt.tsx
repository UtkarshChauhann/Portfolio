import { CodeXml, Pause, Play } from "lucide-react";

export function StackArt() {
  return <figure className="art-field">
    <figcaption className="diagram-caption">Application architecture</figcaption>
    <div className="draft-grid" aria-hidden="true" />
    <div className="blueprint" role="img" aria-label="Four layers of application architecture, from top to bottom: frontend, API layer, backend, and database.">
      <i className="cross nw" /><i className="cross ne" /><i className="cross sw" /><i className="cross se" />
      <i className="vertical-guide left-guide" /><i className="vertical-guide right-guide" />
      <div className="stack-layer base"><div className="tile"><div className="tile-inset" /></div></div>
      <div className="stack-layer service"><div className="tile"><div className="tile-inset" /></div></div>
      <div className="stack-layer middle"><div className="tile"><div className="tile-inset" /></div></div>
      <div className="stack-layer top"><div className="tile"><div className="tile-inset"><CodeXml strokeWidth={1.55} /></div></div></div>
      <div className="leader frontend"><span>Frontend</span></div>
      <div className="leader api"><span>API Layer</span></div>
      <div className="leader backend"><span>Backend</span></div>
      <div className="leader database"><span>Database</span></div>
    </div>
    <label className="diagram-toggle">
      <input type="checkbox" className="sr-only" aria-label="Pause illustration animation" />
      <Pause size={13} className="pause-symbol" /><Play size={13} className="play-symbol" />
    </label>
  </figure>;
}
