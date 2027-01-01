// packages/extensions/fireux-suppliers/server/api/supplier/[id]/currency.post.ts
import { workspaceCurrency } from 'fireux-workspace/server/currency'
import { toSupplierWorkspaceRead } from '../../../../entities/Supplier/server/workspace'

export default workspaceCurrency('supplier', 'suppliers', toSupplierWorkspaceRead)
