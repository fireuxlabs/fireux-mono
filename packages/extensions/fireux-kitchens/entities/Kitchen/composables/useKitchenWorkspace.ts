// packages/extensions/fireux-kitchens/entities/Kitchen/composables/useKitchenWorkspace.ts
export function useKitchenWorkspace() {
  const { entityId, current, status, error, refresh } = useWorkspace()
  const entity = useKitchen()
  const detail = entity.read(entityId)

  async function create(signal: AbortSignal) {
    if (entityId.value || signal.aborted) return false
    await entity.create(undefined, signal)
    return !signal.aborted
  }

  function update(changes: Parameters<typeof entity.update>[1], signal: AbortSignal) {
    if (!entityId.value || detail.data.value?.id !== entityId.value) throw new Error('Kitchen unavailable.')
    return entity.update(entityId.value, changes, signal)
  }

  const canCreate = computed(() => !!current.value?.canCreate && !current.value.myWorkspaces.length)

  // Called only on explicit submission. Retry a failed membership read before another POST.
  async function ensureKitchen(signal: AbortSignal) {
    if (error.value) await refresh()
    signal.throwIfAborted()
    if (!entityId.value) {
      if (!canCreate.value || !await create(signal)) throw new Error('Kitchen unavailable')
      await refresh()
      signal.throwIfAborted()
      if (!entityId.value) throw new Error('Kitchen unavailable')
    }
    await nextTick()
    signal.throwIfAborted()
  }

  return {
    ...detail, kitchen: detail.data, create, update, canCreate, ensureKitchen,
    menus: useMenu(entityId),
    items: useItem(entityId),
  }
}

export function useWorkspaceIdentity() {
  const { entityId } = useWorkspace()
  const { data: kitchen } = useKitchen().read(entityId)

  return computed(() => kitchen.value && {
    name: kitchen.value.name,
    avatar: { src: kitchen.value.identity?.logo, icon: 'i-lucide-chef-hat' },
  })
}
