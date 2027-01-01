// packages/extensions/fireux-suppliers/server/api/supplier/[id]/logo.delete.ts
import { workspaceLogo } from 'fireux-workspace/server/logo'
import { toSupplierWorkspaceRead } from '../../../../entities/Supplier/server/workspace'

export default workspaceLogo('supplier', 'suppliers', { validate: toSupplierWorkspaceRead })
