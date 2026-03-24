import { updateEntity } from "../storage/repository"

test("should fail update on version mismatch", async () => {
  const mockDb = {
    query: async () => ({ rowCount: 0 })
  }

  const result = await updateEntity(
    mockDb,
    "1",
    "Validated",
    1
  )

  expect(result).toBe(false)
})