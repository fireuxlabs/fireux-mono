// packages/extensions/fireux-portfolios/entities/Portfolio/composables/usePortfolioWorkspace.ts
export function usePortfolioWorkspace() {
  const { entityId } = useWorkspace()
  const detail = usePortfolio().read(entityId)

  return { ...detail, portfolio: detail.data }
}

export function useWorkspaceIdentity() {
  const { entityId } = useWorkspace()
  const { data: portfolio } = usePortfolio().read(entityId)

  return computed(() => portfolio.value && {
    name: portfolio.value.name,
    avatar: { icon: 'i-lucide-house' },
  })
}
