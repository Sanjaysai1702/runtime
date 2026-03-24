import type { Entity } from "../model/entity"
import type { Decision } from "../model/decision"
import { evaluate } from "./evaluation"

export function Authorize(
  entity: Entity,
  requestedState: string,
  policyVersion: number,
  engineVersion: number
): Decision {
  return evaluate(
    entity,
    requestedState,
    policyVersion,
    engineVersion
  )
}