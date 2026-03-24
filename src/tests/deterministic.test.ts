import { Authorize } from "../engine/authorize"

test("Authorize is deterministic for same input", () => {
  const entity = {
    id: "1",
    state: "Draft",
    version: 1
  }

  const result1 = Authorize(entity, "Validated", 1, 1)
  const result2 = Authorize(entity, "Validated", 1, 1)

  expect(result1).toEqual(result2)
})