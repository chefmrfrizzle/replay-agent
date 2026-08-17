# Benchmark design

## Question

Does REPLAY reduce repeated failures and improve successful completion **without** causing unacceptable new regressions, latency, cost, or false-memory interventions?

## Required comparison groups

At minimum:

1. baseline task agent with no persistent reliability memory;
2. same task agent with raw similarity memory only;
3. same task agent with REPLAY evidence-gated memory;
4. current champion configuration, if one exists.

Use the same task suite, tool permissions, time budget, and model version whenever possible.

## Frozen task-suite rules

- version every task;
- record expected invariants rather than only expected prose;
- split procedure-development tasks from evaluation tasks;
- include adversarial near-matches where a retrieved memory should **not** apply;
- include unrelated tasks to detect regression;
- freeze the suite before the evaluated run;
- store environment and dependency versions;
- record seeds where randomness exists.

## Primary metrics

| Metric | Direction |
|---|---|
| task success rate | higher |
| repeated-failure rate | lower |
| retrieval precision@K | higher |
| false-memory intervention rate | lower |
| validation pass rate | higher |
| human interventions | context-dependent |
| retrieval latency | bounded |
| memory tokens per task | bounded |
| cost per successful task | lower or justified |
| unrelated-task regression | near zero |

## A repeated failure

A repeat failure should not mean "the exact same error string appeared twice." It should be a versioned failure class with explicit matching criteria and reviewer-auditable examples.

## No benchmark laundering

Synthetic fixtures are useful for demonstrating the test machinery. They are not evidence that REPLAY improves real production agents. Replace demo figures with measured results before external performance claims.
