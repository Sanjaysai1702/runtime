test("should simulate constraint violation", async () => {
  const mockDb = {
    query: async (_: any) => {
      throw new Error("constraint violation")
    }
  }

  await expect(
    mockDb.query("INVALID")
  ).rejects.toThrow("constraint violation")
})