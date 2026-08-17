"use client";

import { useMemo, useState } from "react";
import { getMemory, scenarios } from "../lib/demo";
import { Status } from "./Status";

export function DemoWorkbench() {
  const [scenarioId, setScenarioId] = useState(scenarios[0].id);
  const [mode, setMode] = useState<"baseline" | "replay">("replay");
  const scenario = scenarios.find((item) => item.id === scenarioId) ?? scenarios[0];
  const packet = useMemo(() => getMemory(scenario.memoryIds), [scenario]);

  const isReplay = mode === "replay";
  return (
    <div className="workbench">
      <section className="panel">
        <div className="sectionHead"><h2>Task</h2><span>synthetic</span></div>
        <div className="scenarioTabs">
          {scenarios.map((item) => (
            <button key={item.id} className={scenarioId === item.id ? "active" : ""} onClick={() => setScenarioId(item.id)}>{item.title}</button>
          ))}
        </div>
        <p className="taskText">{scenario.task}</p>
        <div className="modeSwitch">
          <button className={!isReplay ? "active" : ""} onClick={() => setMode("baseline")}>Baseline agent</button>
          <button className={isReplay ? "active" : ""} onClick={() => setMode("replay")}>REPLAY-assisted</button>
        </div>
      </section>

      {isReplay && (
        <section className="panel accentPanel">
          <div className="sectionHead"><h2>Experience Packet</h2><span>{packet.length} retrieved memories</span></div>
          <div className="memoryList">
            {packet.map((item) => (
              <article className="memoryRow" key={item.id}>
                <div className="memoryScore">{Math.round(item.relevance * 100)}%</div>
                <div><strong>{item.title}</strong><p>{item.summary}</p><small>{item.id} · {item.state}</small></div>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="twoCol">
        <div className="panel">
          <div className="sectionHead"><h2>{isReplay ? "Plan changed by memory" : "Plan"}</h2></div>
          <ol className="steps">
            {(isReplay ? scenario.changedPlan : ["Implement the requested change.", "Run the obvious functional test.", "Return the result."]).map((step) => <li key={step}>{step}</li>)}
          </ol>
        </div>
        <div className="panel">
          <div className="sectionHead"><h2>Outcome</h2><Status value={isReplay ? scenario.replayStatus : scenario.baselineStatus} /></div>
          <p>{isReplay ? scenario.replayOutcome : scenario.baselineOutcome}</p>
          <div className="validationList">
            {(isReplay ? scenario.validation : ["functional_test: PASS", "hidden_dependency_check: FAIL"]).map((item) => <code key={item}>{item}</code>)}
          </div>
        </div>
      </section>
    </div>
  );
}
