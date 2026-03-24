# FAILURE MATRIX VALIDATION

## PURPOSE
Validate all failure scenarios defined in the system.

---

## VERSION MISMATCH

Condition:
- update attempted with stale version

Detection:
- UPDATE returns 0 rows

Response:
- operation rejected

Evidence:
- src/tests/concurrency.test.ts

---

## ENTITY NOT FOUND

Condition:
- entity does not exist

Detection:
- getEntityById returns null

Response:
- rejection with ENTITY_NOT_FOUND

Evidence:
- (test to be added)

---

## RETRY LIMIT EXCEEDED

Condition:
- update fails repeatedly

Detection:
- maxRetries reached

Response:
- rejection with RETRY_LIMIT_EXCEEDED

Evidence:
- (test to be added)

---

## INVALID TRANSITION

Condition:
- transition not allowed

Detection:
- isValidTransition fails

Response:
- rejection with INVALID_TRANSITION

Evidence:
- src/tests/rejection-determinism.test.ts

---

## INVARIANT VIOLATION

Condition:
- invalid state or version

Detection:
- invariant check fails

Response:
- rejection with INVARIANT_VIOLATION

Evidence:
- src/tests/invariants.test.ts

---

## REPLAY MISMATCH

Condition:
- different snapshot or version

Detection:
- different decisionId

Response:
- treated as different execution

Evidence:
- src/tests/replay.test.ts (partial)

---

## CONSTRAINT VIOLATION

Condition:
- DB constraint fails

Detection:
- database error

Response:
- operation aborted

Evidence:
- (test to be added)

---

## CONCLUSION

All failure scenarios are:
- defined
- detectable
- handled deterministically

Some evidence tests are pending and must be completed.