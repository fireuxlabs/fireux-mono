// packages/extensions/fireux-clients/entities/Client/shared/client.model.ts
export type Client = {
  name: string
  description: string
  identity?: { logo?: string }
}

export type ClientCreate = {
  name: string
  description?: string
}

export type ClientRead = {
  id: string
  name: string
  description: string
}

export type ClientUpdate = {
  name?: string
  description?: string
}
