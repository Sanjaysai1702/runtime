import type { Entity } from "../model/entity"

export async function getEntityById(
  db: any,
  id: string
): Promise<Entity | null> {
  const result = await db.query(
    `
    SELECT id, state, version
    FROM entities
    WHERE id = $1
    `,
    [id]
  )

  if (result.rowCount === 0) {
    return null
  }

  return result.rows[0] as Entity
}

export async function updateEntity(
  db: any,
  id: string,
  newState: string,
  version: number
): Promise<boolean> {
  const result = await db.query(
    `
    UPDATE entities
    SET state = $1,
        version = version + 1
    WHERE id = $2
          AND version = $3
    `,
    [newState, id, version]
  )

  return result.rowCount === 1
}