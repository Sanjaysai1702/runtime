import { executeTransition } from "../engine/executeTransition"

test("should reject when entity not found", async () => {
  const mockDb = {
    query: async () => ({ rowCount: 0, rows: [] })
  }

  const result = await executeTransition(
    mockDb,
    "missing-id",
    "Validated",
    1,
    1
  )

  expect(result.status).toBe("Rejected")
  if (result.status === "Rejected") {
    expect(result.reason).toBe("ENTITY_NOT_FOUND")
  }
})