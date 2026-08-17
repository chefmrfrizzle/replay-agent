"use client";

import { useEffect, useMemo, useState } from "react";
import { getMemory, scenarios } from "../lib/demo";
import { Status } from "./Status";

type RunState = "idle" | "running" | "complete";

const replayPhases = ["Retrieve", "Plan", "Validate", "Record"];
const baselinePhases = ["Plan", "Execute", "Validate"];

export function DemoWorkbench() {
  const [scenarioId, setScenarioId] = useState(scenarios[0].id);
  const [mode, setMode] = useState<"baseline" | "replay">("replay");
  const [runState, setRunState] = useState<RunState>("idle");
  const [phaseIndex, setPhaseIndex] = useState(-1);
  const scenario = scenarios.find((item) => item.id === scenarioId) ?? scenarios[0];
  const packet = useMemo(() => getMemory(scenario.memoryIds), [scenario.memoryIds]);
  const isReplay = mode === "replay";
  const phases = isReplay ? replayPhases : baselinePhases;

  useEffect(() => {
    if (runState !== "running") return;
    if (phaseIndex >= phases.length - 1) {
      const completionTimer = window.setTimeout(() => setRunState("complete"), 500);
      return () => window.clearTimeout(completionTimer);
    }
    const phaseTimer = window.setTimeout(() => setPhaseIndex((value) => value + 1), 650);
    return () => window.clearTimeout(phaseTimer);
  }, [phaseIndex, phases.length, runState]);

  function reset(nextScenario = scenarioId, nextMode = mode) {
    setScenarioId(nextScenario);
    setMode(nextMode);
    setRunState("idle");
    setPhaseIndex(-1);
  }

  function runSimulation() {
    setPhaseIndex(0);
    setRunState("running");
  }

  const showResult = runState === "complete";
  const showPacket = isReplay && phaseIndex >= 0;

  return (
    <div className="workbench">
      <section className="panel taskPanel">
        <div className="sectionHead"><h2>Task</h2><span>synthetic · no external actions</span></div>
        <div className="scenarioTabs" role="group" aria-label="Choose a synthetic scenario">
          {scenarios.map((item) => (
            <button
              type="button"
              key={item.id}
              className={scenarioId === item.id ? "active" : ""}
              aria-pressed={scenarioId === item.id}
              onClick={() => reset(item.id, mode)}
            >
              {item.title}
            </button>
          ))}
        </div>
        <p className="taskText">{scenario.task}</p>
        <div className="runControls">
          <div className="modeSwitch" role="group" aria-label="Choose agent mode">
            <button type="button" className={!isReplay ? "active" : ""} aria-pressed={!isReplay} onClick={() => reset(scenarioId, "baseline")}>Baseline agent</button>
            <button type="button" className={isReplay ? "active" : ""} aria-pressed={isReplay} onClick={() => reset(scenarioId, "replay")}>REPLAY-assisted</button>
          </div>
          <button type="button" className="runButton" disabled={runState === "running"} onClick={runSimulation}>
            {runState === "running" ? "Running reliability loop…" : runState === "complete" ? "Run again" : `Run ${isReplay ? "REPLAY" : "baseline"}`}
          </button>
        </div>
      </section>

      {runState !== "idle" && (
        <section className="panel runProgress" aria-live="polite">
          <div className="sectionHead"><h2>Run trace</h2><Status value={runState === "complete" ? (isReplay ? scenario.replayStatus : scenario.baselineStatus) : "RUNNING"} /></div>
          <div className={`phaseRail ${isReplay ? "" : "phaseRailBaseline"}`}>
            {phases.map((phase, index) => {
              const state = index < phaseIndex || runState === "complete" ? "done" : index === phaseIndex ? "active" : "waiting";
              return <div className={`phase phase-${state}`} key={phase}><span>{index < phaseIndex || runState === "complete" ? "✓" : index + 1}</span><strong>{phase}</strong><small>{state}</small></div>;
            })}
          </div>
        </section>
      )}

      {showPacket && (
        <section className="panel accentPanel revealPanel">
          <div className="sectionHead"><h2>Experience Packet</h2><span>{packet.length} retrieved memories</span></div>
          <p className="retrievalReason">{scenario.retrievalReason}</p>
          <div className="memoryList">
            {packet.map((item) => (
              <article className="memoryRow" key={item.id}>
                <div className="memoryScore">{Math.round(item.relevance * 100)}%</div>
                <div><strong>{item.title}</strong><p>{item.summary}</p><small>{item.id} · {item.state}</small></div>
              </article>
            ))}
          </div>
          <div className="packetChecks"><small>Checks injected before execution</small><div className="tagRow">{scenario.requiredChecks.map((check) => <span key={check}>{check}</span>)}</div></div>
        </section>
      )}

      {showResult && (
        <section className="twoCol resultGrid" aria-live="polite">
          <div className="panel">
            <div className="sectionHead"><h2>{isReplay ? "Plan changed by memory" : "Baseline plan"}</h2></div>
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
      )}
    </div>
  );
}
