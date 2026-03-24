import {
  checkEntityInvariants,
  preservesVersionMonotonicity
} from "../invariants/invariants"

test("valid entity satisfies invariants", () => {
  const entity = {
    id: "e1",
    state: "Draft",
    version: 1
  }

  expect(checkEntityInvariants(entity)).toBe(true)
})

test("empty state violates invariants", () => {
  const entity = {
    id: "e1",
    state: "",
    version: 1
  }

  expect(checkEntityInvariants(entity)).toBe(false)
})

test("version must increase by exactly one", () => {
  const entity = {
    id: "e1",
    state: "Draft",
    version: 1
  }

  expect(preservesVersionMonotonicity(entity, 2)).toBe(true)
  expect(preservesVersionMonotonicity(entity, 3)).toBe(false)
})