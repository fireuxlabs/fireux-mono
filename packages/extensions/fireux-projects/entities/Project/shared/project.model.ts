// packages/extensions/fireux-projects/entities/Project/shared/project.model.ts
import type { IdentityText } from 'fireux-workspace/identity'

export const projectIdentityFields = {}

export type Project = {
  name: string
  description: string
  identity?: IdentityText<typeof projectIdentityFields> & { logo?: string; currency?: string }
}

export type ProjectCreate = {
  name: string
  description?: string
}

export type ProjectRead = {
  id: string
  name: string
  description: string
}

export type ProjectUpdate = {
  name?: string
  description?: string
  identity?: IdentityText<typeof projectIdentityFields>
}
