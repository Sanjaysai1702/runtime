import { Authorize } from "../engine/authorize"

test("invalid transition rejection must be deterministic", () => {
  const entity = {
    id: "entity-1",
    state: "Draft",
    version: 1
  }

  const result1 = Authorize(entity, "Posted", 1, 1)
  const result2 = Authorize(entity, "Posted", 1, 1)

  expect(result1).toEqual(result2)
  expect(result1.status).toBe("Rejected")

  if (result1.status === "Rejected") {
    expect(result1.reason).toBe("INVALID_TRANSITION")
  }
})