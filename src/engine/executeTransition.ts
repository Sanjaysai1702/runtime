import type { Decision } from "../model/decision"
import { Authorize } from "./authorize"
import { getEntityById, updateEntity } from "../storage/repository"

export async function executeTransition(
  db: any,
  entityId: string,
  requestedState: string,
  policyVersion: number,
  engineVersion: number,
  maxRetries = 3
): Promise<Decision> {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    const entity = await getEntityById(db, entityId)

    if (!entity) {
      return {
        status: "Rejected",
        reason: "ENTITY_NOT_FOUND",
        trace: {
          entityId,
          currentState: "UNKNOWN",
          requestedState,
          currentVersion: -1,
          policyVersion,
          engineVersion,
          evaluationOrder: [
            "CHECK_ENTITY_INVARIANTS",
            "CHECK_POLICY_VERSION",
            "CHECK_ENGINE_VERSION",
            "CHECK_TRANSITION_VALIDITY",
            "CHECK_VERSION_MONOTONICITY"
          ]
        }
      }
    }

    const decision = Authorize(
      entity,
      requestedState,
      policyVersion,
      engineVersion
    )

    if (decision.status === "Rejected") {
      return decision
    }

    const committed = await updateEntity(
      db,
      entityId,
      decision.state,
      entity.version
    )

    if (committed) {
      return decision
    }
  }

  return {
    status: "Rejected",
    reason: "RETRY_LIMIT_EXCEEDED",
    trace: {
      entityId,
      currentState: "UNKNOWN",
      requestedState,
      currentVersion: -1,
      policyVersion,
      engineVersion,
      evaluationOrder: [
        "CHECK_ENTITY_INVARIANTS",
        "CHECK_POLICY_VERSION",
        "CHECK_ENGINE_VERSION",
        "CHECK_TRANSITION_VALIDITY",
        "CHECK_VERSION_MONOTONICITY"
      ]
    }
  }
}