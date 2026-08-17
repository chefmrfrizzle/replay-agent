# REPLAY

> **An Agent Reliability Engineer that uses past experience to prevent repeated mistakes.**

REPLAY is a public, synthetic demonstration of an evidence-gated reliability layer for AI agents. It records what an agent attempted, what it used, what failed, what fixed the failure, and how the outcome was validated. Before a new task begins, REPLAY retrieves the most relevant prior experience and turns it into a compact **Experience Packet** that can change the agent's plan before execution.

The design target is simple:

> **Memory is useful only when it measurably improves future behavior.**

REPLAY is designed around Polygres because the memory problem is not only semantic similarity. Agent experience has rows, relationships, timelines, artifacts, tools, failures, fixes, and validations. Polygres combines PostgreSQL records, graph traversal, and semantic/hybrid retrieval against the same source of truth.

This repository contains only the public method, synthetic data, safe schemas, benchmark design, and demo interface. Production operating logic remains in a separate private repository.

---

## In plain language

Imagine a junior engineer makes a database migration mistake on Monday, fixes it, and proves the fix with tests. On Friday, a different task is about to trigger the same class of mistake.

A normal agent may start from scratch.

REPLAY instead asks:

1. **Have we seen anything like this before?**
2. **What went wrong?**
3. **What fixed it?**
4. **Was that fix actually validated?**
5. **Does the old lesson apply to this new task?**
6. **What should the agent do differently now?**

The resulting memory is not treated as truth merely because an agent wrote it. REPLAY distinguishes between observations, candidate lessons, promoted procedures, retired procedures, and quarantined information.

---

## The core loop

```text
                         ┌───────────────────────────┐
                         │          NEW TASK         │
                         └─────────────┬─────────────┘
                                       │
                                 1. retrieve
                                       │
                                       ▼
                         ┌───────────────────────────┐
                         │     POLYGRES MEMORY       │
                         │ relational + graph +      │
                         │ semantic / lexical search │
                         └─────────────┬─────────────┘
                                       │
                               Experience Packet
                                       │
                                       ▼
┌────────────────┐          ┌───────────────────────────┐
│ policy / scope │─────────▶│          PLANNER          │
└────────────────┘          └─────────────┬─────────────┘
                                          │
                                       execute
                                          │
                                          ▼
                            ┌───────────────────────────┐
                            │       TASK AGENT          │
                            └─────────────┬─────────────┘
                                          │
                                      proposal
                                          │
                                          ▼
                            ┌───────────────────────────┐
                            │ VALIDATOR + SKEPTIC GATE │
                            └─────────────┬─────────────┘
                                          │
                               pass / fail / unknown
                                          │
                                          ▼
                            ┌───────────────────────────┐
                            │      OUTCOME RECORD       │
                            └─────────────┬─────────────┘
                                          │
                                        record
                                          │
                                          ▼
                            ┌───────────────────────────┐
                            │  WORKING MEMORY / LEDGER  │
                            └─────────────┬─────────────┘
                                          │
                                     evaluate lesson
                                          │
                                          ▼
                            ┌───────────────────────────┐
                            │    PROMOTION GATE         │
                            │ benchmark + challenge +   │
                            │ approval + rollback       │
                            └─────────────┬─────────────┘
                                          │
                                      promoted?
                                          │
                                          └──────▶ future retrieval
```

The system is deliberately asymmetric: **agents may propose lessons; they may not silently promote their own lessons into policy.**

---

## Why Polygres

REPLAY's memory has three simultaneous shapes.

### Relational memory

Rows answer precise operational questions:

- Which model ran?
- Which task was attempted?
- Which tool was called?
- What was the latency and cost?
- Which tests passed?
- What was the final outcome?

### Graph memory

Relationships answer lineage and dependency questions:

```text
Task
 └── produced → Run
      ├── used → Tool
      ├── touched → Artifact
      ├── encountered → Failure
      │                  └── caused_by → Dependency
      ├── fixed_by → Fix
      └── validated_by → Evaluation
                            └── supports → Procedure
```

### Semantic and lexical memory

Similarity answers fuzzy questions:

> "What past experiences resemble this new task even if the wording is different?"

Polygres exposes hybrid context operations that can combine semantic, lexical, and graph signals in one retrieval path. REPLAY's private adapter is designed around that capability rather than maintaining separate application, graph, and vector databases.

Official references:

- Polygres: https://polygres.com/
- Polygres SDK: https://github.com/Evokoa/polygres-sdk
- Polygres Agent Skills: https://github.com/Evokoa/polygres-skills

REPLAY is an independent project and does not imply endorsement by Polygres or Evokoa.

---

## What "learning" means here

REPLAY does **not** continuously retrain a model on its own outputs.

It uses five memory states:

| State | Meaning | May guide an agent? |
|---|---|---:|
| `OBSERVED` | A run, failure, fix, or outcome was recorded. | Yes, with context |
| `CANDIDATE` | A proposed lesson exists but has not earned trust. | Yes, clearly labeled |
| `PROMOTED` | A procedure passed the configured evidence gates. | Yes |
| `QUARANTINED` | Provenance, safety, contradiction, or integrity is unresolved. | No |
| `RETIRED` | Once-useful guidance is no longer preferred. | Historical only |

A production promotion should require a frozen evaluation snapshot, a baseline comparison, adversarial checks, regression limits, provenance, approval, and a rollback target.

Read [How REPLAY Learns](docs/HOW_REPLAY_LEARNS.md).

---

## Public demo

The demo uses made-up software-engineering scenarios. Nothing in the dataset came from a customer, private repository, production system, or real incident.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Demo flow

1. Open **Run**.
2. Select a scenario.
3. Compare the baseline behavior with REPLAY-assisted behavior.
4. Inspect the **Experience Packet**.
5. Open **Memory** to see the prior failures, fixes, and procedures.
6. Open **Why** to inspect decision lineage.
7. Open **Benchmark** to inspect the synthetic evaluation design.

The UI intentionally separates **what happened**, **what the system inferred**, and **what has been promoted**.

---

## Synthetic benchmark

The included fixture set tests repeated-failure classes such as:

- destructive schema migration;
- authorization regression;
- stale API assumption;
- unsafe retry behavior;
- dependency version mismatch;
- test omission;
- accidental secret exposure;
- destructive file operation.

The public numbers are synthetic demonstration outputs. They are not empirical claims about production agents.

The benchmark contract defines the metrics that a real deployment should measure:

- task success rate;
- repeat-failure rate;
- retrieval precision at K;
- false-memory intervention rate;
- validation pass rate;
- human intervention rate;
- tokens added by memory;
- latency added by retrieval;
- cost per successful task;
- regression rate on unrelated tasks.

Read [Benchmark Design](docs/BENCHMARK.md).

---

## Architecture principles

1. **The event ledger is the durable record.** Derived memories and indexes are rebuildable.
2. **Failure is data.** A failed run is retained rather than hidden.
3. **Unknown stays unknown.** Missing evidence is not converted into confidence.
4. **No self-approval.** The agent that proposes a lesson cannot be the only authority promoting it.
5. **Retrieval is bounded.** Memory must fit a token, scope, tenant, policy, and freshness budget.
6. **Procedures have lineage.** A promoted procedure points back to the evidence that earned promotion.
7. **Every promotion is reversible.** Rollback is part of the promotion record.
8. **Benchmarks before claims.** Improvement claims require frozen evaluation suites.
9. **Public method, private machinery.** Public documentation never becomes a secret-leak channel.
10. **Simple above; forensic underneath.** The first screen should be understandable without hiding the audit trail.

---

## Repository map

```text
replay-public/
├── app/                         # Next.js public demo
├── components/                  # UI components
├── data/                        # synthetic-only fixtures
├── docs/
│   ├── ARCHITECTURE.md
│   ├── BENCHMARK.md
│   ├── DEMO_SCRIPT.md
│   ├── HOW_REPLAY_LEARNS.md
│   ├── MAC_SETUP.md
│   ├── POLYGRES_INTEGRATION.md
│   ├── PUBLIC_PRIVATE_BOUNDARY.md
│   ├── ROADMAP.md
│   ├── THREAT_MODEL.md
│   └── VERCEL_DEPLOYMENT.md
├── lib/                         # synthetic demo model
├── scripts/                     # public-release guardrails
├── tests/                       # deterministic public checks
├── PUBLIC-MANIFEST.json         # fail-closed publication inventory
├── SECURITY.md
├── CONTRIBUTING.md
└── README.md
```

---

## Public / private boundary

This repository publishes:

- the problem statement;
- high-level architecture;
- public terminology;
- synthetic data and benchmark design;
- generic schemas;
- UI and deterministic demo behavior;
- safe Polygres integration concepts;
- security and contribution guidance.

It must never contain:

- production prompts or model-routing policy;
- exact production promotion thresholds;
- proprietary evaluator heuristics;
- real run traces or private source code;
- customer, employee, appraisal, insurance, legal, financial, or personal data;
- credentials, API keys, `.env` files, database dumps, or private connectors;
- production sandbox policy or privileged tool configuration;
- sales intelligence, private pricing, or confidential proposals.

Run this before every public push:

```bash
npm run boundary
```

Read [Public / Private Boundary](docs/PUBLIC_PRIVATE_BOUNDARY.md).

---

## Current maturity

**This repository is a synthetic public prototype.**

It demonstrates:

- the reliability architecture;
- a deterministic user experience;
- the memory and lineage model;
- a benchmark contract;
- a safe publication boundary.

It does **not** claim to contain:

- a production autonomous software factory;
- a production code execution sandbox;
- production model routing;
- production Polygres credentials or retrieval configuration;
- production reliability benchmark results.

Those belong behind explicit implementation and evidence gates.

---

## Quality gate

```bash
npm run quality
```

The gate checks:

- public manifest completeness;
- sensitive path patterns;
- common secret formats;
- synthetic-data declarations;
- deterministic tests;
- TypeScript correctness;
- production build.

---

## Roadmap

### V0 — Inspectable memory loop

Synthetic demo, memory states, decision lineage, benchmark contract, public/private split.

### V1 — Live Polygres memory

Real relational/graph/hybrid retrieval using a private adapter and production-safe credentials.

### V2 — Bounded agent execution

Replace synthetic execution with a sandboxed task runner and typed agent handoffs.

### V3 — Reliability tournament

Compare baseline agent, memory-only agent, REPLAY challenger, and current champion on frozen suites.

### V4 — Procedure compiler

Convert repeatedly validated lessons into versioned, scoped, reversible procedures.

### V5 — Multi-agent reliability fabric

Share validated reliability knowledge across agent roles without allowing one agent's unreviewed output to become global truth.

Read the full [Roadmap](docs/ROADMAP.md).

---

## License

The public repository scaffold is released under the MIT License. Production/private components are not included in this repository.
