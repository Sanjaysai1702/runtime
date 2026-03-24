test("only one commit may succeed for the same version", async () => {
  let currentVersion = 1
  let currentState = "Draft"

  async function simulatedUpdate(
    expectedVersion: number,
    newState: string
  ): Promise<boolean> {
    if (currentVersion !== expectedVersion) {
      return false
    }

    currentState = newState
    currentVersion = currentVersion + 1
    return true
  }

  const result1 = await simulatedUpdate(1, "Validated")
  const result2 = await simulatedUpdate(1, "Validated")

  expect(result1).toBe(true)
  expect(result2).toBe(false)
  expect(currentVersion).toBe(2)
  expect(currentState).toBe("Validated")
})
