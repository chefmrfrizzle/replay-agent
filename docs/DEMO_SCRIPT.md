# Demo script

Target: 60–90 seconds.

## 1. Problem — 10 seconds

"Agents can remember facts and still repeat operational mistakes. REPLAY turns failed runs, fixes, and validations into inspectable reliability memory."

## 2. Baseline — 15 seconds

Open **Run** → `Migration + lineage` → `Baseline agent`.

Show that the functional change appears reasonable but the lineage check fails.

## 3. REPLAY — 20 seconds

Switch to `REPLAY-assisted`.

Point to the Experience Packet: two prior failures and one promoted procedure. Show that memory changes the plan before execution.

## 4. Evidence — 15 seconds

Open **Why**.

Trace:

`prior failure → validated fix → evaluation → promoted procedure → current plan change`.

## 5. Measurement — 15 seconds

Open **Benchmark**.

Say explicitly that the displayed numbers are synthetic fixtures, then explain the real measurement contract: repeat-failure rate, task success, false-memory interventions, regressions, latency, and cost.

## Closing line

"The point isn't that the agent remembers more. The point is that past evidence can change future behavior—and we can audit whether that change helped."
