// packages/extensions/fireux-portfolios/entities/Portfolio/composables/usePortfolioWorkspace.ts
export function usePortfolioWorkspace() {
  const { entityId } = useWorkspace()
  const { read, create, update } = usePortfolio()
  const { data, status, refresh } = read(entityId)
  const portfolio = computed(() => status.value === 'success' && data.value?.id === entityId.value
    ? data.value
    : undefined)

  return { portfolio, status, refresh, create, update }
}

export function useWorkspaceIdentity() {
  const { portfolio } = usePortfolioWorkspace()

  return computed(() => portfolio.value && {
    name: portfolio.value.name,
    avatar: { icon: 'i-lucide-house' },
  })
}
