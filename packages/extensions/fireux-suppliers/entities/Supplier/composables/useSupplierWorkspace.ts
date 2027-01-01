// packages/extensions/fireux-suppliers/entities/Supplier/composables/useSupplierWorkspace.ts
import { supplierIdentityFields } from '../shared/supplier.model'

export function useSupplierWorkspace() {
  const { app } = useAppConfig()
  const { workspace, entityId, refresh } = useWorkspace()
  const { read, create, update } = useSupplier()
  const id = () => app.workspace === 'supplier' && workspace.value === 'supplier' ? entityId.value : undefined
  const { data: supplier, status } = read(id, 'live')
  return { supplier, fields: supplierIdentityFields, status, refresh, create, update }
}

export function useWorkspaceIdentity() {
  const { supplier, ...actions } = useSupplierWorkspace()

  const identity = computed(() => supplier.value && {
    name: supplier.value.name,
    avatar: { icon: 'i-lucide-building-2' },
  })
  return { identity, entity: supplier, label: 'Supplier', ...actions }
}
