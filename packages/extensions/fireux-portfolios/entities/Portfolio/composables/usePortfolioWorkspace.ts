// packages/extensions/fireux-portfolios/entities/Portfolio/composables/usePortfolioWorkspace.ts
export function usePortfolioWorkspace() {
  const { entityId } = useWorkspace()

  return usePortfolio(entityId)
}
