import { Authorize } from "../engine/authorize"

test("evaluation order must remain fixed", () => {
  const entity = {
    id: "entity-1",
    state: "Draft",
    version: 1
  }

  const result = Authorize(entity, "Validated", 1, 1)

  expect(result.trace.evaluationOrder).toEqual([
    "CHECK_ENTITY_INVARIANTS",
    "CHECK_POLICY_VERSION",
    "CHECK_ENGINE_VERSION",
    "CHECK_TRANSITION_VALIDITY",
    "CHECK_VERSION_MONOTONICITY"
  ])
})