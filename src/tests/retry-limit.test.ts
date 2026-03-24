import { executeTransition } from "../engine/executeTransition"

test("should reject after max retries", async () => {
  let callCount = 0

  const mockDb = {
    query: async () => {
      callCount++
      return { rowCount: 1, rows: [{ id: "1", state: "Draft", version: 1 }] }
    }
  }

  // force update to always fail
  jest.spyOn(require("../storage/repository"), "updateEntity")
    .mockResolvedValue(false)

  const result = await executeTransition(
    mockDb,
    "1",
    "Validated",
    1,
    1,
    3
  )

  expect(result.status).toBe("Rejected")
  if (result.status === "Rejected") {
    expect(result.reason).toBe("RETRY_LIMIT_EXCEEDED")
  }
})