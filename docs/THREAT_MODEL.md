# Threat model

## Assets

- private source code and patches;
- production credentials;
- user/customer data;
- run and tool-call history;
- promoted procedures;
- evaluator configuration;
- sandbox credentials and capabilities;
- benchmark integrity.

## Primary threats

### Memory poisoning

A malicious or low-quality run attempts to become trusted procedure memory.

Controls: trust states, provenance, quarantine, independent evaluation, no self-promotion, signed/identified promotion decisions.

### Prompt/tool injection through retrieved memory

A stored artifact contains instructions intended to override the active task or tool policy.

Controls: retrieved memory is data, not authority; strip executable directives; typed packet schema; allowlisted tools; system policy outside retrieved content.

### Cross-tenant memory leakage

One tenant's prior runs influence another tenant.

Controls: tenant-scoped rows, RLS/private API filters, tenant ID in retrieval policy, security tests.

### Secret retention

Tool output or logs accidentally persist credentials.

Controls: pre-write redaction, denylist scanning, secret-class fields, encrypted/private storage, retention policy, deletion workflow.

### Benchmark gaming

A procedure overfits the promotion suite.

Controls: frozen hidden evaluation partition, unrelated regression set, adversarial near-matches, suite versioning, holdout rotation.

### Runaway self-modification

An agent edits the evaluator, policy, or procedure registry to make itself pass.

Controls: write-scope separation, protected branches, signed promotion records, immutable evaluation snapshots, no evaluator edits during evaluated runs.

### Unsafe execution

A task agent performs destructive filesystem, network, infrastructure, or production actions.

Controls: sandbox, explicit write scope, tool allowlist, dry-run defaults, approval gates, environment isolation.

## Public demo posture

The public demo has no LLM call, no database credential, no production connector, no code execution, and uses synthetic fixtures only.
