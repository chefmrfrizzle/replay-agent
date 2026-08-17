import { Shell } from "../../components/Shell";
const nodes = [
  ["Current task", "Split relationship-bearing schema"],
  ["Retrieved failure", "MEM-0182 · lineage FK removed"],
  ["Validated fix", "FIX-0182-B · compatibility phase"],
  ["Evaluation", "EVAL-0041 · frozen suite passed"],
  ["Promoted procedure", "PROC-0008 · backward-compatible migration"],
  ["Current decision", "Preserve relationship until migration verification"],
];
export default function WhyPage(){return <Shell title="Why?" eyebrow="Decision lineage"><section className="panel"><div className="sectionHead"><h2>Why did REPLAY change the plan?</h2><span>trace, don't guess</span></div><div className="lineage">{nodes.map(([a,b],i)=><div className="lineageNode" key={a}><span>{i+1}</span><div><small>{a}</small><strong>{b}</strong></div></div>)}</div><p className="footnote">A production trace should include immutable identifiers, hashes, model/prompt/tool versions, timestamps, and the exact evaluation snapshot. This public view is intentionally simplified.</p></section></Shell>}
