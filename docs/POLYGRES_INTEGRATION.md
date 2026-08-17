# Polygres integration

REPLAY is designed for a memory store where application rows, graph relationships, and hybrid retrieval stay close to the same source of truth.

As of this scaffold, Polygres publicly provides a Python SDK and context APIs supporting dense search, text-hybrid search, graph-first search, vector-first search, rank fusion, and joint semantic/lexical/graph retrieval.

## Recommended REPLAY retrieval path

1. Write normalized run/evidence records to Postgres.
2. Encode important relationships with foreign keys and typed link tables.
3. Configure a Polygres context collection over the memory-item table.
4. Generate an embedding for the new task using an approved private provider.
5. Use joint retrieval with bounded graph depth and token/result limits.
6. Apply REPLAY scope, tenant, trust-state, freshness, and authority filters after retrieval.
7. Assemble an Experience Packet.
8. Record exactly which memory IDs influenced the plan.

## Private adapter shape

The private repository contains an adapter following the current SDK pattern:

```python
from polygres import Polygres

client = Polygres(
    api_key=os.environ["POLYGRES_API_KEY"],
    runtime_url=os.environ["POLYGRES_RUNTIME_URL"],
)
project = client.project()

result = project.context.joint(
    collection=collection_id,
    embedding=embedding,
    query=task_text,
    starts=graph_starts,
    semantic_weight=0.55,
    lexical_weight=0.15,
    graph_weight=0.30,
    max_depth=2,
    limit=12,
)
```

Weights above are examples for integration testing, not production recommendations. Production weights belong to benchmarked private configuration.

## Security rule

Use the Polygres Runtime API URL and API key through server-side private configuration. Never expose keys to the browser or commit them to Git.

Official sources:

- https://polygres.com/
- https://github.com/Evokoa/polygres-sdk
- https://github.com/Evokoa/polygres-cli
- https://github.com/Evokoa/polygres-skills
