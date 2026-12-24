// packages/extensions/fireux-kitchens/entities/Kitchen/composables/useKitchenWorkspace.ts
export function useKitchenWorkspace() {
  const { entityId, current, error, refresh } = useWorkspace()
  const detail = useKitchen(entityId)
  const canCreate = computed(() => !!current.value?.canCreate && !current.value.myWorkspaces.length)

  // Called only on explicit submission. Retry a failed membership read before another POST.
  async function ensureKitchen(signal: AbortSignal) {
    if (error.value) await refresh()
    signal.throwIfAborted()
    if (!entityId.value) {
      if (!canCreate.value || !await detail.create(signal)) throw new Error('Kitchen unavailable')
      await refresh()
      signal.throwIfAborted()
      if (!entityId.value) throw new Error('Kitchen unavailable')
    }
    await nextTick()
    signal.throwIfAborted()
  }

  return {
    ...detail, canCreate, ensureKitchen,
    menus: useKitchenMenu(entityId),
    items: useKitchenItem(entityId),
  }
}

export function useWorkspaceIdentity() {
  const { entityId } = useWorkspace()
  const { kitchen } = useKitchen(entityId)

  return computed(() => kitchen.value && {
    name: kitchen.value.name,
    avatar: { src: kitchen.value.identity?.logo, icon: 'i-lucide-chef-hat' },
  })
}
