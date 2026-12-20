import { defineEventHandler, readBody } from 'h3'
import { updatePropertyIdentity } from '../../../../entities/Property/server/identity/update'
export default defineEventHandler(async (event) =>
  updatePropertyIdentity(event, await readBody(event))
)
