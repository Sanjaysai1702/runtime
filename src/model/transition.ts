export type Transition = {
  from: string
  to: string
}

export const transitions: Transition[] = [
  { from: "Draft", to: "Validated" },
  { from: "Validated", to: "Posted" }
].sort((a, b) =>
  a.from.localeCompare(b.from) ||
  a.to.localeCompare(b.to)
)

export function isValidTransition(from: string, to: string): boolean {
  return transitions.some(
    transition => transition.from === from && transition.to === to
  )
}