export function usePortfolioWorkspace() {
  const workspace = useWorkspace('portfolio')
  const portfolioId = workspace.entityId
  const portfolioDetail = usePortfolio().detail(portfolioId)

  return { workspace, portfolioId, portfolioDetail, portfolio: portfolioDetail.data }
}
