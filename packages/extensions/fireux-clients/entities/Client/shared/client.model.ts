// packages/extensions/fireux-clients/entities/Client/shared/client.model.ts
export type ClientRead = {
  id: string
  name: string
  description: string
}

export type Client = {
  name: string
  description: string
}

export type ClientCreate = {
  name: string
  description?: string
}

export type ClientUpdate = {
  name?: string
  description?: string
}
