import { Snapshot } from "./snapshot"

export function canonicalize(snapshot: Snapshot): string {
  const sorted = [...snapshot].sort((a, b) =>
    a.id.localeCompare(b.id)
  )

  return JSON.stringify(sorted)
}