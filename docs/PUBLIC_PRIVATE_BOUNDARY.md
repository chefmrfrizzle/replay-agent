# Public / private boundary

## Rule

> Publish the reliability method, never the production operating machinery or real evidence.

The public and private repositories must have separate folders, separate Git histories, separate GitHub visibility, and separate release processes.

## Allowed in public

- problem statement and terminology;
- high-level architecture;
- generic data contracts;
- synthetic fixtures;
- deterministic demo UI;
- benchmark methodology;
- safe Polygres integration overview;
- contribution, security, and threat-model documentation.

## Private only

- production prompt bodies and prompt registry;
- model/router policy;
- production retrieval weights and ranking heuristics;
- exact procedure-promotion thresholds;
- evaluator scoring internals;
- failure fingerprints learned from private code;
- production tool permissions and sandbox policy;
- real run traces, patches, code excerpts, or customer data;
- tenant identifiers;
- credentials, `.env` files, database dumps, backups;
- production connectors and webhook secrets;
- incident corpora and exploit payloads;
- private commercial workflows.

## Mechanical enforcement

`PUBLIC-MANIFEST.json` is a fail-closed inventory. `scripts/check-public-boundary.mjs` rejects unclassified files, common secret patterns, private path shapes, archives, databases, and unlabeled JSON fixtures under `data/`.

Mechanical checks are necessary but insufficient. A human must still inspect context before publication.
