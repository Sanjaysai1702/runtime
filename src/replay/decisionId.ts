import { canonicalize } from "./serializer"
import { sha256 } from "./hash"
import { Snapshot } from "./snapshot"

export function generateDecisionId(
  snapshot: Snapshot,
  policyVersion: number,
  engineVersion: number
): string {
  const canonical = canonicalize(snapshot)

  const payload = JSON.stringify({
    snapshot: canonical,
    policyVersion,
    engineVersion
  })

  return sha256(payload)
}