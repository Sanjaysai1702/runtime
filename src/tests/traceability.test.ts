import { Authorize } from "../engine/authorize"

test("same input must produce identical trace", () => {
  const entity = {
    id: "entity-1",
    state: "Draft",
    version: 1
  }

  const result1 = Authorize(entity, "Validated", 1, 1)
  const result2 = Authorize(entity, "Validated", 1, 1)

  expect(result1).toEqual(result2)
  expect(result1.trace).toEqual(result2.trace)
})