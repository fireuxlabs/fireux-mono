// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/currency.post.ts
import { workspaceCurrency } from 'fireux-workspace/server/currency'
import { toKitchenRead } from '../../../../entities/Kitchen/server/read'
import { checkKitchenAmounts } from '../../../../entities/Kitchen/server/currency'

export default workspaceCurrency('kitchen', 'kitchens', toKitchenRead, checkKitchenAmounts)
