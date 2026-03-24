import type { Entity } from "../model/entity"

export function hasValidState(entity: Entity): boolean {
  return typeof entity.state === "string" && entity.state.trim().length > 0
}

export function hasValidVersion(entity: Entity): boolean {
  return Number.isInteger(entity.version) && entity.version > 0
}

export function preservesVersionMonotonicity(
  oldEntity: Entity,
  newVersion: number
): boolean {
  return newVersion === oldEntity.version + 1
}

export function checkEntityInvariants(entity: Entity): boolean {
  return hasValidState(entity) && hasValidVersion(entity)
}