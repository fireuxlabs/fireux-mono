import { deleteBusinessTeamMember } from '../../../../../entities/Business/server/team/delete'
export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  return deleteBusinessTeamMember(event, await readBody(event))
})
