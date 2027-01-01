// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/currency.get.ts
import { workspaceCurrency } from 'fireux-workspace/server/currency'
import { toKitchenRead } from '../../../../entities/Kitchen/server/read'

export default workspaceCurrency('kitchen', 'kitchens', toKitchenRead)
