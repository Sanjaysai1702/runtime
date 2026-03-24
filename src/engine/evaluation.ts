import type { Entity } from "../model/entity"
import { isValidTransition } from "../model/transition"
import {
  checkEntityInvariants,
  preservesVersionMonotonicity
} from "../invariants/invariants"
import type { Decision, DecisionTrace, RejectionReason } from "../model/decision"

const EVALUATION_ORDER = [
  "CHECK_ENTITY_INVARIANTS",
  "CHECK_POLICY_VERSION",
  "CHECK_ENGINE_VERSION",
  "CHECK_TRANSITION_VALIDITY",
  "CHECK_VERSION_MONOTONICITY"
] as const

function buildTrace(
  entity: Entity,
  requestedState: string,
  policyVersion: number,
  engineVersion: number
): DecisionTrace {
  return {
    entityId: entity.id,
    currentState: entity.state,
    requestedState,
    currentVersion: entity.version,
    policyVersion,
    engineVersion,
    evaluationOrder: EVALUATION_ORDER
  }
}

function reject(
  reason: RejectionReason,
  trace: DecisionTrace
): Decision {
  return {
    status: "Rejected",
    reason,
    trace
  }
}

export function evaluate(
  entity: Entity,
  requestedState: string,
  policyVersion: number,
  engineVersion: number
): Decision {
  const trace = buildTrace(
    entity,
    requestedState,
    policyVersion,
    engineVersion
  )

  if (!checkEntityInvariants(entity)) {
    return reject("INVARIANT_VIOLATION", trace)
  }

  if (!Number.isInteger(policyVersion) || policyVersion <= 0) {
    return reject("INVALID_POLICY_VERSION", trace)
  }

  if (!Number.isInteger(engineVersion) || engineVersion <= 0) {
    return reject("INVALID_ENGINE_VERSION", trace)
  }

  if (!isValidTransition(entity.state, requestedState)) {
    return reject("INVALID_TRANSITION", trace)
  }

  const nextVersion = entity.version + 1

  if (!preservesVersionMonotonicity(entity, nextVersion)) {
    return reject("VERSION_MONOTONICITY_VIOLATION", trace)
  }

  return {
    status: "Approved",
    state: requestedState,
    version: nextVersion,
    trace
  }
}