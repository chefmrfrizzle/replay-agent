import Link from "next/link";
import { Shell } from "../components/Shell";

export default function Home() {
  return (
    <Shell title="An agent that remembers what went wrong." eyebrow="Agent reliability, not agent theatre">
      <section className="hero panel">
        <div>
          <p className="heroLead">REPLAY wraps an agent with persistent operational memory, validation, and evidence-gated procedural learning.</p>
          <div className="heroActions"><Link className="primaryButton" href="/run">Run the synthetic demo</Link><Link className="secondaryButton" href="/why">See decision lineage</Link></div>
        </div>
        <div className="loopCard" aria-label="REPLAY loop">
          {["Retrieve", "Plan", "Execute", "Validate", "Challenge", "Record", "Learn"].map((item, i) => <div key={item}><span>{String(i + 1).padStart(2, "0")}</span>{item}</div>)}
        </div>
      </section>
      <section className="metricGrid">
        <div className="metric panel"><span>Memory model</span><strong>Rows + graph + semantic</strong><small>One source of truth</small></div>
        <div className="metric panel"><span>Learning rule</span><strong>No self-promotion</strong><small>Evidence before procedure</small></div>
        <div className="metric panel"><span>Failure policy</span><strong>Permanent + searchable</strong><small>Negative results stay useful</small></div>
        <div className="metric panel"><span>Public mode</span><strong>100% synthetic</strong><small>No secrets or external actions</small></div>
      </section>
      <section className="twoCol">
        <div className="panel"><p className="eyebrow">Layman version</p><h2>Don't make the same mistake twice.</h2><p>When an agent fails, REPLAY keeps the failure, the fix, and the proof that the fix worked. When a related task appears later, that history can alter the plan before execution.</p></div>
        <div className="panel"><p className="eyebrow">Technical version</p><h2>Evidence-gated procedural memory.</h2><p>An append-only run ledger feeds relational, graph, and hybrid retrieval. Candidate lessons are evaluated against frozen suites and can become scoped, versioned, reversible procedures only through a separate promotion gate.</p></div>
      </section>
    </Shell>
  );
}
