// packages/extensions/fireux-projects/entities/Project/shared/project.model.ts
export type Project = {
  name: string
  description: string
  identity?: { logo?: string }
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
}
