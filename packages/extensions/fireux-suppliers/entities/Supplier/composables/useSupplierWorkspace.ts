// packages/extensions/fireux-suppliers/entities/Supplier/composables/useSupplierWorkspace.ts
import { isSupplierWorkspace, supplierIdentityFields } from '../shared/supplier.model'

export function useSupplierWorkspace() {
  const { entity: supplier, status, refresh } = useWorkspaceRecord('supplier', supplierIdentityFields, isSupplierWorkspace)
  const { create, update } = useSupplier()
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
