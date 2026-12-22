// packages/extensions/fireux-portfolios/entities/Portfolio/composables/usePortfolioWorkspace.ts
export function usePortfolioWorkspace() {
  const { entityId } = useWorkspace()

  return usePortfolio(entityId)
}

export function useWorkspaceIdentity() {
  const { entityId } = useWorkspace()
  const { portfolio } = usePortfolio(entityId)

  return computed(() => portfolio.value && {
    name: portfolio.value.name,
    avatar: { icon: 'i-lucide-house' },
  })
}
