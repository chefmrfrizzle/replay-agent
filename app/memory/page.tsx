import { Shell } from "../../components/Shell";
import { memories } from "../../lib/demo";
import { Status } from "../../components/Status";
export default function MemoryPage() {
  return <Shell title="Memory" eyebrow="Inspectable experience">
    <section className="panel"><div className="sectionHead"><h2>Memory registry</h2><span>synthetic fixtures</span></div>
      <div className="memoryCards">{memories.map((item) => <article className="memoryCard" key={item.id}><div className="sectionHead"><code>{item.id}</code><Status value={item.state} /></div><h3>{item.title}</h3><p>{item.summary}</p><div className="tagRow">{item.evidence.map((x)=><span key={x}>{x}</span>)}</div></article>)}</div>
    </section>
  </Shell>;
}
