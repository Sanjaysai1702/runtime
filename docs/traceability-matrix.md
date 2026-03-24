# TRACEABILITY MATRIX

## PURPOSE
Map each formal requirement → implementation → test evidence.

---

## I1 – STATE UNIQUENESS

Implementation:
- src/invariants/invariants.ts
- db/schema.sql (NOT NULL state)

Tests:
- src/tests/invariants.test.ts

---

## I2 – VERSION MONOTONICITY

Implementation:
- src/storage/repository.ts (UPDATE ... WHERE version)
- src/invariants/invariants.ts

Tests:
- src/tests/invariants.test.ts
- src/tests/concurrency.test.ts

---

## I3 – DETERMINISM

Implementation:
- src/engine/evaluation.ts (pure function)
- src/model/decision.ts (typed output)

Tests:
- src/tests/deterministic.test.ts
- src/tests/traceability.test.ts
- src/tests/evaluation-order.test.ts
- src/tests/rejection-determinism.test.ts

---

## I4 – CONCURRENCY PRESERVATION

Implementation:
- src/engine/executeTransition.ts (retry logic)
- src/storage/repository.ts (version check)

Tests:
- src/tests/concurrency.test.ts

---

## I5 – REPLAY DETERMINISM

Implementation:
- src/replay/serializer.ts
- src/replay/hash.ts
- src/replay/decisionId.ts

Tests:
- src/tests/replay.test.ts

---

## CORE AUTHORITY

Implementation:
- src/engine/authorize.ts

Tests:
- src/tests/deterministic.test.ts

---

## TRANSITION MODEL (T ⊆ S × S)

Implementation:
- src/model/transition.ts

Tests:
- src/tests/deterministic.test.ts

---