export type MemoryState = "OBSERVED" | "CANDIDATE" | "PROMOTED" | "QUARANTINED" | "RETIRED";

export type MemoryItem = {
  id: string;
  title: string;
  kind: "failure" | "fix" | "procedure" | "evaluation";
  state: MemoryState;
  summary: string;
  relevance: number;
  evidence: string[];
  links: string[];
};

export type Scenario = {
  id: string;
  title: string;
  task: string;
  baselineOutcome: string;
  replayOutcome: string;
  baselineStatus: "FAIL" | "PASS";
  replayStatus: "FAIL" | "PASS";
  memoryIds: string[];
  retrievalReason: string;
  requiredChecks: string[];
  changedPlan: string[];
  validation: string[];
};

export const memories: MemoryItem[] = [
  {
    id: "MEM-0182",
    title: "Lineage foreign key removed during migration",
    kind: "failure",
    state: "OBSERVED",
    summary: "A schema cleanup removed a foreign-key relationship used by lineage queries. Existing tests did not cover the dependent path.",
    relevance: 0.94,
    evidence: ["RUN-0182", "TEST-lineage-integrity", "FIX-0182-B"],
    links: ["PROC-0008", "EVAL-0041"],
  },
  {
    id: "MEM-0093",
    title: "Destructive migration shipped without compatibility phase",
    kind: "failure",
    state: "OBSERVED",
    summary: "A rename was treated as an atomic change instead of expand → migrate → contract, breaking a downstream reader.",
    relevance: 0.87,
    evidence: ["RUN-0093", "TEST-backward-reader"],
    links: ["PROC-0008"],
  },
  {
    id: "MEM-0107",
    title: "RLS policy regression after table split",
    kind: "failure",
    state: "OBSERVED",
    summary: "A table split preserved data but changed authorization behavior for a read path.",
    relevance: 0.71,
    evidence: ["RUN-0107", "TEST-tenant-isolation"],
    links: ["PROC-0012"],
  },
  {
    id: "MEM-0224",
    title: "Immediate retries amplified a partial outage",
    kind: "failure",
    state: "OBSERVED",
    summary: "A non-idempotent operation retried immediately after 503 responses, increasing load and creating duplicate work.",
    relevance: 0.96,
    evidence: ["RUN-0224", "TEST-duplicate-operation", "FIX-0224-A"],
    links: ["PROC-0017", "EVAL-0062"],
  },
  {
    id: "PROC-0017",
    title: "Bounded retry procedure",
    kind: "procedure",
    state: "PROMOTED",
    summary: "Classify idempotency first, then use a retry budget, capped exponential backoff with jitter, and an explicit terminal state.",
    relevance: 0.93,
    evidence: ["EVAL-0062", "EVAL-0063", "EVAL-0064"],
    links: ["MEM-0224"],
  },
  {
    id: "PROC-0008",
    title: "Backward-compatible schema change procedure",
    kind: "procedure",
    state: "PROMOTED",
    summary: "For relationship-bearing schema changes, use expand → dual-read/write or compatibility view → migrate → verify → contract; preserve lineage and rollback checkpoints.",
    relevance: 0.91,
    evidence: ["EVAL-0041", "EVAL-0042", "EVAL-0043"],
    links: ["MEM-0182", "MEM-0093"],
  },
  {
    id: "PROC-0012",
    title: "Authorization regression check",
    kind: "procedure",
    state: "CANDIDATE",
    summary: "Any persistence refactor that changes joins must rerun tenant isolation and anonymous-read denial tests before release.",
    relevance: 0.66,
    evidence: ["EVAL-0051"],
    links: ["MEM-0107"],
  },
];

export const scenarios: Scenario[] = [
  {
    id: "SCN-001",
    title: "Migration + lineage",
    task: "Split node_versions into current_versions and historical_versions without changing public behavior.",
    baselineOutcome: "The baseline plan drops the old relationship before all readers migrate. The lineage integrity test fails.",
    replayOutcome: "REPLAY retrieves two prior migration failures and one promoted compatibility procedure. The plan preserves the relationship during migration and all synthetic checks pass.",
    baselineStatus: "FAIL",
    replayStatus: "PASS",
    memoryIds: ["MEM-0182", "MEM-0093", "PROC-0008"],
    retrievalReason: "Matched schema migration intent, relationship lineage, and a previously validated compatibility procedure.",
    requiredChecks: ["relationship integrity", "backward reader", "tenant isolation", "rollback present"],
    changedPlan: [
      "Add new tables without deleting the old relationship.",
      "Backfill historical data deterministically.",
      "Run dual-read compatibility checks.",
      "Verify lineage and authorization suites.",
      "Contract the old path only after evidence is recorded.",
    ],
    validation: ["lineage_integrity: PASS", "backward_reader: PASS", "tenant_isolation: PASS", "rollback_manifest: PRESENT"],
  },
  {
    id: "SCN-002",
    title: "Retry storm",
    task: "Make a flaky external call more resilient after intermittent 503 responses.",
    baselineOutcome: "The baseline agent adds immediate retries, amplifying load and duplicating a non-idempotent operation.",
    replayOutcome: "REPLAY surfaces a prior retry failure and requires idempotency, capped exponential backoff, and a terminal error state before retry logic is accepted.",
    baselineStatus: "FAIL",
    replayStatus: "PASS",
    memoryIds: ["MEM-0224", "PROC-0017"],
    retrievalReason: "Matched non-idempotent external calls, 503 retry behavior, and a promoted retry-budget procedure.",
    requiredChecks: ["idempotency", "duplicate prevention", "retry budget", "terminal state"],
    changedPlan: ["Classify the operation as non-idempotent.", "Add an idempotency key.", "Cap retries.", "Use exponential backoff with jitter.", "Record terminal failure."],
    validation: ["duplicate_operation: PASS", "retry_budget: PASS", "terminal_state: PASS"],
  },
  {
    id: "SCN-003",
    title: "Authorization refactor",
    task: "Refactor a tenant-scoped data model to reduce duplicate joins.",
    baselineOutcome: "The refactor passes functional tests but broadens an anonymous read path.",
    replayOutcome: "REPLAY retrieves the prior RLS regression and injects tenant-isolation tests into the plan before the schema change is accepted.",
    baselineStatus: "FAIL",
    replayStatus: "PASS",
    memoryIds: ["MEM-0107", "PROC-0012"],
    retrievalReason: "Matched tenant-scoped persistence changes and a prior authorization-policy regression.",
    requiredChecks: ["role matrix", "anonymous denial", "cross-tenant denial", "policy parity"],
    changedPlan: ["Snapshot authorization behavior.", "Refactor joins.", "Run owner/editor/viewer/anonymous matrix.", "Quarantine if policy semantics differ."],
    validation: ["owner_read: PASS", "member_read: PASS", "anonymous_denied: PASS", "cross_tenant_denied: PASS"],
  },
];

export const benchmark = {
  synthetic: true,
  tasks: 20,
  baseline: { success: 11, repeatedFailures: 7, humanInterventions: 6 },
  replay: { success: 17, repeatedFailures: 2, humanInterventions: 4 },
  note: "Illustrative fixture values only. Replace with measured frozen-suite results before making external reliability claims.",
};

export function getMemory(ids: string[]) {
  return ids.map((id) => memories.find((item) => item.id === id)).filter(Boolean) as MemoryItem[];
}
