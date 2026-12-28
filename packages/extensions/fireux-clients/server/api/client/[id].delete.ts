// packages/extensions/fireux-clients/server/api/client/[id].delete.ts
import { defineEventHandler } from 'h3'
import { deleteClient } from '../../../entities/Client/server/delete'

export default defineEventHandler(deleteClient)
