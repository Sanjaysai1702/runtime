export type RejectionReason =
  | "INVARIANT_VIOLATION"
  | "INVALID_POLICY_VERSION"
  | "INVALID_ENGINE_VERSION"
  | "INVALID_TRANSITION"
  | "VERSION_MONOTONICITY_VIOLATION"
  | "ENTITY_NOT_FOUND"
  | "RETRY_LIMIT_EXCEEDED"

export type ApprovedDecision = {
  status: "Approved"
  state: string
  version: number
  trace: DecisionTrace
}

export type RejectedDecision = {
  status: "Rejected"
  reason: RejectionReason
  trace: DecisionTrace
}

export type Decision = ApprovedDecision | RejectedDecision

export type DecisionTrace = {
  entityId: string
  currentState: string
  requestedState: string
  currentVersion: number
  policyVersion: number
  engineVersion: number
  evaluationOrder: readonly string[]
}