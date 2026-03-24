import { Entity } from "../model/entity"
import { isValidTransition } from "../model/transition"

export function evaluate(
  entity: Entity,
  newState: string,
  policyVersion: number,
  engineVersion: number
) {
  if (!Number.isInteger(policyVersion) || policyVersion <= 0) {
    return {
      approved: false,
      reason: "INVALID_POLICY_VERSION"
    }
  }

  if (!Number.isInteger(engineVersion) || engineVersion <= 0) {
    return {
      approved: false,
      reason: "INVALID_ENGINE_VERSION"
    }
  }

  if (!isValidTransition(entity.state, newState)) {
    return {
      approved: false,
      reason: "INVALID_TRANSITION"
    }
  }

  return {
    approved: true,
    newState,
    newVersion: entity.version + 1
  }
}