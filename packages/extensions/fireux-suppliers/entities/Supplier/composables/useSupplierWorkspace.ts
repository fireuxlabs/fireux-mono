// packages/extensions/fireux-suppliers/entities/Supplier/composables/useSupplierWorkspace.ts
import SupplierCell from '../components/Cell.vue'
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
  const Cell = (props: { logoSrc?: string }) => supplier.value && h(SupplierCell, { ...props, supplier: supplier.value, to: false })
  return { identity, Cell, entity: supplier, label: 'Supplier', ...actions }
}
