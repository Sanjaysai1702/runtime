import { generateDecisionId } from "../replay/decisionId"

test("same snapshot must produce same decisionId", () => {
  const snapshot = [
    { id: "1", state: "Draft", version: 1 }
  ]

  const id1 = generateDecisionId(snapshot, 1, 1)
  const id2 = generateDecisionId(snapshot, 1, 1)

  expect(id1).toBe(id2)
})

test("decisionId must be stable across multiple runs", () => {
  const snapshot = [
    { id: "1", state: "Draft", version: 1 }
  ]

  const results = new Set<string>()

  for (let i = 0; i < 50; i++) {
    results.add(generateDecisionId(snapshot, 1, 1))
  }

  expect(results.size).toBe(1)
})

test("snapshot order must not affect decisionId", () => {
  const s1 = [
    { id: "1", state: "Draft", version: 1 },
    { id: "2", state: "Validated", version: 2 }
  ]

  const s2 = [...s1].reverse()

  const id1 = generateDecisionId(s1, 1, 1)
  const id2 = generateDecisionId(s2, 1, 1)

  expect(id1).toBe(id2)
})

test("different snapshot must produce different decisionId", () => {
  const s1 = [{ id: "1", state: "Draft", version: 1 }]
  const s2 = [{ id: "1", state: "Validated", version: 1 }]

  const id1 = generateDecisionId(s1, 1, 1)
  const id2 = generateDecisionId(s2, 1, 1)

  expect(id1).not.toBe(id2)
})