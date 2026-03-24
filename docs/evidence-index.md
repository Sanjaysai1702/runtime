# EVIDENCE INDEX

## PURPOSE
Central list of all evidence supporting audit compliance.

---

## TEST SUITES

- src/tests/deterministic.test.ts  
  → deterministic output validation  

- src/tests/invariants.test.ts  
  → invariant enforcement  

- src/tests/concurrency.test.ts  
  → concurrent update correctness  

- src/tests/traceability.test.ts  
  → trace consistency  

- src/tests/evaluation-order.test.ts  
  → fixed evaluation order  

- src/tests/rejection-determinism.test.ts  
  → deterministic rejection  

- src/tests/replay.test.ts  
  → replay determinism (hash + stability + order independence)

---

## IMPLEMENTATION FILES

- src/engine/authorize.ts  
- src/engine/evaluation.ts  
- src/engine/executeTransition.ts  

- src/model/entity.ts  
- src/model/transition.ts  
- src/model/decision.ts  

- src/storage/repository.ts  
- src/invariants/invariants.ts  

- src/replay/serializer.ts  
- src/replay/hash.ts  
- src/replay/decisionId.ts  

---

## DATABASE

- db/schema.sql  
  → storage-level constraints  

---

## PROOF COVERAGE

- I1–I2 → invariants + schema  
- I3 → deterministic tests  
- I4 → concurrency tests  
- I5 → replay tests  

---

## CONCLUSION

All required behaviors are:
- implemented
- tested
- reproducible

Evidence is complete for audit review.