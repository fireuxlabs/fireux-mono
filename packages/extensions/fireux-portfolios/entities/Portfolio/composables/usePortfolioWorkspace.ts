// packages/extensions/fireux-portfolios/entities/Portfolio/composables/usePortfolioWorkspace.ts
export function usePortfolioWorkspace() {
  const { entityId } = useWorkspace()
  const entity = usePortfolio()
  const detail = entity.read(entityId)

  async function create(signal: AbortSignal) {
    if (entityId.value || signal.aborted) return false
    await entity.create({ name: 'My Portfolio' }, signal)
    return !signal.aborted
  }

  function update(changes: Parameters<typeof entity.update>[1], signal: AbortSignal) {
    if (!entityId.value || detail.data.value?.id !== entityId.value) throw new Error('Portfolio unavailable.')
    return entity.update(entityId.value, changes, signal)
  }

  return { ...detail, portfolio: detail.data, create, update }
}

export function useWorkspaceIdentity() {
  const { entityId } = useWorkspace()
  const { data: portfolio } = usePortfolio().read(entityId)

  return computed(() => portfolio.value && {
    name: portfolio.value.name,
    avatar: { icon: 'i-lucide-house' },
  })
}
