# Architecture

## Goal

REPLAY is a reliability layer around a replaceable task agent. The task agent may plan, code, research, or call tools; REPLAY owns the experience record, retrieval boundary, validation gates, and procedural-memory lifecycle.

## System layers

```text
UI / API
  ↓
Task envelope
  ↓
Retrieval controller ───────────────┐
  ↓                                │
Experience Packet                  │
  ↓                                │
Planner / task agent               │
  ↓                                │
Tool / sandbox boundary            │
  ↓                                │
Deterministic validators           │
  ↓                                │
Adversarial evaluator              │
  ↓                                │
Outcome + evidence                 │
  ↓                                │
Append-only event ledger           │
  ↓                                │
Memory projection / Polygres ◀─────┘
  ↓
Candidate lesson
  ↓
Frozen evaluation suite
  ↓
Promotion decision
  ↓
Versioned procedure + rollback target
```

## Source of truth

The recommended source of truth is an append-only event stream plus normalized relational records. Search indexes and graph projections are derived and rebuildable.

A production record should be able to answer:

- what task was requested;
- which actor or agent executed it;
- model and prompt version;
- allowed tools and write scope;
- retrieved memory IDs and scores;
- exact plan presented to execution;
- tool calls and artifact hashes;
- deterministic validation results;
- evaluator/challenge results;
- final disposition;
- candidate lessons produced;
- any later promotion, retirement, correction, or rollback.

## Experience Packet

The Experience Packet is deliberately small. It is not a dump of all memory.

Recommended fields:

```yaml
packet_id: PKT-...
task_id: TASK-...
retrieval_policy_version: ...
retrieved_at: ...
query_summary: ...
memories:
  - memory_id: MEM-...
    state: PROMOTED
    relevance: 0.91
    why_relevant: ...
    evidence_refs: [...]
    scope: ...
    freshness: ...
required_checks: [...]
contradictions: [...]
unknowns: [...]
token_budget: 4000
```

## Authority separation

No single component should be allowed to:

1. propose a lesson;
2. evaluate the lesson;
3. promote the lesson; and
4. deploy it globally.

One maintainer can perform multiple human roles early in a project, but those roles should remain explicit in the record.

## Replaceable components

REPLAY should not be tied to one LLM, code agent, embedding provider, or executor. Providers should implement typed interfaces so the memory/evaluation system survives model changes.
