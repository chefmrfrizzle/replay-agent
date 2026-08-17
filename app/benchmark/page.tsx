import { Shell } from "../../components/Shell";
import { benchmark } from "../../lib/demo";
export default function BenchmarkPage(){
  const rows=[
    ["Successful tasks", benchmark.baseline.success, benchmark.replay.success],
    ["Repeated failures", benchmark.baseline.repeatedFailures, benchmark.replay.repeatedFailures],
    ["Human interventions", benchmark.baseline.humanInterventions, benchmark.replay.humanInterventions],
  ];
  return <Shell title="Benchmark" eyebrow="Measure before claiming"><section className="panel warning"><strong>Synthetic benchmark</strong><p>{benchmark.note}</p></section><section className="panel"><div className="sectionHead"><h2>Frozen suite preview</h2><span>{benchmark.tasks} tasks</span></div><div className="benchmarkTable"><div className="benchRow benchHead"><span>Metric</span><span>Baseline</span><span>REPLAY</span></div>{rows.map(([name,a,b])=><div className="benchRow" key={String(name)}><strong>{name}</strong><span>{a}</span><span>{b}</span></div>)}</div></section><section className="panel"><h2>Production metrics</h2><div className="tagRow large">{["task success", "repeat-failure rate", "retrieval precision@k", "false-memory interventions", "validation pass rate", "human interventions", "tokens added", "retrieval latency", "cost/success", "unrelated regressions"].map(x=><span key={x}>{x}</span>)}</div></section></Shell>}
