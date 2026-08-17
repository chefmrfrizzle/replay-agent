# How REPLAY learns without believing itself

## Plain-language version

An agent failing once does not create a rule.

A failure creates an observation. A proposed fix creates another observation. If the fix repeatedly survives tests that were not authored solely to make it pass, the system may propose a lesson. That lesson remains a candidate until it beats the current baseline on a frozen evaluation suite, survives adversarial checks, has acceptable regressions, and receives an explicit promotion decision.

## Memory lifecycle

```text
OBSERVED
   ↓
CANDIDATE
   ├── insufficient evidence → stays candidate
   ├── contradiction / provenance issue → QUARANTINED
   ├── evaluation failure → REJECTED event
   └── evidence gates pass → PROMOTED
                               ↓
                   monitor + regression checks
                               ↓
                      keep / revise / RETIRE
```

Historical records are not deleted when a procedure is retired. They remain part of the lineage.

## Promotion evidence

A production candidate should normally have:

- explicit scope and exclusion conditions;
- multiple independent validation cases;
- a frozen dataset or task-suite snapshot;
- baseline and current-champion comparison;
- regression tests on unrelated tasks;
- adversarial challenge results;
- provenance and integrity checks;
- cost/latency impact;
- a reviewer decision;
- a rollback target.

The exact private thresholds are intentionally not published here.

## What may improve over time

REPLAY can improve without changing model weights by improving:

- retrieval ranking;
- memory deduplication;
- failure taxonomy;
- procedure coverage;
- validator coverage;
- task routing;
- token allocation;
- scope detection;
- contradiction detection;
- rollback selection;
- benchmark quality.

This is often safer and more inspectable than letting a model continuously retrain on live self-generated output.
