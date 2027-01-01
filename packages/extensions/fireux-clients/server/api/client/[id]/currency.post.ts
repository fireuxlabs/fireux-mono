// packages/extensions/fireux-clients/server/api/client/[id]/currency.post.ts
import { workspaceCurrency } from 'fireux-workspace/server/currency'
import { toClientRead } from '../../../../entities/Client/server/read'

export default workspaceCurrency('client', 'clients', toClientRead)
