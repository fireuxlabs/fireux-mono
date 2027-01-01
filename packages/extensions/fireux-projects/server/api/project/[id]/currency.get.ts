// packages/extensions/fireux-projects/server/api/project/[id]/currency.get.ts
import { workspaceCurrency } from 'fireux-workspace/server/currency'
import { toProjectRead } from '../../../../entities/Project/server/read'

export default workspaceCurrency('project', 'projects', toProjectRead)
